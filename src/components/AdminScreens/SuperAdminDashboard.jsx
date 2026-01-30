import React, { useState } from "react";
import "./SuperAdminDashboard.css";

export default function SuperAdminDashboard() {
  const [range, setRange] = useState("Last 30 days");

  const stats = [
    { title: "Total Companies Registered", value: "1,247", change: "+12.5%" },
    { title: "Active Tasks", value: "3,542", change: "+8.2%" },
    { title: "Payments Pending", value: "$48,320", change: "-15.3%" },
    { title: "Tasks Under Review", value: "127", change: "-3.1%" },
    { title: "System Health", value: "99.8%", change: "+0.2%" },
    { title: "Disputes Count", value: "23", change: "-2.4%" },
  ];

  const activities = [
    {
      company: "TechCorp Solutions",
      activity: "New task created",
      status: "Active",
      amount: "$2,500",
      time: "2 min ago",
    },
    {
      company: "Digital Ventures Inc",
      activity: "Payment processed",
      status: "Completed",
      amount: "$3,750",
      time: "15 min ago",
    },
    {
      company: "Innovation Labs",
      activity: "Task under review",
      status: "Pending",
      amount: "$1,200",
      time: "1 hour ago",
    },
    {
      company: "Cloud Systems Ltd",
      activity: "Dispute raised",
      status: "Urgent",
      amount: "$3,400",
      time: "2 hours ago",
    },
  ];

  /* ================= SUPPORT TICKET POPUP ================= */
  const [showTicketPopup, setShowTicketPopup] = useState(false);

  const [ticket, setTicket] = useState({
    category: "",
    priority: "",
    subject: "",
    description: "",
  });

  /* ================= SECURITY REPORT POPUP ================= */
  const [showSecurityPopup, setShowSecurityPopup] = useState(false);

  const [securityReport, setSecurityReport] = useState({
    issueType: "",
    severity: "",
    affectedArea: "",
    description: "",
  });

  /* ================= PAYMENT & PAYOUT HELP POPUP ================= */
  const [showPaymentHelp, setShowPaymentHelp] = useState(false);

  /* ================= PLATFORM USAGE GUIDE POPUP ================= */
  const [showUsageGuide, setShowUsageGuide] = useState(false);

  return (
    <div className="sad-root">
      {/* MAIN CONTENT */}
      <div className="sad-container">
        {/* HEADER */}
        <div className="sad-header">
          <h1>Super Admin Dashboard</h1>

          <div className="sad-header-right">
            <span className="range">{range}</span>
            <button className="export-btn">Export Report</button>
            <div className="profile-icon">👤</div>
          </div>
        </div>

        {/* STATS GRID */}
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div className="stat-card" key={i}>
              <p>{s.title}</p>
              <h2>{s.value}</h2>
              <span className={s.change.startsWith("-") ? "down" : "up"}>
                {s.change} vs last month
              </span>
            </div>
          ))}
        </div>

        {/* QUICK ACTIONS */}
        <h3 className="section-title">Quick Actions</h3>

        <div className="actions-grid">
          <div
            className="action-card clickable"
            onClick={() => setShowTicketPopup(true)}
          >
            <strong>Raise a Support Ticket</strong>
            <p>For issues related to tasks, payments, or access</p>
            <span className="link">Open →</span>
          </div>

          <div
            className="action-card clickable"
            onClick={() => setShowSecurityPopup(true)}
          >
            <strong>Report a Security Concern</strong>
            <p>For data, access, or compliance-related issues</p>
            <span className="link">Open →</span>
          </div>

          <div
            className="action-card clickable"
            onClick={() => setShowPaymentHelp(true)}
          >
            <strong>Payment & Payout Help</strong>
            <p>Escrow, releases, delays, or invoice clarification</p>
            <span className="link">Open →</span>
          </div>

          <div
            className="action-card clickable"
            onClick={() => setShowUsageGuide(true)}
          >
            <strong>Platform Usage Guide</strong>
            <p>Understand workflows and best practices</p>
            <span className="link">Open →</span>
          </div>
        </div>

        {/* RECENT ACTIVITY */}
        <div className="activity-header">
          <h3>Recent Activity</h3>
          <span className="view-all">View All →</span>
        </div>

        <div className="activity-table">
          <div className="activity-head">
            <span>Company</span>
            <span>Activity</span>
            <span>Status</span>
            <span>Amount</span>
            <span>Time</span>
          </div>

          {activities.map((a, i) => (
            <div className="activity-row" key={i}>
              <span>{a.company}</span>
              <span>{a.activity}</span>
              <span className={`badge ${a.status.toLowerCase()}`}>
                {a.status}
              </span>
              <span>{a.amount}</span>
              <span>{a.time}</span>
            </div>
          ))}
        </div>
      </div>
      {/* ================= RAISE SUPPORT TICKET POPUP ================= */}
      {showTicketPopup && (
        <div className="modal-overlay">
          <div className="support-ticket-modal">
            <div className="modal-header">
              <h3>Raise a Support Ticket</h3>
              <span className="close" onClick={() => setShowTicketPopup(false)}>
                ✕
              </span>
            </div>

            <p className="modal-subtitle">
              For issues related to tasks, payments, or access
            </p>

            <label>Category</label>
            <input
              type="text"
              value={ticket.category}
              onChange={(e) =>
                setTicket({ ...ticket, category: e.target.value })
              }
            />

            <label>Priority</label>
            <input
              type="text"
              value={ticket.priority}
              onChange={(e) =>
                setTicket({ ...ticket, priority: e.target.value })
              }
            />

            <label>Subject</label>
            <input
              type="text"
              placeholder="Brief description of the issue"
              value={ticket.subject}
              onChange={(e) =>
                setTicket({ ...ticket, subject: e.target.value })
              }
            />

            <label>Description</label>
            <textarea
              placeholder="Provide detailed information about your issue..."
              value={ticket.description}
              onChange={(e) =>
                setTicket({ ...ticket, description: e.target.value })
              }
            />

            <div className="modal-actions">
              <button
                className="secondary-btn"
                onClick={() => setShowTicketPopup(false)}
              >
                Cancel
              </button>
              <button className="primary-btn">Submit Ticket</button>
            </div>
          </div>
        </div>
      )}
      {/* ================= RAISE SUPPORT TICKET POPUP ================= */}
      {showTicketPopup && (
        <div className="modal-overlay">
          <div className="support-ticket-modal">
            <div className="modal-header">
              <h3>Raise a Support Ticket</h3>
              <span className="close" onClick={() => setShowTicketPopup(false)}>
                ✕
              </span>
            </div>

            <p className="modal-subtitle">
              For issues related to tasks, payments, or access
            </p>

            <label>Category</label>
            <input
              type="text"
              value={ticket.category}
              onChange={(e) =>
                setTicket({ ...ticket, category: e.target.value })
              }
            />

            <label>Priority</label>
            <input
              type="text"
              value={ticket.priority}
              onChange={(e) =>
                setTicket({ ...ticket, priority: e.target.value })
              }
            />

            <label>Subject</label>
            <input
              type="text"
              placeholder="Brief description of the issue"
              value={ticket.subject}
              onChange={(e) =>
                setTicket({ ...ticket, subject: e.target.value })
              }
            />

            <label>Description</label>
            <textarea
              placeholder="Provide detailed information about your issue..."
              value={ticket.description}
              onChange={(e) =>
                setTicket({ ...ticket, description: e.target.value })
              }
            />

            <div className="modal-actions">
              <button
                className="secondary-btn"
                onClick={() => setShowTicketPopup(false)}
              >
                Cancel
              </button>
              <button className="primary-btn">Submit Ticket</button>
            </div>
          </div>
        </div>
      )}

      {/* ================= REPORT SECURITY POPUP ================= */}
      {showSecurityPopup && (
        <div className="modal-overlay">
          <div className="security-modal">
            <div className="modal-header">
              <h3>Report a Security Concern</h3>
              <span
                className="close"
                onClick={() => setShowSecurityPopup(false)}
              >
                ✕
              </span>
            </div>

            <p className="modal-subtitle">
              For data, access, or compliance-related issues
            </p>

            <label>Issue Type</label>
            <input
              type="text"
              value={securityReport.issueType}
              onChange={(e) =>
                setSecurityReport({
                  ...securityReport,
                  issueType: e.target.value,
                })
              }
            />

            <label>Severity Level</label>
            <input
              type="text"
              value={securityReport.severity}
              onChange={(e) =>
                setSecurityReport({
                  ...securityReport,
                  severity: e.target.value,
                })
              }
            />

            <label>Affected Area</label>
            <input
              type="text"
              placeholder="Which system or area is affected?"
              value={securityReport.affectedArea}
              onChange={(e) =>
                setSecurityReport({
                  ...securityReport,
                  affectedArea: e.target.value,
                })
              }
            />

            <label>Detailed Description</label>
            <textarea
              placeholder="Provide as much detail as possible about the security concern..."
              value={securityReport.description}
              onChange={(e) =>
                setSecurityReport({
                  ...securityReport,
                  description: e.target.value,
                })
              }
            />

            <div className="security-warning">
              🚨 Security reports are treated with highest priority. Our
              security team will be notified immediately.
            </div>

            <div className="modal-actions">
              <button
                className="secondary-btn"
                onClick={() => setShowSecurityPopup(false)}
              >
                Cancel
              </button>
              <button className="danger-btn">Submit Report</button>
            </div>
          </div>
        </div>
      )}

      {/* ================= PAYMENT & PAYOUT HELP POPUP ================= */}
      {showPaymentHelp && (
        <div className="modal-overlay">
          <div className="payment-help-modal">
            <div className="modal-header">
              <h3>Payment & Payout Help</h3>
              <span className="close" onClick={() => setShowPaymentHelp(false)}>
                ✕
              </span>
            </div>

            <p className="modal-subtitle">
              Escrow, releases, delays, or invoice clarification
            </p>

            <div className="help-grid">
              <div className="help-card">
                <div className="help-icon green">💵</div>
                <strong>Escrow & Payment Release</strong>
                <p>Learn how escrow works and when payments are released</p>
              </div>

              <div className="help-card">
                <div className="help-icon orange">⏱</div>
                <strong>Payment Delays</strong>
                <p>
                  Understand common reasons for payment delays and how to
                  resolve them
                </p>
              </div>

              <div className="help-card">
                <div className="help-icon blue">📄</div>
                <strong>Invoice Management</strong>
                <p>
                  Download, review, and manage your invoices and payment history
                </p>
              </div>

              <div className="help-card">
                <div className="help-icon purple">❓</div>
                <strong>FAQ & Support</strong>
                <p>Get answers to frequently asked questions about payments</p>
              </div>
            </div>

            <div className="payment-summary">
              <div>
                <span>Pending</span>
                <strong>$48,320</strong>
              </div>
              <div>
                <span>In Escrow</span>
                <strong>$122,450</strong>
              </div>
              <div>
                <span>Released</span>
                <strong>$892,100</strong>
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="secondary-btn"
                onClick={() => setShowPaymentHelp(false)}
              >
                Close
              </button>
              <button className="success-btn">
                Chat with Payment Specialist
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= PLATFORM USAGE GUIDE POPUP ================= */}
      {showUsageGuide && (
        <div className="modal-overlay">
          <div className="usage-guide-modal">
            <div className="modal-header">
              <h3>Platform Usage Guide</h3>
              <span className="close" onClick={() => setShowUsageGuide(false)}>
                ✕
              </span>
            </div>

            <p className="modal-subtitle">
              Understand workflows and best practices
            </p>

            <div className="guide-grid">
              <div className="guide-card">
                <div className="guide-icon blue">📘</div>
                <strong>Getting Started Guide</strong>
                <p>Complete onboarding tutorial for new admins</p>
                <div className="guide-links">
                  <span>Account Setup →</span>
                  <span>Dashboard Overview →</span>
                  <span>First Steps →</span>
                </div>
              </div>

              <div className="guide-card">
                <div className="guide-icon purple">🎥</div>
                <strong>Video Tutorials</strong>
                <p>Watch step-by-step video guides</p>
                <div className="guide-links">
                  <span>Task Management →</span>
                  <span>Payment Processing →</span>
                  <span>User Administration →</span>
                </div>
              </div>

              <div className="guide-card">
                <div className="guide-icon green">📄</div>
                <strong>Documentation</strong>
                <p>Detailed documentation and API references</p>
                <div className="guide-links">
                  <span>Admin API →</span>
                  <span>Workflow Automation →</span>
                  <span>Reporting Tools →</span>
                </div>
              </div>

              <div className="guide-card">
                <div className="guide-icon orange">👥</div>
                <strong>Best Practices</strong>
                <p>Learn from experienced platform administrators</p>
                <div className="guide-links">
                  <span>Security Tips →</span>
                  <span>Efficiency Hacks →</span>
                  <span>Common Pitfalls →</span>
                </div>
              </div>
            </div>

            <div className="quick-links">
              <span>Keyboard Shortcuts</span>
              <span>System Status</span>
              <span>Release Notes</span>
              <span>Community Forum</span>
            </div>

            <label className="search-label">Search Documentation</label>
            <input
              className="search-input"
              placeholder="Search for topics, features, or guides..."
            />

            <div className="modal-actions">
              <button
                className="secondary-btn"
                onClick={() => setShowUsageGuide(false)}
              >
                Close
              </button>
              <button className="primary-btn">Download PDF Guide</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
