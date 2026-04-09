import React from "react";
import { useTaskContext } from "../context/TaskContext";

const Header = React.memo(function Header() {
  const { theme, toggleTheme, stats } = useTaskContext();
  const pct = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <header className="app-header">
      <div className="header-row">
        <div className="brand">
          <p className="brand-eyebrow">Personal Productivity</p>
          <h1 className="brand-title">Task<em>Flow</em></h1>
        </div>
        <button className="theme-btn" onClick={toggleTheme} aria-label="Toggle theme">
          <span className="theme-knob">{theme === "dark" ? "🌙" : "☀️"}</span>
        </button>
      </div>

      <div className="stats-strip">
        <div className="stat-block">
          <span className="stat-num">{stats.total}</span>
          <span className="stat-lbl">Total</span>
        </div>
        <div className="stat-block">
          <span className="stat-num">{stats.pending}</span>
          <span className="stat-lbl">Pending</span>
        </div>
        <div className="stat-block">
          <span className="stat-num">{stats.completed}</span>
          <span className="stat-lbl">Done</span>
        </div>
        <div className="stat-block">
          <span className="stat-num">{pct}%</span>
          <span className="stat-lbl">Complete</span>
        </div>
      </div>

      {stats.total > 0 && (
        <div className="progress-row">
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${pct}%` }}
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
          <span className="progress-pct">{pct}%</span>
        </div>
      )}
    </header>
  );
});

export default Header;