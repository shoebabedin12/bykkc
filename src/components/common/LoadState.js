import React from "react";

// Shown inside a panel while a list is loading, or when loading failed.
const LoadState = ({ error, onRetry }) =>
  error ? (
    <div className="p-10 text-center" role="alert">
      <p className="text-ink-soft">{error}</p>
      <button type="button" className="btn-outline mt-4" onClick={onRetry}>
        Try again
      </button>
    </div>
  ) : (
    <div role="status" className="divide-y divide-mat-line">
      <span className="sr-only">Loading...</span>
      {[40, 56, 48].map((width) => (
        <div key={width} aria-hidden="true" className="flex animate-pulse items-center gap-4 p-4">
          <span className="h-10 w-10 rounded-full bg-mat-line" />
          <span className="h-4 rounded bg-mat-line" style={{ width: `${width}%` }} />
        </div>
      ))}
    </div>
  );

export default LoadState;
