import React, { useState } from "react";
import "./Addaddress.css";
import { NavLink, useNavigate } from "react-router-dom";

export default function AddAddress() {
  let navigate = useNavigate();
  const [addressData, setAddressData] = useState({
    building: "",
    street: "",
    city: "",
    district: "",
    pinCode: "",
    country: "",
    agree: false,
  });

  // handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setAddressData({
      ...addressData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!addressData.agree) {
      alert("Please agree to the Terms and Agreement");
      return;
    }

     navigate("/companyReady");

    console.log("Address Submitted:", addressData);

    // API call can be added here
  };

  return (
    <div className="address-page">
      {/* Top Curved Header */}
      <div className="address-header">
        <h2>Add Address</h2>
      </div>

      {/* Glass Card */}
      <form className="address-card" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Building Name / Floor"
          name="building"
          value={addressData.building}
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Street Name / Lane / road No"
          name="street"
          value={addressData.street}
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="City / Town"
          name="city"
          value={addressData.city}
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="District"
          name="district"
          value={addressData.district}
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Pin Code"
          name="pinCode"
          value={addressData.pinCode}
          onChange={handleChange}
        />

        <select
          name="country"
          value={addressData.country}
          onChange={handleChange}
        >
          <option value="">Country</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
          <option value="UK">UK</option>
        </select>

        <p className="login-text">
          Already Signed up?{" "}
          <NavLink to="/login">
            <span>LOG IN</span>
          </NavLink>
        </p>

        <div className="terms">
          <input
            type="checkbox"
            name="agree"
            checked={addressData.agree}
            onChange={handleChange}
          />
          <label>
            I agree to the Terms and Web Note Device Agreement
          </label>
        </div>

        <button type="submit" className="register-btn">
          Register
        </button>
      </form>
    </div>
  );
}


   