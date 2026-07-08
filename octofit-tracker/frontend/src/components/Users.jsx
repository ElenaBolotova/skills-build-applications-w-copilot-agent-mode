import React, { useEffect, useState } from 'react';
import { getApiBaseUrl, normalizeCollection } from '../utils/api';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    const loadUsers = async () => {
      try {
        const endpointPath = '/api/users/';
        const apiBase = getApiBaseUrl();
        // Example host pattern for Codespaces: -8000.app.github.dev/api/users
        const response = await fetch(`${apiBase}${endpointPath}`);
        const payload = await response.json();

        if (!mounted) {
          return;
        }

        if (!response.ok) {
          throw new Error(payload.error || 'Unable to load users');
        }

        setUsers(normalizeCollection(payload));
      } catch (err) {
        if (mounted) {
          setError(err.message || 'Unable to load users');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadUsers();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4">Users</h2>
        <p className="text-muted">Profiles and roles for everyone in the tracker.</p>

        {loading && <p>Loading users...</p>}
        {error && <div className="alert alert-danger">{error}</div>}
        {!loading && !error && users.length === 0 && <p>No users found.</p>}

        <div className="row g-3">
          {users.map((user, index) => (
            <div key={user._id || user.id || `${user.username}-${index}`} className="col-md-6">
              <div className="card h-100 border-light-subtle">
                <div className="card-body">
                  <h3 className="h6">{user.fullName || user.username || 'Anonymous user'}</h3>
                  <p className="text-muted mb-2">@{user.username || 'unknown'}</p>
                  <p className="mb-1">Role: {user.role || 'member'}</p>
                  <p className="mb-0">City: {user.city || 'N/A'}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
