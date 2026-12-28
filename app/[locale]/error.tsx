"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="container error-page">
      <h1>This page needs another try.</h1>
      <p>Please reload this view to continue exploring CloudNausor.</p>
      <button className="button" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
