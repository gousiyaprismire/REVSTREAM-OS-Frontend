import { NavLink } from "react-router-dom";
import "./Navbar.css";
import { useState } from "react";

const Navbar = () => {
  let [role, setRole] = useState("user");
  let adminNavbar = [
    {
      name: "Super Admin Dashboard",
      path: "superAdminDashboard",
    },
    {
      name: "Company Management",
      path: "companyManagement",
    },
    {
      name: "Task Control",
      path: "adminTaskControl",
    },
    {
      name: "Payment Control",
      path: "paymentControl",
    },
    {
      name: "Dispute & Misuse Control",
      path: "disputeMisuseControl",
    },
    {
      name: "Access & Security Control",
      path: "accessSecurityControl",
    },
    {
      name: "Content & Config Control",
      path: "contentConfigControl",
    },
    {
      name: "Help & Support",
      path: "enterpriseTrustCmpliance",
    },
  ];

  let userNavbar = () => {
    return (
      <>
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
        <NavLink
          to="liveEarings"
          className={({ isActive }) => isActive && "active"}
        >
          Live Earnings
        </NavLink>
        {/* <NavLink
          to="paymentMethods"
          className={({ isActive }) => isActive && "active"}
        >
          Payments
        </NavLink> */}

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
        <NavLink
          to="myWallet"
          className={({ isActive }) => isActive && "active"}
        >
          My Wallet
        </NavLink>
      </>
    );
  };
  return (
    <>
      <aside className="sidebar">
        <h3 className="logo">Logo</h3>
        <nav>
          {
            // userNavbar()
            role === "admin"
              ? adminNavbar.map((value) => {
                  return (
                    <NavLink
                      to={`${value.path}`}
                      className={({ isActive }) => isActive && "active"}
                    >
                      {value.name}
                    </NavLink>
                  );
                })
              : userNavbar()
          }
        </nav>
      </aside>
    </>
  );
};

export default Navbar;
