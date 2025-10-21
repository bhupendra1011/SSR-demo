## React SSR Demo

Four server-rendering strategies live side by side so you can compare how the response evolves from classic SSR to fully-streamed Suspense, and understand Server vs Client Components.

| Route | Technique | Key Idea |
| ----- | --------- | -------- |
| `/` | `renderToString` (classic SSR) | Build the entire HTML string on the server, send once. |
| `/render-stream` | Manual streamed chunks | Flush the hero immediately, stream reviews at 5 s and recommendations at 10 s. |
| `/render-suspense-stream` | `renderToPipeableStream` + Suspense | Same content and delays, but Suspense manages fallbacks and selective hydration. |

### Getting Started

```bash
yarn install
yarn start
```

The server listens on `http://localhost:3005` (change `PORT` in `server.js` if that port is busy).

### Rendering Timeline

```
Classic renderToString        Plain Streaming                     Suspense + Streaming
---------------------------   --------------------------------   --------------------------------------
Render whole tree             Render hero + placeholder chunk    Render hero + Suspense fallbacks
↓                              ↓                                ↓
Build single HTML string      Browser paints shell immediately    Browser paints shell immediately
↓                              ↓                                ↓
Send response once            Stream reviews at 5s               Suspense resolves reviews at 5s
↓                              ↓                                ↓
Browser parses when done      Stream recommendations at 10s      Suspense resolves suggestions at 10s
                              Browser keeps parsing chunks       Browser swaps fallbacks as they resolve
```

### 1. Classic SSR (`/`)

- `components/App.js` renders the entire page.
- `server.js` uses `renderToString` and injects the result into a standard HTML template.
- Network panel shows a single response with `Content-Length` because the browser waits for the full payload.

### 2. Plain Streaming (`/render-stream`)

- The route sends the `<head>` and hero content immediately using `res.write`.
- Reviews and recommendations reuse the same markup as the other modes; they are rendered with React (`renderToStaticMarkup`) but flushed 5 s and 10 s later via `setTimeout`.
- Great for staged content like “reviews” or “more like this” that can appear after the page is visible.
- In DevTools, the `render-stream` document shows `Transfer-Encoding: chunked` and the Timing tab’s “Receiving” phase spans the two delayed chunks.

```js
// server.js (excerpt)
res.write(renderToStaticMarkup(<PlainShell />)); // hero + placeholder
setTimeout(() => res.write(renderToStaticMarkup(<PlainReviews />)), 1200);
setTimeout(() => {
  res.write(renderToStaticMarkup(<PlainRecommendations />));
  res.end('</body></html>');
}, 2400);
```

### 3. Suspense + Streaming (`/render-suspense-stream`)

- Uses `renderToPipeableStream` so React controls the flow.
- Each Suspense boundary throws a promise while simulated server work runs (5 s and 10 s delays). React flushes the fallback immediately and streams the resolved markup later, replacing the placeholders in the exact same positions as the streaming demo.
- Mimics a real-world SSR page where reviews/recommendations are below the fold and fetched on demand.

```jsx
<Suspense fallback={
  <section className="chunk chunk--delayed">
    <h2>Reviews</h2>
    <p className="fallback">⏳ Loading reviews… (first chunk)</p>
    <button className="hydrate-btn" disabled>Show review stats</button>
  </section>
}>
  <DelayedBlock resource={reviewsResource} chunk={sharedReviews} />
</Suspense>
```

### Spotting the Differences in DevTools

1. Open Chrome DevTools → Network and enable “Disable cache”.
2. Load each route and inspect the document request.
3. Compare headers (`Content-Length` vs `Transfer-Encoding: chunked`), the Timing chart, and the Preview tab:
   - Classic: Preview appears all at once.
- Plain streaming: Reviews arrive ~5 s after first paint; recommendations follow at ~10 s.
- Suspense streaming: Same timing, but each chunk hydrates independently—buttons are disabled in the fallback, then become interactive once their chunk arrives.

### Files of Interest

- `server.js` – Express server with all three routes plus utility logging.
- `components/App.js` – Classic SSR page.
- `components/PlainStreamSections.js` – Building blocks for the manual streaming route and shared copy.
- `components/SuspenseStreamApp.js` – Suspense boundaries + simulated 5 s / 10 s delays for the fully-streamed example.

Adjust the 5000 ms / 10000 ms delays in `server.js` and `SuspenseStreamApp.js` to explore faster or slower streaming intervals. Reload with DevTools open to watch the chunks arrive.
