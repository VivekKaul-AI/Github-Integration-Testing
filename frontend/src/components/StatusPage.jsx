import React, { useEffect, useState } from "react";
import "../styles/StatusPage.css";

const STATUS_ICONS = {
  "in-progress": <span className="status-icon spinner" />,
  success: <span className="status-icon check">✔</span>,
  failure: <span className="status-icon cross">✖</span>,
};

const STATUS_COLORS = {
  "in-progress": "status-in-progress",
  success: "status-success",
  failure: "status-failure",
};

export default function StatusPage() {
  const [status, setStatus] = useState(null);
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStatus = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:8000/status");
      if (!res.ok) throw new Error("Failed to fetch status");
      const data = await res.json();
      setStatus(data.status);
      setDetails(data.details);
    } catch (err) {
      setError("Could not fetch status");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  return (
    <div className="status-page">
      <header className="status-header">Code Generation Status</header>
      <main className="status-main">
        {loading ? (
          <span className="status-icon spinner" />
        ) : error ? (
          <div className="status-error">{error}</div>
        ) : (
          <>
            <div className={`status-display ${STATUS_COLORS[status] || ""}`}>
              {STATUS_ICONS[status]}
              <span className="status-text">{status?.replace("-", " ")}</span>
            </div>
            <div className="status-details">{details}</div>
          </>
        )}
        <button className="refresh-btn" onClick={fetchStatus} disabled={loading}>
          Refresh Status
        </button>
      </main>
      <footer className="status-footer">
        <a href="/docs" target="_blank" rel="noopener noreferrer">
          Documentation
        </a>
      </footer>
    </div>
  );
}
