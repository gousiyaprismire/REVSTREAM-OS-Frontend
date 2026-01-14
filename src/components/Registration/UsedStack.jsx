import React from "react";
import "./UsedStack.css";

function Register() {
  return (
    <div className="register-page">
      {/* Top Header */}
      <div className="register-header">
        <h2>Register</h2>
      </div>

      {/* Card */}
      <div className="register-card">
        <input type="text" placeholder="Company Name" />
        <input type="email" placeholder="Company Mail ID" />

        <select>
          <option>Company Size</option>
          <option>1-10</option>
          <option>11-50</option>
          <option>51-200</option>
          <option>200+</option>
        </select>

        <input type="text" placeholder="Add Primary Stack" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />

        <p className="register-info">
          CEO/HR/Admin access only. Employees access through internal company dashboard*
        </p>

        <div className="register-terms">
          <input type="checkbox" />
          <label>
            I agree to the terms and NDA (Non Disclosure Agreement)
          </label>
        </div>

        <p className="register-error">
          This stack is already being used!
        </p>

        <p className="register-login">
          Already have an account? <span>LOG IN</span>
        </p>

        <button className="register-btn">Next</button>
      </div>
    </div>
  );
}

export default Register;
