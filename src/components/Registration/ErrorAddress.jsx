import React from "react";
import "./ErrorAddress.css";

export default function CompanyAddress() {
  return (
    <div className="ca-page">
      {/* Top Curved Header */}
      <div className="ca-header">
        <h2>Company Address</h2>
      </div>

      {/* Glass Card */}
      <div className="ca-card">
        <input type="text" placeholder="Building Name / Floor" />
        <input type="text" placeholder="Street Name / Lane / road No" />
        <input type="text" placeholder="City / Town" />
        <input type="text" placeholder="District" />
        <input type="text" placeholder="Pin Code" />

        <select>
          <option>Country</option>
          <option>India</option>
          <option>USA</option>
        </select>

        <p className="ca-login">
          Already Signed up? <span>LOG IN</span>
        </p>

        <div className="ca-terms">
          <input type="checkbox" />
          <label>
            I agree to the terms and NDA (Non Disclosure Agreement)
          </label>
        </div>

        <p className="ca-error">
          This address is already being used!
        </p>

        <button className="ca-btn">Register</button>
      </div>
    </div>
  );
}
