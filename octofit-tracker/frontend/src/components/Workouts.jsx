import React, { useEffect, useState } from 'react';
import { getApiBaseUrl, normalizeCollection } from '../utils/api';

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    const loadWorkouts = async () => {
      try {
        const endpointPath = '/api/workouts/';
        const apiBase = getApiBaseUrl();
        // Example host pattern for Codespaces: -8000.app.github.dev/api/workouts
        const response = await fetch(`${apiBase}${endpointPath}`);
        const payload = await response.json();

        if (!mounted) {
          return;
        }

        if (!response.ok) {
          throw new Error(payload.error || 'Unable to load workouts');
        }

        setWorkouts(normalizeCollection(payload));
      } catch (err) {
        if (mounted) {
          setError(err.message || 'Unable to load workouts');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadWorkouts();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4">Workouts</h2>
        <p className="text-muted">Suggested training plans for different skill levels and goals.</p>

        {loading && <p>Loading workouts...</p>}
        {error && <div className="alert alert-danger">{error}</div>}
        {!loading && !error && workouts.length === 0 && <p>No workouts available yet.</p>}

        <div className="row g-3">
          {workouts.map((workout, index) => (
            <div key={workout._id || workout.id || `${workout.name}-${index}`} className="col-md-6">
              <div className="card h-100 border-light-subtle">
                <div className="card-body">
                  <h3 className="h6">{workout.name || 'Workout plan'}</h3>
                  <p className="text-muted mb-2">Focus: {workout.focus || 'General fitness'}</p>
                  <p className="mb-1">Difficulty: {workout.difficulty || 'moderate'}</p>
                  <p className="mb-0">Duration: {workout.durationMinutes || 0} min</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
