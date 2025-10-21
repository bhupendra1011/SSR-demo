'use client';

// CLIENT COMPONENT - This needs interactivity
// The component is pre-rendered on the server (HTML is generated)
// BUT its JavaScript is included in the client bundle for hydration

import React, { useState } from 'react';

export default function Counter({ initialCount = 0, title = "Interactive Counter" }) {
  const [count, setCount] = useState(initialCount);
  const [isHydrated, setIsHydrated] = useState(false);

  // This effect only runs on the client after hydration
  React.useEffect(() => {
    setIsHydrated(true);
    console.log('✅ Counter component hydrated!');
  }, []);

  return (
    <div style={{
      background: '#eff6ff',
      border: '2px solid #3b82f6',
      borderRadius: '8px',
      padding: '1.5rem',
      marginBottom: '1rem'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '1rem'
      }}>
        <span style={{
          background: '#3b82f6',
          color: 'white',
          padding: '0.25rem 0.75rem',
          borderRadius: '4px',
          fontSize: '0.875rem',
          fontWeight: 'bold'
        }}>
          CLIENT COMPONENT
        </span>
        <span style={{ fontSize: '0.875rem', color: '#1e40af' }}>
          📦 Included in bundle
        </span>
        {isHydrated && (
          <span style={{
            background: '#10b981',
            color: 'white',
            padding: '0.25rem 0.75rem',
            borderRadius: '4px',
            fontSize: '0.75rem',
            animation: 'fadeIn 0.3s ease-in'
          }}>
            💧 HYDRATED
          </span>
        )}
      </div>

      <h3 style={{ margin: '0 0 1rem 0', color: '#1e40af' }}>
        {title}
      </h3>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '1rem'
      }}>
        <button
          onClick={() => setCount(count - 1)}
          style={{
            background: '#ef4444',
            color: 'white',
            border: 'none',
            padding: '0.75rem 1.5rem',
            borderRadius: '4px',
            fontSize: '1.25rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'transform 0.1s'
          }}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          −
        </button>

        <div style={{
          fontSize: '3rem',
          fontWeight: 'bold',
          color: '#3b82f6',
          minWidth: '100px',
          textAlign: 'center'
        }}>
          {count}
        </div>

        <button
          onClick={() => setCount(count + 1)}
          style={{
            background: '#10b981',
            color: 'white',
            border: 'none',
            padding: '0.75rem 1.5rem',
            borderRadius: '4px',
            fontSize: '1.25rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'transform 0.1s'
          }}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          +
        </button>
      </div>

      <div style={{
        fontSize: '0.875rem',
        color: '#1e40af',
        background: 'rgba(59, 130, 246, 0.1)',
        padding: '0.75rem',
        borderRadius: '4px',
        borderLeft: '3px solid #3b82f6'
      }}>
        <strong>How this works:</strong>
        <ol style={{ margin: '0.5rem 0 0 0', paddingLeft: '1.5rem' }}>
          <li>Server pre-renders the HTML with initial count: {initialCount}</li>
          <li>HTML is sent to browser (you see it immediately)</li>
          <li>Client downloads this component's JS from the bundle</li>
          <li>React "hydrates" - attaches event listeners to the existing HTML</li>
          <li>Component becomes interactive! Click handlers now work</li>
        </ol>
      </div>
    </div>
  );
}
