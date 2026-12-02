export function LoadingState({ message = "Loading events..." }) {
  return (
    <div className="card state-box" role="status" aria-live="polite">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry, onUseOffline }) {
  return (
    <div className="card state-box" role="alert">
      <p style={{ fontSize: "2rem", margin: "0 0 8px" }}>⚠️</p>
      <p style={{ fontWeight: 700, marginBottom: "12px" }}>
        {message || "Unable to load events. Please try again later."}
      </p>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
        {onRetry && (
          <button type="button" className="btn btn-primary" onClick={onRetry}>
            Try Again
          </button>
        )}
        {onUseOffline && (
          <button type="button" className="btn btn-secondary" onClick={onUseOffline}>
            View Offline Sample Data
          </button>
        )}
      </div>
    </div>
  );
}

export function EmptyState({ onClear }) {
  return (
    <div className="card state-box">
      <p style={{ fontSize: "2.2rem", margin: "0 0 8px" }}>🔍</p>
      <p style={{ fontWeight: 700, marginBottom: "12px" }}>
        No events match these filters
      </p>
      {onClear && (
        <button type="button" className="btn btn-primary" onClick={onClear}>
          Clear filters
        </button>
      )}
    </div>
  );
}