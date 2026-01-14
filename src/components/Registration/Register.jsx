import React, { useState } from "react";
import "./Register.css";
import { NavLink, useNavigate } from "react-router-dom";


export default function Register() {

  let navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: "",
    companyEmail: "",
    companySize: "",
    stack: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  // handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      
      return;
    }

    if (!formData.agree) {
      alert("Please agree to Terms & NDA");
      return;
    }

    navigate("/addAddress");

    console.log("Form Data Submitted:", formData);

    // API call can be added here
  };

  return (
    <div className="register-wrapper">
      <div className="top-glass" />

      <div className="register-container">
        <h2 className="register-title">Register</h2>

        <form className="register-card" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Company Name"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
          />

          <input
            type="email"
            placeholder="Company Mail ID"
            name="companyEmail"
            value={formData.companyEmail}
            onChange={handleChange}
          />

          <select
            name="companySize"
            value={formData.companySize}
            onChange={handleChange}
          >
            <option value="">Company Size</option>
            <option value="1-10">1–10</option>
            <option value="11-50">11–50</option>
            <option value="51-200">51–200</option>
            <option value="200+">200+</option>
          </select>

          <input
            type="text"
            placeholder="Add Primary Stack"
            name="stack"
            value={formData.stack}
            onChange={handleChange}
          />

          <input
            type="password"
            placeholder="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          <p className="info-text">
            CEO/HR/Admin access only. Employees access through internal company
            dashboard*
          </p>

          <label className="checkbox-row">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
            />
            <span>
              I agree to the terms and NDA (Non Disclosure Agreement)
            </span>
          </label>

          <p className="login-text">
            Already have an account?{" "}
            <NavLink to="/login">
              <span>LOG IN</span>
            </NavLink>
          </p>

          <button type="submit" className="next-btn">
            Next
          </button>
        </form>
      </div>
    </div>
  );
}
