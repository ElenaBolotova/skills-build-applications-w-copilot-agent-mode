import React, { useEffect, useState } from 'react';
import { getApiBaseUrl, normalizeCollection } from '../utils/api';

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    const loadTeams = async () => {
      try {
        const endpointPath = '/api/teams/';
        const apiBase = getApiBaseUrl();
        // Example host pattern for Codespaces: -8000.app.github.dev/api/teams
        const response = await fetch(`${apiBase}${endpointPath}`);
        const payload = await response.json();

        if (!mounted) {
          return;
        }

        if (!response.ok) {
          throw new Error(payload.error || 'Unable to load teams');
        }

        setTeams(normalizeCollection(payload));
      } catch (err) {
        if (mounted) {
          setError(err.message || 'Unable to load teams');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadTeams();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4">Teams</h2>
        <p className="text-muted">Group progress and captains across the school community.</p>

        {loading && <p>Loading teams...</p>}
        {error && <div className="alert alert-danger">{error}</div>}
        {!loading && !error && teams.length === 0 && <p>No teams available.</p>}

        <div className="row g-3">
          {teams.map((team, index) => (
            <div key={team._id || team.id || `${team.name}-${index}`} className="col-md-6">
              <div className="card h-100 border-light-subtle">
                <div className="card-body">
                  <h3 className="h6">{team.name || 'Unnamed team'}</h3>
                  <p className="text-muted mb-2">{team.sport || 'Sport not listed'}</p>
                  <p className="mb-1">Members: {team.members?.length ?? 0}</p>
                  <p className="mb-0">Captain: {team.captain?.fullName || team.captain?.username || 'TBD'}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
