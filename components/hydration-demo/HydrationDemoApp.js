// SERVER COMPONENT - This is the root of our component tree
// It combines Server Components (not in bundle) with Client Components (in bundle)

import React, { Suspense } from 'react';
import ServerHeader from './ServerHeader.js';
import ServerDataDisplay from './ServerDataDisplay.js';
import Counter from './Counter.js';
import InteractiveCard from './InteractiveCard.js';

export default function HydrationDemoApp() {
  return (
    <html>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>SSR Hydration Demo - Server vs Client Components</title>
        <style>{`
          * {
            box-sizing: border-box;
          }
          body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: #f9fafb;
            line-height: 1.5;
          }
          #root {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </head>
      <body>
        <div id="root">
          {/* SERVER COMPONENT - Not in bundle */}
          <ServerHeader />

          {/* Component Tree Visualization */}
          <div style={{
            background: 'white',
            border: '2px dashed #6b7280',
            borderRadius: '8px',
            padding: '1.5rem',
            marginBottom: '2rem'
          }}>
            <h2 style={{ marginTop: 0, color: '#374151' }}>
              📊 Component Tree Visualization
            </h2>
            <div style={{
              fontFamily: 'monospace',
              fontSize: '0.875rem',
              lineHeight: '1.8',
              background: '#1f2937',
              color: '#f3f4f6',
              padding: '1rem',
              borderRadius: '4px',
              overflowX: 'auto'
            }}>
              <div>
                <span style={{ color: '#10b981' }}>└─ HydrationDemoApp</span>
                {' '}<span style={{ color: '#6b7280' }}>(SERVER - not in bundle)</span>
              </div>
              <div style={{ paddingLeft: '2rem' }}>
                <span style={{ color: '#10b981' }}>├─ ServerHeader</span>
                {' '}<span style={{ color: '#6b7280' }}>(SERVER - not in bundle)</span>
              </div>
              <div style={{ paddingLeft: '2rem' }}>
                <span style={{ color: '#10b981' }}>├─ ServerDataDisplay</span>
                {' '}<span style={{ color: '#6b7280' }}>(SERVER - not in bundle)</span>
              </div>
              <div style={{ paddingLeft: '2rem' }}>
                <span style={{ color: '#3b82f6' }}>├─ Counter</span>
                {' '}<span style={{ color: '#fbbf24' }}>(CLIENT - 📦 in bundle, 💧 hydrated)</span>
              </div>
              <div style={{ paddingLeft: '2rem' }}>
                <span style={{ color: '#10b981' }}>└─ ServerContainer</span>
                {' '}<span style={{ color: '#6b7280' }}>(SERVER - not in bundle)</span>
              </div>
              <div style={{ paddingLeft: '4rem' }}>
                <span style={{ color: '#8b5cf6' }}>├─ InteractiveCard #1</span>
                {' '}<span style={{ color: '#fbbf24' }}>(CLIENT - 📦 in bundle, 💧 hydrated)</span>
              </div>
              <div style={{ paddingLeft: '4rem' }}>
                <span style={{ color: '#8b5cf6' }}>├─ InteractiveCard #2</span>
                {' '}<span style={{ color: '#fbbf24' }}>(CLIENT - 📦 in bundle, 💧 hydrated)</span>
              </div>
              <div style={{ paddingLeft: '4rem' }}>
                <span style={{ color: '#8b5cf6' }}>└─ InteractiveCard #3</span>
                {' '}<span style={{ color: '#fbbf24' }}>(CLIENT - 📦 in bundle, 💧 hydrated)</span>
              </div>
            </div>
            <p style={{
              marginBottom: 0,
              marginTop: '1rem',
              fontSize: '0.875rem',
              color: '#6b7280'
            }}>
              <strong>Key:</strong> SERVER components (green) render only on server and are excluded from the bundle.
              CLIENT components (blue/purple) are pre-rendered on server but their JS is sent to the client for hydration.
            </p>
          </div>

          {/* SERVER COMPONENT - Not in bundle */}
          <ServerDataDisplay />

          {/* CLIENT COMPONENT - Creates a "hole" that needs to be hydrated */}
          <Counter initialCount={0} title="Interactive Counter (Client Component)" />

          {/* SERVER COMPONENT wrapping multiple CLIENT COMPONENTs */}
          <ServerContainer />
        </div>

        {/* Client bundle - only includes Counter and InteractiveCard components */}
        <script src="/client-bundle.js"></script>

        {/* Hydration explanation */}
        <script dangerouslySetInnerHTML={{
          __html: `
            console.log('%c🎯 SSR Hydration Demo', 'font-size: 20px; font-weight: bold; color: #3b82f6;');
            console.log('%c📦 Bundle Contents:', 'font-size: 16px; font-weight: bold; color: #10b981;');
            console.log('   ✅ Counter.js (client component)');
            console.log('   ✅ InteractiveCard.js (client component)');
            console.log('   ✅ React hydration code');
            console.log('');
            console.log('%c🚫 NOT in Bundle:', 'font-size: 16px; font-weight: bold; color: #ef4444;');
            console.log('   ❌ HydrationDemoApp.js (server component)');
            console.log('   ❌ ServerHeader.js (server component)');
            console.log('   ❌ ServerDataDisplay.js (server component)');
            console.log('   ❌ ServerContainer.js (server component)');
            console.log('');
            console.log('%c💧 Hydration Process:', 'font-size: 16px; font-weight: bold; color: #8b5cf6;');
            console.log('   1. Server sends pre-rendered HTML (you see content immediately)');
            console.log('   2. Client downloads bundle with only CLIENT components');
            console.log('   3. React "hydrates" - attaches event handlers to existing DOM');
            console.log('   4. CLIENT components become interactive!');
            console.log('   5. SERVER components remain as static HTML (no JS overhead)');
          `
        }} />
      </body>
    </html>
  );
}

// SERVER COMPONENT - Container that wraps client components
// This demonstrates how server components can compose client components
function ServerContainer() {
  return (
    <section style={{
      background: '#f0fdf4',
      border: '2px solid #10b981',
      borderRadius: '8px',
      padding: '1.5rem',
      marginBottom: '2rem'
    }}>
      <div style={{ marginBottom: '1rem' }}>
        <span style={{
          background: '#10b981',
          color: 'white',
          padding: '0.25rem 0.75rem',
          borderRadius: '4px',
          fontSize: '0.875rem',
          fontWeight: 'bold',
          marginRight: '0.5rem'
        }}>
          SERVER COMPONENT
        </span>
        <span style={{ fontSize: '0.875rem', color: '#065f46' }}>
          Container (not in bundle)
        </span>
      </div>

      <h3 style={{ margin: '0 0 1rem 0', color: '#065f46' }}>
        Interactive Cards Container
      </h3>

      <p style={{
        fontSize: '0.875rem',
        color: '#065f46',
        background: 'rgba(16, 185, 129, 0.1)',
        padding: '0.75rem',
        borderRadius: '4px',
        marginBottom: '1rem'
      }}>
        This SERVER component wraps CLIENT components below. The container itself is not in the bundle,
        but it creates "holes" for the interactive cards to hydrate into.
      </p>

      {/* CLIENT COMPONENTS - These are the "holes" in the server component tree */}
      <InteractiveCard title="Interactive Feature #1" delay={0} />
      <InteractiveCard title="Interactive Feature #2" delay={1000} />
      <InteractiveCard title="Interactive Feature #3" delay={2000} />
    </section>
  );
}
