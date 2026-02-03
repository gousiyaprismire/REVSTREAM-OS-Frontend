import { NavLink } from "react-router-dom";
import Style from "../dashboard/dashboardLayout/dashboardLayout.module.css";
import { CgProfile } from "react-icons/cg";
import { FaWallet } from "react-icons/fa";
import { useSelector } from "react-redux";

const Profile = () => {
  const wallet = useSelector((state) => state.wallet.wallet.wallet?.balance);
  return (
    <div className={Style.profile_route_container}>
      <NavLink to="/app/dashboardLayout/myWallet">
        <FaWallet /> : <small>₹ {wallet}</small>
      </NavLink>
      <NavLink to="/app/dashboardLayout/profile">
        <CgProfile />
      </NavLink>
    </div>
  );
};

export default Profile;
