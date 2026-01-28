import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AccessAndControl.css";

export default function AccessAndControls() {
  const navigate = useNavigate();

  /* -------- STATES -------- */
  const [sessionTimeout, setSessionTimeout] = useState(30);
  const [crossCountry, setCrossCountry] = useState(false);
  const [enabledIP, setEnabledIP] = useState(true);
  const [ndaRequired, setNdaRequired] = useState(true);
  const [selectedCountries, setSelectedCountries] = useState([
    "United States",
    "India",
    "Australia",
    "Germany",
  ]);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [search, setSearch] = useState("");

  /* -------- DATA -------- */
  const countries = [
    "United States",
    "India",
    "United Kingdom",
    "Canada",
    "Australia",
    "Germany",
    "France",
    "Singapore",
    "Japan",
    "Brazil",
  ];

  const logs = [
    {
      user: "john@company.com",
      action: "Login",
      tag: "blue",
      details: "Successful login from 192.168.1.10",
      time: "2026-01-21 09:30:15",
    },
    {
      user: "admin@company.com",
      action: "Role Change",
      tag: "purple",
      details: "Changed Sarah Miller to Admin",
      time: "2026-01-21 08:15:42",
    },
    {
      user: "sarah@company.com",
      action: "Task Access",
      tag: "green",
      details: "Accessed Task #1247",
      time: "2026-01-21 07:45:20",
    },
    {
      user: "mike@company.com",
      action: "Payment Action",
      tag: "red",
      details: "Approved Payment For Task #1247",
      time: "2026-01-20 16:22:30",
    },
    {
      user: "john@company.com",
      action: "Login Attempt",
      tag: "blue",
      details: "Failed Login - Invalid password",
      time: "2026-01-20 14:10:05",
    },
  ];

  /* -------- HANDLERS -------- */
  const toggleCountry = (country) => {
    setSelectedCountries((prev) =>
      prev.includes(country)
        ? prev.filter((c) => c !== country)
        : [...prev, country]
    );
  };

  const filteredLogs = logs.filter(
    (log) =>
      log.user.toLowerCase().includes(search.toLowerCase()) ||
      log.action.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="access-control">

      {/* HEADER */}
      <div className="security-header">
        <h1 className="back-btn" onClick={() => navigate(-1)}>
          ← Access And Control
        </h1>
        <p>Manage who can access REVSTREAM and under what conditions.</p>
      </div>

      {/* LOGIN & SESSION CONTROL */}
      <div className="card">
        <h2>🔒 Login & Session Control</h2>

        <label>Session Timeout</label>
        <div className="pill-group">
          {[15, 30, 60].map((t) => (
            <button
              key={t}
              className={`pill ${sessionTimeout === t ? "active" : ""}`}
              onClick={() => setSessionTimeout(t)}
            >
              {t} mins
            </button>
          ))}
        </div>

        <p className="subtitle">Selected: {sessionTimeout} minutes</p>
      </div>

      {/* COUNTRY ACCESS CONTROL */}
      <div className="card">
        <h2>🌍 Country Access Control</h2>

        <div className="toggle-row">
          <span>Allow Cross-Country Access</span>
          <input
            type="checkbox"
            checked={crossCountry}
            onChange={() => setCrossCountry(!crossCountry)}
          />
        </div>

        <label>Allowed Countries ({selectedCountries.length} selected)</label>
        <div className="country-grid">
          {countries.map((c) => (
            <div
              key={c}
              className={`country ${selectedCountries.includes(c) ? "selected" : ""}`}
              onClick={() => toggleCountry(c)}
            >
              {c}
            </div>
          ))}
        </div>
      </div>

      {/* IP RESTRICTION */}
      <div className="card">
        <h2>🔐 IP Restriction</h2>

        <div className="toggle-row">
          <span>Enabled</span>
          <input
            type="checkbox"
            checked={enabledIP}
            onChange={() => setEnabledIP(!enabledIP)}
          />
        </div>

        {enabledIP && (
          <>
            <label>Allowed IP Ranges</label>
            <input className="input" value="192.168.1.0/24" readOnly />
          </>
        )}
      </div>

      {/* NDA */}
      <div className="card">
        <h2>📄 NDA & Compliance</h2>

        <div className="toggle-row">
          <span>NDA Mandatory</span>
          <input
            type="checkbox"
            checked={ndaRequired}
            onChange={() => setNdaRequired(!ndaRequired)}
          />
        </div>

        <div className="upload-box">
          <input
            type="file"
            hidden
            id="ndaUpload"
            onChange={(e) => setUploadedFile(e.target.files[0])}
          />
          <label htmlFor="ndaUpload" className="pill active">
            Choose File
          </label>

          {uploadedFile && (
            <p className="subtitle">📎 {uploadedFile.name}</p>
          )}
        </div>
      </div>

      {/* AUDIT LOGS */}
      <div className="card">
        <h2>📊 Audit & Activity Logs</h2>

        <div className="table-controls">
          <input
            placeholder="Search by user or action..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Action</th>
              <th>Details</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log, i) => (
              <tr key={i}>
                <td>{log.user}</td>
                <td><span className={`tag ${log.tag}`}>{log.action}</span></td>
                <td>{log.details}</td>
                <td>{log.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
