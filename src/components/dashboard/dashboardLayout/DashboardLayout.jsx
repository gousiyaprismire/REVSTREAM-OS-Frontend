import { Outlet } from "react-router-dom";
import Style from "./dashboardLayout.module.css";
import Navbar from "../../navbar/Navbar";

const DashboardLayout = () => {
  return (
    <section className={Style.nav_container}>
      <nav className={Style.navbar}>
        <Navbar />
      </nav>
      <article className={Style.container_outlet}>
        <Outlet />
      </article>
    </section>
  );
};

export default DashboardLayout;
