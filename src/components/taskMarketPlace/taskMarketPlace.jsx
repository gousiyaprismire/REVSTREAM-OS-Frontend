import React, { useState } from "react";
import "./taskMarketPlace.css";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const [receiverMode, setReceiverMode] = useState(true);
  const [search, setSearch] = useState("");
  const [bookmarks, setBookmarks] = useState({});
  const [activeMenu, setActiveMenu] = useState("Task Market Place");

  const tasks = [
    {
      id: 1,
      title: "Build a Modern E commerce Dashboard",
      desc: "Looking for an experienced developer to create our dashboard",
      skills: ["Figma", "UI/UX", "Prototyping", "A/B Testing"],
      price: "₹ 20,000 - 30,000",
      duration: "3 Weeks",
      location: "Telangana , Hyderabad",
    },
    {
      id: 2,
      title: "Build a Modern E commerce Dashboard",
      desc: "Looking for an experienced developer to create our dashboard",
      skills: ["Figma", "UI/UX", "Prototyping", "A/B Testing"],
      price: "₹ 20,000 - 30,000",
      duration: "3 Weeks",
      location: "Telangana , Hyderabad",
    },
  ];

  const toggleBookmark = (id) => {
    setBookmarks((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="dashboard">
      {/* ================= SIDEBAR ================= */}
      <aside className="sidebar">
        <h3 className="logo">Logo</h3>

        <div className="receiver">
          <span>Receiver Mode</span>
          <input
            type="checkbox"
            checked={receiverMode}
            onChange={() => setReceiverMode(!receiverMode)}
          />
        </div>

        <nav>
          <a
            className={`menu ${
              activeMenu === "Dashboard" ? "active-menu" : ""
            }`}
            onClick={() => setActiveMenu("Dashboard")}
          >
            Dashboard
          </a>

          <a
            className={`menu ${
              activeMenu === "Task Market Place" ? "active-menu" : ""
            }`}
            onClick={() => setActiveMenu("Task Market Place")}
          >
            Task Market Place
          </a>

          <a
            className={`menu ${
              activeMenu === "Internal Task Board" ? "active-menu" : ""
            }`}
            onClick={() => {
              setActiveMenu("internalTaskBoard");
              navigate("/internalTaskBoard");
            }}
          >
            Internal Task Board
          </a>

          <a
            className={`menu ${
              activeMenu === "Add New Task" ? "active-menu" : ""
            }`}
            onClick={() => setActiveMenu("Add New Task")}
          >
            Add New Task
          </a>

          <a
            className={`menu ${
              activeMenu === "Live Earnings" ? "active-menu" : ""
            }`}
            onClick={() => setActiveMenu("Live Earnings")}
          >
            Live Earnings
          </a>

          <a
            className={`menu ${
              activeMenu === "Insights" ? "active-menu" : ""
            }`}
            onClick={() => setActiveMenu("Insights")}
          >
            Insights
          </a>

          <a
            className={`menu ${
              activeMenu === "Payments" ? "active-menu" : ""
            }`}
            onClick={() => setActiveMenu("Payments")}
          >
            Payments
          </a>

          <a
            className={`menu ${
              activeMenu === "Settings" ? "active-menu" : ""
            }`}
            onClick={() => setActiveMenu("Settings")}
          >
            Settings
          </a>

          <a
            className={`menu ${
              activeMenu === "Help & Supports" ? "active-menu" : ""
            }`}
            onClick={() => setActiveMenu("Help & Supports")}
          >
            Help & Supports
          </a>

          <a
            className={`menu ${
              activeMenu === "My Wallet" ? "active-menu" : ""
            }`}
            onClick={() => setActiveMenu("My Wallet")}
          >
            My Wallet
          </a>
        </nav>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="main">
        <h2>Welcome Jenizo 👋</h2>
        <p className="sub-text">
          Congratulations on another productive week!
        </p>

        <input
          className="search"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <h3 className="section-title">Tasks Matched For You</h3>

        <div className="task-grid">
          {tasks
            .filter((t) =>
              t.title.toLowerCase().includes(search.toLowerCase())
            )
            .map((task) => (
              <div className="task-card" key={task.id}>
                <div className="badges">
                  <span className="recommended">Recommended</span>
                  <span className="high">High</span>
                  <button
                    className={`bookmark ${
                      bookmarks[task.id] ? "saved" : ""
                    }`}
                    onClick={() => toggleBookmark(task.id)}
                  >
                    ★
                  </button>
                </div>

                <h4>{task.title}</h4>
                <p className="desc">{task.desc}</p>

                <div className="skills">
                  {task.skills.map((s, i) => (
                    <span key={i}>{s}</span>
                  ))}
                </div>

                <div className="divider" />

                <div className="footer">
                  <div>
                    <strong>Revenue & Time Line</strong>
                    <p>{task.price}</p>
                  </div>

                  <div className="right">
                    <span>⏱ {task.duration}</span>
                    <p>{task.location}</p>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </main>
    </div>
  );
}
