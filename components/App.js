import React from 'react';

const styles = {
    page: {
        fontFamily: 'system-ui, sans-serif',
        textAlign: 'center',
        padding: '60px 24px',
        background: '#f8fafc',
        minHeight: '100vh',
    },
    card: {
        margin: '0 auto',
        maxWidth: '720px',
        background: 'white',
        borderRadius: '16px',
        padding: '48px 56px',
        boxShadow: '0 24px 60px rgba(15, 23, 42, 0.14)',
    },
    list: {
        listStyle: 'none',
        padding: 0,
        marginTop: '32px',
        display: 'flex',
        justifyContent: 'center',
        gap: '24px',
    },
    link: {
        color: '#2563eb',
        textDecoration: 'none',
        fontWeight: 600,
    },
};

const heroCopy = {
    title: 'Classic SSR (renderToString)',
    description:
        'The entire page is rendered to one HTML string. The browser starts parsing only after the server finishes.',
};

const sharedContent = (
    <>
        <section style={{ marginTop: '40px', textAlign: 'left' }}>
            <h2 style={{ marginBottom: '12px' }}>Reviews</h2>
            <ul style={{ lineHeight: 1.8, paddingLeft: '20px' }}>
                <li>⭐️⭐️⭐️⭐️⭐️ “Blazing fast shipping and outstanding quality.”</li>
                <li>⭐️⭐️⭐️⭐️ “Exactly what I needed for my SSR demo.”</li>
                <li>⭐️⭐️⭐️⭐️⭐️ “Streaming keeps the interface snappy.”</li>
            </ul>
        </section>
        <section style={{ marginTop: '32px', textAlign: 'left' }}>
            <h2 style={{ marginBottom: '12px' }}>Recommended for you</h2>
            <ol style={{ paddingLeft: '20px', lineHeight: 1.8 }}>
                <li>Learn Server Components</li>
                <li>Advanced Suspense Patterns</li>
                <li>Deploying Streaming SSR at Scale</li>
            </ol>
        </section>
    </>
);

export default function App() {
    return (
        <div style={styles.page}>
            <div style={styles.card}>
                <h1>{heroCopy.title}</h1>
                <p>{heroCopy.description}</p>
                <ul style={styles.list}>
                    <li>
                        <a style={styles.link} href="/render-stream">
                            Streaming (manual chunks)
                        </a>
                    </li>
                    <li>
                        <a style={styles.link} href="/render-suspense-stream">
                            Suspense + streaming
                        </a>
                    </li>
                    <li>
                        <a style={styles.link} href="/hydration-demo">
                            Hydration Demo (Server vs Client)
                        </a>
                    </li>
                </ul>
                {sharedContent}
            </div>
        </div>
    );
}
