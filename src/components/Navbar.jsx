import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <NavLink to="/login">Login</NavLink>
      <NavLink to="/Registration">Registration</NavLink>
      <NavLink to="/taskMarketPlace">Task Market Place</NavLink>
      
    </div>
  );
};

export default Navbar;
