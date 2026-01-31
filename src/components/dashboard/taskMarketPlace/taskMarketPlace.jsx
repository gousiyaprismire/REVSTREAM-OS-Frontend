import React, { useState } from "react";
import "./taskMarketPlace.css";
import Task from "../../tasks/Task";
import NoDataFound from "./../../nodataFound/NoDataFound";

export default function TaskMarketPLace() {
  const [search, setSearch] = useState("");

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
      title: "Landing Page UI Design",
      desc: "Creative landing page required",
      skills: ["Figma", "Prototyping"],
      price: "₹ 10,000 - 15,000",
      duration: "2 Weeks",
      location: "Remote",
    },
    {
      id: 3,
      title: "React Admin Panel",
      desc: "Admin dashboard with charts",
      skills: ["React", "UI/UX"],
      price: "₹ 30,000 - 40,000",
      duration: "1 Month",
      location: "Bangalore",
    },
    {
      id: 3,
      title: "React Admin Panel",
      desc: "Admin dashboard with charts",
      skills: ["React", "UI/UX"],
      price: "₹ 30,000 - 40,000",
      duration: "1 Month",
      location: "Bangalore",
    },
    {
      id: 3,
      title: "React Admin Panel",
      desc: "Admin dashboard with charts",
      skills: ["React", "UI/UX"],
      price: "₹ 30,000 - 40,000",
      duration: "1 Month",
      location: "Bangalore",
    },
    {
      id: 3,
      title: "React Admin Panel",
      desc: "Admin dashboard with charts",
      skills: ["React", "UI/UX"],
      price: "₹ 30,000 - 40,000",
      duration: "1 Month",
      location: "Bangalore",
    },
    {
      id: 3,
      title: "React Admin Panel",
      desc: "Admin dashboard with charts",
      skills: ["React", "UI/UX"],
      price: "₹ 30,000 - 40,000",
      duration: "1 Month",
      location: "Bangalore",
    },
    {
      id: 3,
      title: "React Admin Panel",
      desc: "Admin dashboard with charts",
      skills: ["React", "UI/UX"],
      price: "₹ 30,000 - 40,000",
      duration: "1 Month",
      location: "Bangalore",
    },
    {
      id: 3,
      title: "React Admin Panel",
      desc: "Admin dashboard with charts",
      skills: ["React", "UI/UX"],
      price: "₹ 30,000 - 40,000",
      duration: "1 Month",
      location: "Bangalore",
    },
    {
      id: 3,
      title: "React Admin Panel",
      desc: "Admin dashboard with charts",
      skills: ["React", "UI/UX"],
      price: "₹ 30,000 - 40,000",
      duration: "1 Month",
      location: "Bangalore",
    },
  ];

  const filterTaskData = tasks.filter((t) => {
    const text = search.toLowerCase();
    return (
      t.title.toLowerCase().includes(text) ||
      t.skills.some((skill) => skill.toLowerCase().includes(text))
    );
  });

  return (
    <div className="task_market_dashboard">
      <main className="task_market_main">
        <h2>Welcome Jenizo 👋</h2>
        <p className="sub-text">Congratulations on another productive week!</p>

        <input
          className="search"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <h3 className="section-title">Tasks Matched For You</h3>

        {/* 🔥 FIXED CONTAINER (NOT GRID) */}
        <div className="task-list">
          {search && filterTaskData.length === 0 ? (
            <NoDataFound />
          ) : (
            <Task
              tasks={search ? filterTaskData : tasks}
              action="View Details"
              path="/app/dashboardLayout/singleTask"
            />
          )}
        </div>
      </main>
    </div>
  );
}
