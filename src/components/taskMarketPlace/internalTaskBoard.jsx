import React, { useState } from "react";
import "./internalTaskBoard.css";

export default function InternalTaskBoard() {
  const [receiverMode, setReceiverMode] = useState(true);
  const [activeTab, setActiveTab] = useState("Active");

  const tabs = [
    { name: "Active", count: 12 },
    { name: "Due Today", count: 3 },
    { name: "Overdue", count: 2 },
    { name: "Completed Today", count: 4 },
    { name: "Under Review", count: 4 },
  ];

  const tasks = [
    {
      id: "0002692347",
      title: "Dashboard Redesign",
      price: "$1,200",
      skills: ["Figma", "UI/UX", "Prototyping", "A/B Testing"],
      urgency: "High",
      daysLeft: "13 days left",
      match: "94%",
      time: "5h",
      action: "View Review Progress",
    },
    {
      id: "0002692347",
      title: "Dashboard Redesign",
      price: "$1,200",
      skills: ["Figma", "UI/UX", "Prototyping", "A/B Testing"],
      urgency: "High",
      daysLeft: "13 days left",
      match: "94%",
      time: "5h",
      action: "Submit Task",
    },
  ];

  return (
    <div className="board-root">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h3 className="logo">Logo</h3>

        <div className="receiver">
          <div>
            <strong>Receiver Mode</strong>
            <p>Accepting external work</p>
          </div>
          <input
            type="checkbox"
            checked={receiverMode}
            onChange={() => setReceiverMode(!receiverMode)}
          />
        </div>

        <nav>
          <a>Dashboard</a>
          <a>Task Market Place</a>
          <a className="active">Internal Task board</a>
          <a>Add New Task</a>
          <a>Live Earnings</a>
          <a>Insights</a>
          <a>Payments</a>
          <a>Settings</a>
          <a>Help & Supports</a>
          <a>My Wallet</a>
        </nav>
      </aside>

      {/* MAIN */}
      <main className="main">
        <h2>Welcome Jenizo 👋</h2>
        <p className="subtitle">
          Congratulations on another productive week!
        </p>

        <input className="search" placeholder="Search tasks..." />

        {/* TABS */}
        <div className="tabs">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              className={activeTab === tab.name ? "tab active" : "tab"}
              onClick={() => setActiveTab(tab.name)}
            >
              {tab.name} [{tab.count}]
            </button>
          ))}
        </div>

        {/* TASK LIST */}
        <div className="task-list">
          {tasks.map((task, i) => (
            <div className="task-card" key={i}>
              <div className="task-top">
                <span>Task ID : #{task.id}</span>
                <span>MATCH: {task.match}</span>
                <span>{task.time}</span>
              </div>

              <h3>
                {task.title} <span className="price">({task.price})</span>
              </h3>

              <div className="skills">
                {task.skills.map((s, i) => (
                  <span key={i}>{s}</span>
                ))}
              </div>

              <div className="task-bottom">
                <div className="meta">
                  Urgency : <span className="high">{task.urgency}</span>
                  <span> ⏱ {task.daysLeft}</span>
                </div>

                <button className="action-btn">
                  {task.action} →
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
