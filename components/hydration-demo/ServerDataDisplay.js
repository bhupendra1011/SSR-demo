// SERVER COMPONENT - This runs ONLY on the server
// This simulates fetching data that only the server can access

import React from 'react';

export default function ServerDataDisplay() {
  // Simulate server-side data (in real app, this might be from a database)
  const serverData = {
    environment: process.env.NODE_ENV || 'development',
    nodeVersion: process.version,
    platform: process.platform,
    // In a real app, you might have sensitive data here that shouldn't go to client
    databaseRecords: 1250,
    cacheHitRate: '94.2%'
  };

  return (
    <section style={{
      background: '#f0fdf4',
      border: '2px solid #10b981',
      borderRadius: '8px',
      padding: '1.5rem',
      marginBottom: '2rem'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '1rem'
      }}>
        <span style={{
          background: '#10b981',
          color: 'white',
          padding: '0.25rem 0.75rem',
          borderRadius: '4px',
          fontSize: '0.875rem',
          fontWeight: 'bold'
        }}>
          SERVER COMPONENT
        </span>
        <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
          Server-Only Data
        </h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginTop: '1rem'
      }}>
        <div style={{ padding: '1rem', background: 'white', borderRadius: '4px' }}>
          <div style={{ fontSize: '0.75rem', color: '#666', marginBottom: '0.25rem' }}>
            Environment
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#10b981' }}>
            {serverData.environment}
          </div>
        </div>

        <div style={{ padding: '1rem', background: 'white', borderRadius: '4px' }}>
          <div style={{ fontSize: '0.75rem', color: '#666', marginBottom: '0.25rem' }}>
            Node Version
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#10b981' }}>
            {serverData.nodeVersion}
          </div>
        </div>

        <div style={{ padding: '1rem', background: 'white', borderRadius: '4px' }}>
          <div style={{ fontSize: '0.75rem', color: '#666', marginBottom: '0.25rem' }}>
            DB Records
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#10b981' }}>
            {serverData.databaseRecords}
          </div>
        </div>

        <div style={{ padding: '1rem', background: 'white', borderRadius: '4px' }}>
          <div style={{ fontSize: '0.75rem', color: '#666', marginBottom: '0.25rem' }}>
            Cache Hit Rate
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#10b981' }}>
            {serverData.cacheHitRate}
          </div>
        </div>
      </div>

      <p style={{
        marginTop: '1rem',
        fontSize: '0.875rem',
        color: '#065f46',
        background: 'rgba(16, 185, 129, 0.1)',
        padding: '0.75rem',
        borderRadius: '4px',
        margin: '1rem 0 0 0'
      }}>
        🔒 This data was fetched on the server. The component code and any sensitive
        logic stays on the server and never reaches the client bundle.
      </p>
    </section>
  );
}
