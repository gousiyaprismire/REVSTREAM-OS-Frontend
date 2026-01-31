import React, { useState } from "react";
import "./CompanyProfile.css";

export default function CompanyProfile() {
  const [company] = useState({
    name: "Tech Flow Solutions",
    description:
      "we build innovative software solutions that help businesses scale and succeed in the digital age.",
    location: "Balkampet, SR Nagar, Hyderabad",
    members: "50 - 100 Members",
    website: "www.techflowsolution.com",
    verified: true,
  });

  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  return (
    <div className="cp-root">
      {/* MAIN CONTENT */}
      <div className="cp-container">
        {/* HEADER */}
        <div className="cp-header">
          <div>
            <h1>Company Profile</h1>
            <p>Manage your company information and team</p>
          </div>

          <div className="header-actions">
            <button
              className="logout-btn"
              onClick={() => setShowLogoutPopup(true)}
            >
              Log Out →
            </button>

            <div className="profile-icon">👤</div>
          </div>
        </div>

        {/* COMPANY CARD */}
        <div className="company-card">
          <div className="company-top">
            <h2>
              {company.name}
              {company.verified && (
                <span className="verified-badge">✔ Verified</span>
              )}
            </h2>
            <p className="company-desc">{company.description}</p>
          </div>

          <div className="company-meta">
            <span>💻 Software Development</span>
            <span>📍 {company.location}</span>
            <span>👥 {company.members}</span>
            <span>🔗 {company.website}</span>
          </div>
        </div>

        {/* STATS */}
        <div className="stats-grid">
          <div className="stat-box">
            <p>Team Members</p>
            <h2>67</h2>
          </div>

          <div className="stat-box">
            <p>Task Completed</p>
            <h2>234</h2>
            <span className="positive">+12% from last month</span>
          </div>

          <div className="stat-box">
            <p>Total Earnings</p>
            <h2>₹ 20,00,00</h2>
            <span className="positive">+12% from last month</span>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="quick-actions">
          <h3>Quick Actions</h3>

          <div className="actions-grid">
            <button>
              <div className="action-card green">
                <strong>Edit Profile</strong>
                <p>Update Company Info</p>
              </div>
            </button>

            <button>
              {" "}
              <div className="action-card gold">
                <strong>Manage Team</strong>
                <p>Add or Remove Members</p>
              </div>
            </button>

            <button>
              {" "}
              <div className="action-card purple">
                <strong>View Portfolio</strong>
                <p>Skills and Projects</p>
              </div>
            </button>

            <button>
              {" "}
              <div className="action-card slate">
                <strong>Verification</strong>
                <p>Verify your business</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* ================= LOGOUT CONFIRM POPUP ================= */}
      {showLogoutPopup && (
        <div className="modal-overlay">
          <div className="logout-modal">
            <h2>Are you sure you want to log out ?</h2>
            <p>
              You will be signed out of your account and redirected to the login
              page
            </p>

            <div className="logout-actions">
              <button
                className="secondary-btn"
                onClick={() => setShowLogoutPopup(false)}
              >
                Cancel
              </button>

              <button className="primary-btn">Log out</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
