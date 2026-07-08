import React from 'react';
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';

export default function App() {
  const envNote = import.meta.env.VITE_CODESPACE_NAME
    ? `Using Codespaces environment ${import.meta.env.VITE_CODESPACE_NAME}`
    : 'Set VITE_CODESPACE_NAME in .env.local to enable the Codespaces API URL.';

  return (
    <div className="container py-4">
      <header className="mb-4">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
          <div>
            <h1 className="h3 mb-1">OctoFit Tracker</h1>
            <p className="text-muted mb-0">React 19 presentation tier for the multi-tier fitness app.</p>
          </div>
          <Link className="btn btn-primary" to="/">Dashboard</Link>
        </div>
        <p className="small text-muted mt-2">{envNote}</p>
      </header>

      <nav className="navbar navbar-expand-lg navbar-light bg-light rounded mb-4">
        <div className="container-fluid">
          <div className="navbar-nav flex-row flex-wrap gap-2">
            <NavLink className="nav-link" to="/users">Users</NavLink>
            <NavLink className="nav-link" to="/teams">Teams</NavLink>
            <NavLink className="nav-link" to="/activities">Activities</NavLink>
            <NavLink className="nav-link" to="/leaderboard">Leaderboard</NavLink>
            <NavLink className="nav-link" to="/workouts">Workouts</NavLink>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={
          <div className="row g-3">
            <div className="col-md-6">
              <Users />
            </div>
            <div className="col-md-6">
              <Teams />
            </div>
            <div className="col-12">
              <Activities />
            </div>
          </div>
        } />
        <Route path="/users" element={<Users />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/workouts" element={<Workouts />} />
      </Routes>
    </div>
  );
}
