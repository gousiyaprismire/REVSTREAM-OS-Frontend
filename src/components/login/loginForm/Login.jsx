import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Background from "../../background/Background";
import Style from "./login.module.css";
import { useDispatch } from "react-redux";
import { loginData } from "../../redux/thunk/authThunk";

const Login = () => {
  const [details, setDetails] = useState({
    email: "",
    password: "",
  });
  const [agree, setAgree] = useState(false);
  const { email, password } = details;
  let navigate = useNavigate();
  let dispatch = useDispatch();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setDetails({ ...details, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === "" || password === "") {
      alert("Fill all the fields");
    } else if (!agree) {
      alert("Please agree to the Terms & Privacy Policy");
    } else {
      dispatch(loginData(details));
      navigate("dashboardLayout");
    }
    setDetails({
      email: "",
      password: "",
    });
    setAgree(false);
  };

  let formValue = () => {
    return (
      <form onSubmit={handleSubmit} className={Style.form}>
        <aside>
          <input
            type="text"
            name="email"
            value={email}
            onChange={handleChange}
            placeholder="Company Email ID"
          />
          <input
            type="password"
            name="password"
            value={password}
            onChange={handleChange}
            placeholder="Password"
          />
        </aside>

        <aside>
          <NavLink to="lostPassword">Password Lost?</NavLink>
        </aside>

        <aside>
          <p>
            Admin access only. Employees access through internal company
            dashboard
          </p>
        </aside>

        <aside>
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
          <span>I agree to the terms & Privacy Policy</span>
        </aside>

        <aside>
          <p>
            Don't have an account? <NavLink to="Registration">Sign Up</NavLink>
          </p>
          <button type="submit">Login</button>
        </aside>
      </form>
    );
  };

  return <Background data={formValue} heading_data={"Login"} />;
};

export default Login;
