import React, { Suspense } from 'react';

function createResource(message, delay) {
    let status = 'pending';
    let result;

    const suspender = new Promise((resolve) => {
        setTimeout(() => {
            status = 'success';
            result = message;
            resolve();
        }, delay);
    });

    return {
        read() {
            if (status === 'pending') {
                throw suspender;
            }
            if (status === 'error') {
                throw result;
            }
            return result;
        },
    };
}

function DelayedBlock({ resource, chunk }) {
    const message = resource.read();
    const script = `
        (function() {
            const selector = '[data-hydrate="${chunk.key}"]';
            const button = document.querySelector(selector);
            if (button && !button.dataset.hydrated) {
                button.dataset.hydrated = 'true';
                button.removeAttribute('disabled');
                button.disabled = false;
                button.addEventListener('click', function () {
                    alert(${JSON.stringify(chunk.alert)});
                });
            }
        })();
    `;

    return (
        <section className="chunk chunk--delayed">
            <h2>{chunk.title}</h2>
            <p>{message}</p>
            <button className="hydrate-btn" data-hydrate={chunk.key} disabled>
                {chunk.buttonLabel}
            </button>
            <script dangerouslySetInnerHTML={{ __html: script }} />
        </section>
    );
}

const heroCopy = {
    title: 'Suspense + Streaming SSR',
    description:
        'The hero ships immediately with Suspense fallbacks. Reviews and recommendations replace the placeholders once their server work resolves.',
};

const sharedReviews = {
    title: 'Reviews',
    fallback: '⏳ Loading reviews… (sent in the first chunk)',
    message: '⭐️⭐️⭐️⭐️⭐️ 1,248 reviews loaded on the server after a short delay.',
    key: 'reviews-btn',
    buttonLabel: 'Show review stats',
    alert: 'Reviews hydrated! 93% of customers left a five-star rating.',
};

const sharedRecommendations = {
    title: 'Recommended for you',
    fallback: '⏳ Loading personalized picks…',
    message: 'Customers also bought: Server Components, Suspense Patterns, Streaming SSR at Scale.',
    key: 'recs-btn',
    buttonLabel: 'Add all to cart',
    alert: 'Recommendations hydrated! Added bundle to your imaginary cart.',
};

export default function SuspenseStreamApp() {
    const reviewsResource = createResource(sharedReviews.message, 5000);
    const recommendationsResource = createResource(sharedRecommendations.message, 10000);

    return (
        <html lang="en">
            <head>
                <meta charSet="UTF-8" />
                <title>Suspense Streaming SSR</title>
                <style>
                    {`
                    body {
                        font-family: system-ui, sans-serif;
                        margin: 0;
                        padding: 32px;
                        background: #f1f5f9;
                    }
                    .chunk {
                        margin: 0 auto 24px auto;
                        max-width: 760px;
                        background: white;
                        border-radius: 12px;
                        padding: 24px 32px;
                        box-shadow: 0 10px 35px rgba(15, 23, 42, 0.12);
                    }
                    .chunk--delayed {
                        border: 1px dashed #2563eb;
                    }
                    .fallback {
                        font-style: italic;
                        color: #64748b;
                    }
                    .links a {
                        display: inline-block;
                        margin-right: 16px;
                        color: #2563eb;
                        text-decoration: none;
                    }
                    .hydrate-btn {
                        margin-top: 16px;
                        padding: 10px 16px;
                        border-radius: 8px;
                        border: none;
                        font-size: 0.95rem;
                        font-weight: 600;
                        background: #2563eb;
                        color: #fff;
                        cursor: pointer;
                        transition: transform 0.15s ease, opacity 0.15s ease;
                    }
                    .hydrate-btn[disabled] {
                        cursor: not-allowed;
                        opacity: 0.6;
                        background: #94a3b8;
                    }
                    .hydrate-btn:not([disabled]):hover {
                        transform: translateY(-1px);
                    }
                `}
                </style>
            </head>
            <body>
                <section className="chunk">
                    <h1>{heroCopy.title}</h1>
                    <p>{heroCopy.description}</p>
                    <div className="links">
                        <a href="/">Classic renderToString</a>
                        <a href="/render-stream">Plain streaming</a>
                    </div>
                </section>

                <Suspense
                    fallback={
                        <section className="chunk chunk--delayed">
                            <h2>{sharedReviews.title}</h2>
                            <p className="fallback">{sharedReviews.fallback}</p>
                            <button className="hydrate-btn" disabled>
                                {sharedReviews.buttonLabel}
                            </button>
                        </section>
                    }
                >
                    <DelayedBlock resource={reviewsResource} chunk={sharedReviews} />
                </Suspense>

                <Suspense
                    fallback={
                        <section className="chunk chunk--delayed">
                            <h2>{sharedRecommendations.title}</h2>
                            <p className="fallback">{sharedRecommendations.fallback}</p>
                            <button className="hydrate-btn" disabled>
                                {sharedRecommendations.buttonLabel}
                            </button>
                        </section>
                    }
                >
                    <DelayedBlock resource={recommendationsResource} chunk={sharedRecommendations} />
                </Suspense>
            </body>
        </html>
    );
}
