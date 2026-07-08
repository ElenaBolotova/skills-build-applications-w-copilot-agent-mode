import React, { useEffect, useState } from 'react';
import { getApiBaseUrl, normalizeCollection } from '../utils/api';

export default function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    const loadActivities = async () => {
      try {
        const endpointPath = '/api/activities/';
        const apiBase = getApiBaseUrl();
        // Example host pattern for Codespaces: -8000.app.github.dev/api/activities
        const response = await fetch(`${apiBase}${endpointPath}`);
        const payload = await response.json();

        if (!mounted) {
          return;
        }

        if (!response.ok) {
          throw new Error(payload.error || 'Unable to load activities');
        }

        setActivities(normalizeCollection(payload));
      } catch (err) {
        if (mounted) {
          setError(err.message || 'Unable to load activities');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadActivities();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4">Activities</h2>
        <p className="text-muted">Recent training activity logged through the backend API.</p>

        {loading && <p>Loading activities...</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && activities.length === 0 && <p>No recent activities found.</p>}

        <div className="list-group">
          {activities.map((activity, index) => (
            <div key={activity._id || activity.id || `${activity.type}-${index}`} className="list-group-item">
              <div className="d-flex justify-content-between align-items-start gap-3">
                <div>
                  <h3 className="h6 mb-1">{activity.type || 'Activity'}</h3>
                  <p className="mb-1 text-muted">
                    {activity.user?.username || activity.username || 'Unknown user'}
                  </p>
                </div>
                <span className="badge bg-primary">{activity.durationMinutes ?? '—'} min</span>
              </div>
              <small className="text-muted">
                {activity.calories ? `${activity.calories} kcal` : 'No calorie data'} •{' '}
                {new Date(activity.completedAt || activity.createdAt || Date.now()).toLocaleDateString()}
              </small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
