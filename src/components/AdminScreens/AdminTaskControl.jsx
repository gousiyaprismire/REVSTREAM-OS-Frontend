import React, { useState } from "react";
import "./AdminTaskControl.css";

export default function AdminTaskControl() {
  const [tasks, setTasks] = useState([
    {
      title: "Setup payment gateway integration",
      desc: "Integrate Stripe API for payment processing",
      status: "In Progress",
      priority: "High",
      tag: "in-progress",
      level: "high",
    },
    {
      title: "Design new landing page",
      desc: "Create responsive landing page with hero section",
      status: "In Progress",
      priority: "High",
      tag: "stuck",
      level: "medium",
    },
    {
      title: "Fix authentication bug",
      desc: "Users unable to login with Google OAuth",
      status: "In Progress",
      priority: "High",
      tag: "open",
      level: "urgent",
    },
    {
      title: "Update documentation",
      desc: "Add API endpoint documentation",
      status: "Completed",
      priority: "Low",
      tag: "completed",
      level: "low",
    },
    {
      title: "Database migration",
      desc: "Migrate from PostgreSQL 14 to 15",
      status: "In Progress",
      priority: "High",
      tag: "in-progress",
      level: "high",
    },
  ]);

  const stats = {
    total: tasks.length,
    inProgress: tasks.filter(t => t.status === "In Progress").length,
    stuck: tasks.filter(t => t.tag === "stuck").length,
    completed: tasks.filter(t => t.status === "Completed").length,
  };

  return (
    <div className="admin-root">
      {/* EMPTY SIDEBAR SPACE */}
      <div className="sidebar-spacer" />

      <main className="admin-main">
        {/* HEADER */}
        <div className="admin-header">
          <div>
            <h2>Admin Task Control</h2>
            <p className="subtitle">
              View all tasks, force-close, change status & assign priority
            </p>
          </div>
          <div className="profile-icon">👤</div>
        </div>

        {/* STATS */}
        <div className="stats-grid">
          <div className="stat-card">Total Tasks <span>{stats.total}</span></div>
          <div className="stat-card">In Progress <span>{stats.inProgress}</span></div>
          <div className="stat-card warning">Stuck Tasks <span>{stats.stuck}</span></div>
          <div className="stat-card success">Completed <span>{stats.completed}</span></div>
        </div>

        {/* TASK LIST */}
        <h3 className="section-title">All Tasks (Read-Only View)</h3>

        <div className="task-list">
          {tasks.map((t, i) => (
            <div className="task-card" key={i}>
              <div className="task-info">
                <h4>
                  {t.title}
                  <span className={`badge ${t.tag}`}>{t.tag}</span>
                  <span className={`badge ${t.level}`}>{t.level}</span>
                </h4>
                <p>{t.desc}</p>
              </div>

              <div className="task-actions">
                <select value={t.status} disabled>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>

                <select value={t.priority} disabled>
                  <option>High Priority</option>
                  <option>Medium Priority</option>
                  <option>Low Priority</option>
                </select>

                {t.status !== "Completed" && (
                  <button className="force-btn">Force Close</button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* FOOTER CTA */}
        <div className="admin-footer">
          <button className="footer-btn">⚡ Free pilot task chaos control</button>
        </div>
      </main>
    </div>
  );
}
