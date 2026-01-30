import React, { useState } from "react";
import "./LiveEarnings.css";

export default function LiveEarnings() {
  const [receiverMode] = useState(true); // kept for future use

  const stats = [
    { label: "Total Earnings", value: "₹ 20,000", icon: "₹" },
    { label: "In Progress", value: "₹ 20,000", icon: "⏳" },
    { label: "Pending Release", value: "₹ 20,000", icon: "⏱" },
    { label: "Completed task", value: "20", icon: "✔" },
  ];

  const currentTasks = [
    {
      id: 12,
      title: "Website redesign project",
      status: "Processing",
      gross: "₹ 20,000.00",
      fee: "₹ 2,000.00",
      net: "₹ 20,000.00",
      eta: "Jan 20, 2026",
    },
    {
      id: 13,
      title: "Mobile App UI Revamp",
      status: "Processing",
      gross: "₹ 15,000.00",
      fee: "₹ 1,500.00",
      net: "₹ 13,500.00",
      eta: "Feb 02, 2026",
    },
    {
      id: 14,
      title: "Admin Dashboard Enhancement",
      status: "Processing",
      gross: "₹ 25,000.00",
      fee: "₹ 2,500.00",
      net: "₹ 22,500.00",
      eta: "Feb 10, 2026",
    },
  ];

  return (
    <div className="earnings-root">
      {/* MAIN CONTENT */}
      <main className="main">
        {/* HEADER WITH PROFILE ICON */}
        <div className="header">
          <div>
            <h2>Payment Summary</h2>
            <p className="subtitle">Track your task payments and earnings</p>
          </div>

          {/* PROFILE ICON */}
          <div className="profile-icon">
            <span>👤</span>
          </div>
        </div>

        {/* STATS */}
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div className="stat-card" key={i}>
              <div>
                <p className="stat-label">{s.label}</p>
                <h3>{s.value}</h3>
              </div>
              <span className="stat-icon">{s.icon}</span>
            </div>
          ))}
        </div>

        {/* CURRENT TASKS */}
        <h3 className="section-title">Current Tasks</h3>

        {/* SCROLLABLE TASK LIST */}
        <div className="task-scroll">
          {currentTasks.map((task) => (
            <div className="task-card" key={task.id}>
              <div className="task-header">
                <div>
                  <p className="task-id">Task - {task.id}</p>
                  <h4>{task.title}</h4>
                </div>
                <span className="status">{task.status}</span>
              </div>

              <div className="task-row">
                <span className="dot gray" />
                <p>Gross Amount</p>
                <strong>{task.gross}</strong>
              </div>

              <div className="task-row">
                <span className="dot red" />
                <p>Service Fee</p>
                <strong>{task.fee}</strong>
              </div>

              <div className="divider dotted" />

              <div className="task-row">
                <span className="dot green" />
                <p>Net Earnings</p>
                <strong>{task.net}</strong>
              </div>

              <div className="divider" />

              <div className="task-row">
                <span className="dot gray" />
                <p>Release ETA</p>
                <strong>{task.eta}</strong>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
