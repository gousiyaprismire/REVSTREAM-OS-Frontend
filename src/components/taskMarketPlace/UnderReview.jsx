import React, { useState } from "react";
import "./UnderReview.css";

export default function UnderReview() {
  const [receiverMode, setReceiverMode] = useState(true);
  const [question, setQuestion] = useState("");

  const steps = [
    "Task Sent to Provider",
    "Review Under Progress",
    "Task Accepted",
    "Preparing payment release process",
  ];

  return (
    <div className="under-root">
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
          <a className="active">Dashboard</a>
          <a>Task Market Place</a>
          <a>Internal Task board</a>
          <a>Add New Task</a>
          <a>Live Earnings</a>
          <a>Insights</a>
          <a>Payments</a>
          <a>Settings</a>
          <a>Help & Supports</a>
          <a>My Wallet</a>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="content">
        {/* CENTER */}
        <section className="center-card">
          <p className="back">‹ Under Review</p>

          <h2>
            Dashboard Redesign <span className="price">($1,200)</span>
            <span className="view">View Task Details ›</span>
          </h2>

          <div className="skills">
            <span>Figma</span>
            <span>UI/UX</span>
            <span>Prototyping</span>
            <span>A/B Testing</span>
          </div>

          {/* PROGRESS */}
          <div className="progress">
            {steps.map((step, index) => (
              <div className="step" key={index}>
                <div
                  className={
                    index < 2 ? "dot active" : "dot inactive"
                  }
                />
                <span>{step}</span>
                {index !== steps.length - 1 && (
                  <div className="line" />
                )}
              </div>
            ))}
          </div>

          {/* NOTE */}
          <div className="note-box">
            <h4>Note From reviewer</h4>
            <p className="hint">
              Add Context, explanations, or instructions for your client
            </p>

            <div className="empty-box" />
          </div>
        </section>

        {/* RIGHT PANEL */}
        <aside className="right-panel">
          <div className="info-card">
            <h4>⏳ Time & Deadline</h4>
            <p>Estimated Time</p>
            <strong>2 - 3 weeks</strong>
            <p className="mt">Deadline</p>
            <strong>Mon, Jan 25, 2026</strong>
          </div>

          <div className="info-card note">
            <h4>Note</h4>
            <p>
              Please review all task details before accepting and also check for
              schedule conflicts with your existing commitments
            </p>
          </div>

          <div className="info-card">
            <h4>Ask Questions</h4>
            <textarea
              placeholder="Enter your Queries Here!"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <button className="primary full">Submit</button>
          </div>
        </aside>
      </main>
    </div>
  );
}
