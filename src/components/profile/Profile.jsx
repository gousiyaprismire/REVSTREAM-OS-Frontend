import { NavLink } from "react-router-dom";
import Style from "../dashboard/dashboardLayout/dashboardLayout.module.css";
import { CgProfile } from "react-icons/cg";
import { FaWallet } from "react-icons/fa";

const Profile = () => {
  return (
    <div className={Style.profile_route_container}>
      <NavLink to="/app/dashboardLayout/myWallet">
        <FaWallet /> : 0
      </NavLink>
      <NavLink to="/app/dashboardLayout/profile">
        <CgProfile />
      </NavLink>
    </div>
  );
};

export default Profile;
