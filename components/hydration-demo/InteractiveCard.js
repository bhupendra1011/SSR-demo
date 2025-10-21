'use client';

// CLIENT COMPONENT - Marks a "hole" in the server component tree
// This component creates an interactive island that needs client-side JavaScript

import React, { useState } from 'react';

export default function InteractiveCard({ title, delay = 0 }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
    setClickCount(clickCount + 1);
  };

  return (
    <div style={{
      background: 'white',
      border: '2px solid #8b5cf6',
      borderRadius: '8px',
      padding: '1.5rem',
      marginBottom: '1rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1rem'
      }}>
        <div>
          <span style={{
            background: '#8b5cf6',
            color: 'white',
            padding: '0.25rem 0.75rem',
            borderRadius: '4px',
            fontSize: '0.875rem',
            fontWeight: 'bold',
            marginRight: '0.5rem'
          }}>
            CLIENT COMPONENT
          </span>
          <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>
            Hydration hole #{delay/1000}
          </span>
        </div>
        <span style={{
          background: '#fef3c7',
          color: '#92400e',
          padding: '0.25rem 0.5rem',
          borderRadius: '4px',
          fontSize: '0.75rem'
        }}>
          Clicks: {clickCount}
        </span>
      </div>

      <h4 style={{ margin: '0 0 1rem 0', color: '#5b21b6' }}>
        {title}
      </h4>

      <button
        onClick={handleToggle}
        style={{
          background: isExpanded ? '#dc2626' : '#8b5cf6',
          color: 'white',
          border: 'none',
          padding: '0.75rem 1.5rem',
          borderRadius: '4px',
          fontWeight: 'bold',
          cursor: 'pointer',
          width: '100%',
          fontSize: '1rem',
          transition: 'all 0.2s'
        }}
      >
        {isExpanded ? '▲ Collapse' : '▼ Expand'} Details
      </button>

      {isExpanded && (
        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          background: '#f5f3ff',
          borderRadius: '4px',
          animation: 'slideDown 0.3s ease-out'
        }}>
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.875rem' }}>
            <strong>This is a "hole" in the server component tree:</strong>
          </p>
          <ul style={{ margin: 0, paddingLeft: '1.5rem', fontSize: '0.875rem', lineHeight: '1.6' }}>
            <li>Server renders the initial HTML (collapsed state)</li>
            <li>This creates a "placeholder" or "hole" in the tree</li>
            <li>Client bundle includes THIS component's JavaScript</li>
            <li>After hydration, this hole becomes interactive</li>
            <li>State updates ({clickCount} clicks) happen client-side only</li>
          </ul>
          <div style={{
            marginTop: '0.75rem',
            padding: '0.75rem',
            background: '#ddd6fe',
            borderRadius: '4px',
            fontSize: '0.75rem',
            color: '#5b21b6'
          }}>
            🎯 Only the JavaScript for CLIENT components gets bundled and sent to the browser.
            SERVER components stay on the server!
          </div>
        </div>
      )}
    </div>
  );
}
