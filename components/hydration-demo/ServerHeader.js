// SERVER COMPONENT - This runs ONLY on the server
// This component's code will NOT be included in the client bundle

import React from 'react';

export default function ServerHeader() {
  // This could do server-side data fetching, file system access, etc.
  const serverTime = new Date().toISOString();

  return (
    <header style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '2rem',
      marginBottom: '2rem',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '1rem'
      }}>
        <span style={{
          background: '#10b981',
          padding: '0.25rem 0.75rem',
          borderRadius: '4px',
          fontSize: '0.875rem',
          fontWeight: 'bold'
        }}>
          SERVER COMPONENT
        </span>
        <span style={{ fontSize: '0.875rem', opacity: 0.9 }}>
          🚫 NOT in client bundle
        </span>
      </div>
      <h1 style={{ margin: '0 0 0.5rem 0' }}>
        SSR Hydration Demo
      </h1>
      <p style={{ margin: 0, opacity: 0.95, fontSize: '0.95rem' }}>
        Server-rendered at: {serverTime}
      </p>
      <p style={{
        marginTop: '1rem',
        fontSize: '0.875rem',
        background: 'rgba(255,255,255,0.1)',
        padding: '0.75rem',
        borderRadius: '4px',
        borderLeft: '3px solid #10b981'
      }}>
        💡 This component only exists on the server. Its code is never sent to the browser.
        It can safely access databases, file systems, and other server-only resources.
      </p>
    </header>
  );
}
