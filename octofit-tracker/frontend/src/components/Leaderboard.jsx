import React, { useEffect, useState } from 'react';
import { getApiBaseUrl, normalizeCollection } from '../utils/api';

export default function Leaderboard() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    const loadLeaderboard = async () => {
      try {
        const endpointPath = '/api/leaderboard/';
        const apiBase = getApiBaseUrl();
        // Example host pattern for Codespaces: -8000.app.github.dev/api/leaderboard
        const response = await fetch(`${apiBase}${endpointPath}`);
        const payload = await response.json();

        if (!mounted) {
          return;
        }

        if (!response.ok) {
          throw new Error(payload.error || 'Unable to load leaderboard');
        }

        setEntries(normalizeCollection(payload));
      } catch (err) {
        if (mounted) {
          setError(err.message || 'Unable to load leaderboard');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadLeaderboard();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4">Leaderboard</h2>
        <p className="text-muted">Top performers by points and streak.</p>

        {loading && <p>Loading leaderboard...</p>}
        {error && <div className="alert alert-danger">{error}</div>}
        {!loading && !error && entries.length === 0 && <p>No leaderboard entries yet.</p>}

        <div className="list-group">
          {entries.map((entry, index) => (
            <div key={entry._id || entry.id || `${entry.username}-${index}`} className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <h3 className="h6 mb-1">#{index + 1} {entry.username || 'Unknown athlete'}</h3>
                <p className="mb-0 text-muted">Streak: {entry.streak ?? 0}</p>
              </div>
              <span className="badge bg-success">{entry.points ?? 0} pts</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
