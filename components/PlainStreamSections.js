import React from 'react';

const sharedIntro = {
    title: 'Streaming SSR (manual chunks)',
    description:
        'We flush the hero and placeholder immediately, then stream reviews and recommendations after the server work finishes.',
};

export function PlainShell() {
    return (
        <>
            <section className="chunk chunk--hero">
                <h1>{sharedIntro.title}</h1>
                <p>{sharedIntro.description}</p>
                <nav className="links">
                    <a href="/">Classic renderToString</a>
                    <a href="/render-suspense-stream">Suspense + streaming</a>
                </nav>
            </section>
        </>
    );
}

export function PlainReviews() {
    return (
        <section className="chunk">
            <h2>Reviews</h2>
            <ul>
                <li>⭐️⭐️⭐️⭐️⭐️ — “Blazing fast shipping and outstanding quality.”</li>
                <li>⭐️⭐️⭐️⭐️ — “Exactly what I needed for my SSR demo.”</li>
                <li>⭐️⭐️⭐️⭐️⭐️ — “Streaming keeps the interface snappy.”</li>
            </ul>
        </section>
    );
}

export function PlainRecommendations() {
    return (
        <section className="chunk">
            <h2>Recommended for you</h2>
            <ol>
                <li>Learn Server Components</li>
                <li>Advanced Suspense Patterns</li>
                <li>Deploying Streaming SSR at Scale</li>
            </ol>
            <nav className="links links--footer">
                <a href="/">Classic renderToString</a>
                <a href="/render-suspense-stream">Suspense + streaming</a>
            </nav>
        </section>
    );
}

export function PlainStyles() {
    return `
        body {
            font-family: system-ui, sans-serif;
            margin: 0;
            padding: 32px;
            background: #f8fafc;
        }
        .chunk {
            margin: 0 auto 24px auto;
            max-width: 760px;
            background: white;
            border-radius: 14px;
            padding: 24px 32px;
            box-shadow: 0 14px 40px rgba(15, 23, 42, 0.1);
        }
        .chunk--hero {
            background: radial-gradient(circle at top left, #dbeafe, #ffffff);
        }
        .chunk--placeholder {
            border: 1px dashed #94a3b8;
            color: #64748b;
            font-style: italic;
        }
        .links {
            display: flex;
            gap: 16px;
            margin-top: 24px;
        }
        .links--footer {
            margin-top: 32px;
            justify-content: flex-start;
        }
        .links a, .links__back {
            color: #2563eb;
            text-decoration: none;
            font-weight: 600;
        }
        .links a:hover, .links__back:hover {
            text-decoration: underline;
        }
    `;
}
