import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [receiverMode, setReceiverMode] = useState(true);

  return (
    <>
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
          <NavLink
            to="."
            end="true"
            className={({ isActive }) => isActive && "active"}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="taskMarketPlace"
            className={({ isActive }) => isActive && "active"}
          >
            Task Market Place
          </NavLink>
          <NavLink
            to="internalTaskBoard"
            className={({ isActive }) => isActive && "active"}
          >
            Internal Task board
          </NavLink>
          <NavLink
            to="taskForm"
            className={({ isActive }) => isActive && "active"}
          >
            Add New Task
          </NavLink>
          <NavLink className={({ isActive }) => isActive && "active"}>
            Live Earnings
          </NavLink>
          <NavLink className={({ isActive }) => isActive && "active"}>
            Insights
          </NavLink>
          <NavLink className={({ isActive }) => isActive && "active"}>
            Payments
          </NavLink>

          <NavLink
            to="settings"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Settings
          </NavLink>

          <NavLink
            to="enterpriseTrustCompliance"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Help & Supports
          </NavLink>
          <NavLink className={({ isActive }) => isActive && "active"}>
            My Wallet
          </NavLink>
        </nav>
      </aside>
    </>
  );
};

export default Navbar;
