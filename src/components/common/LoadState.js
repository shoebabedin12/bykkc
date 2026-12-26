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
    <p className="p-10 text-center text-ink-soft" role="status">
      Loading...
    </p>
  );

export default LoadState;
