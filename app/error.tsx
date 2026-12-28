"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="band">
      <div className="in slim">
        <h1>Something went wrong</h1>
        <p className="lead">Your records are safe. Please try again in a minute.</p>
        <p><button className="btn" onClick={reset}>Try again</button></p>
      </div>
    </main>
  );
}
