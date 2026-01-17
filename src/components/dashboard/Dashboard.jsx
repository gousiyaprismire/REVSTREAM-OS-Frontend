import { NavLink } from "react-router-dom";
import Style from "./Dashboard.module.css";
import Task from "../tasks/Task";
const Dashboard = () => {
  const tasks = [
    {
      id: "0002692347",
      title: "Dashboard Redesign",
      price: "$1,200",
      skills: ["Figma", "UI/UX", "Prototyping", "A/B Testing"],
      urgency: "High",
      daysLeft: "13 days left",
      match: "94%",
      time: "5h",
      action: "View Details",
    },
    {
      id: "0002692347",
      title: "Dashboard Redesign",
      price: "$1,200",
      skills: ["Figma", "UI/UX", "Prototyping", "A/B Testing"],
      urgency: "High",
      daysLeft: "13 days left",
      match: "94%",
      time: "5h",
      action: "View Details",
    },
  ];
  return (
    <>
      <aside className={Style.company}>
        <div>
          <h2>Welcome Jenizo 👋</h2>
          <small>Congratulations on another productive week!</small>
        </div>
        <div>
          <p>KPI’s (Key Performance Indicators)</p>
          <NavLink to="taskForm">Add Task +</NavLink>
        </div>
        <div>
          <div>
            <p>150K</p>
            <p>Today Earnings</p>
          </div>
          <div>
            <p>15</p>
            <p>Active Task</p>
          </div>
          <div>
            <p>80%</p>
            <p>Team Utilization</p>
          </div>
          <div>
            <p>5</p>
            <p>Pending Approvals</p>
          </div>
        </div>
      </aside>
      <aside className={Style.task}>
        <div>
          <span>Tasked Matched For You</span>
          <NavLink>View All</NavLink>
          <div className={Style.display_task}>
            <NavLink to="singleTask">Single Task</NavLink>
            <Task tasks={tasks} />
          </div>
        </div>
        <div>
          <h6>Quick Actions</h6>
          <div>1</div>
          <div>2</div>
        </div>
      </aside>
    </>
  );
};

export default Dashboard;
