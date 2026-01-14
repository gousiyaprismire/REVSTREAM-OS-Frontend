import React from "react";
import "./UsedEmail.css";

function Register() {
  return (
    <div className="reg-page">
      <div className="reg-header">
        <h2>Register</h2>
      </div>

      <div className="reg-card">
        <input type="text" placeholder="Company Name" />
        <input type="email" placeholder="Company Mail ID" />

        <select>
          <option>Company Size</option>
        </select>

        <input type="text" placeholder="Add Primary Stack" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />

        <p className="reg-info">
          CEO/HR/Admin access only. Employees access through internal company dashboard*
        </p>

        <div className="reg-terms">
          <input type="checkbox" />
          <label>
            I agree to the terms and NDA (Non Disclosure Agreement)
          </label>
        </div>

        <p className="reg-error">
          This Email is already being used!
        </p>

        <p className="reg-login">
          Already have an account? <span>LOG IN</span>
        </p>

        <button className="reg-btn">Next</button>
      </div>
    </div>
  );
}

export default Register;
