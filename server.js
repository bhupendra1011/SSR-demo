import express from 'express';
import React from 'react';
import { renderToString, renderToStaticMarkup, renderToPipeableStream } from 'react-dom/server';
import App from './components/App.js';
import SuspenseStreamApp from './components/SuspenseStreamApp.js';
import HydrationDemoApp from './components/hydration-demo/HydrationDemoApp.js';
import {
    PlainShell,
    PlainReviews,
    PlainRecommendations,
    PlainStyles,
} from './components/PlainStreamSections.js';

const app = express();

// Serve static files from public directory (webpack output)
app.use(express.static('public'));

app.get('/', (req, res) => {
    console.log('➡️  GET / hit');
    const appHTML = renderToString(<App />);
    console.log('Rendered HTML:', appHTML);

    res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>React SSR Example</title>
      </head>
      <body>
        <div id="root">${appHTML}</div>
      </body>
    </html>
  `);
});

app.get('/render-stream', (req, res) => {
    console.log('➡️  GET /render-stream hit');
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');

    const timers = [];
    const trackTimer = (delay, fn) => {
        const id = setTimeout(fn, delay);
        timers.push(id);
    };
    const clearTimers = () => timers.forEach(clearTimeout);

    res.on('close', clearTimers);
    res.on('error', clearTimers);
    res.on('finish', clearTimers);

    res.write(`<!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Plain Streaming SSR</title>
        <style>${PlainStyles()}</style>
      </head>
      <body>
    `);

    res.write(renderToStaticMarkup(<PlainShell />));

    trackTimer(5000, () => {
        res.write(renderToStaticMarkup(<PlainReviews />));
    });

    trackTimer(10000, () => {
        res.write(renderToStaticMarkup(<PlainRecommendations />));
        res.end(`
      </body>
    </html>
    `);
    });
});

app.get('/render-suspense-stream', (req, res) => {
    console.log('➡️  GET /render-suspense-stream hit');
    const stream = renderToPipeableStream(<SuspenseStreamApp />, {
        onShellReady() {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.setHeader('Cache-Control', 'no-store');
            stream.pipe(res);
        },
        onError(err) {
            console.error('❌ Suspense stream error:', err);
            if (!res.headersSent) {
                res.statusCode = 500;
                res.send('Server error while streaming content');
            } else {
                res.end();
            }
        },
    });
});

app.get('/hydration-demo', (req, res) => {
    console.log('➡️  GET /hydration-demo hit');
    console.log('🎯 Demonstrating Server vs Client Components');
    console.log('📦 Server components: NOT in bundle');
    console.log('💧 Client components: Pre-rendered + bundled for hydration');

    // Render the entire app on the server
    // Server components are executed here and their output is included in HTML
    // Client components are also pre-rendered, but marked for hydration
    const appHTML = renderToString(<HydrationDemoApp />);

    res.send(appHTML);
});

const PORT = 3005;
const HOST = '0.0.0.0';
const server = app.listen(PORT, HOST, () => {
    console.log(`✅ SSR server running at http://${HOST}:${PORT}`);
});

server.on('error', (err) => {
    console.error('❌ Server error:', err);
});
