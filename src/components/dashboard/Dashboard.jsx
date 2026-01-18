import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Style from "./Dashboard.module.css";
import Task from "../tasks/Task";
import { useEffect } from "react";
// import { getTask } from "../redux/apiCalls/apiCalls";
import { taskData } from "../redux/thunk/taskThunk";

const Dashboard = () => {
  const tasks = useSelector((state) => state.taskSlice.tasks) || [];
  console.log(tasks);

  let dispatch = useDispatch();
  useEffect(() => {
    dispatch(taskData());
  }, []);

  // Escrow values
  const escrow = {
    locked: 42500,
    pending: 12800,
    received: 36200,
  };

  const total = escrow.locked + escrow.pending + escrow.received;

  const getPercent = (value) => Math.round((value / total) * 100);

  return (
    <>
      {/* ===== Top Section ===== */}
      <aside className={Style.company}>
        <div>
          <h2>Welcome Jenizo 👋</h2>
          <small>Congratulations on another productive week!</small>
        </div>

        <div>
          <p>KPI’s (Key Performance Indicators)</p>
          <NavLink to="taskForm">Add New Task +</NavLink>
        </div>

        <div>
          <div>
            <p>$150K</p>
            <p>Today Earnings</p>
          </div>
          <div>
            <p>{tasks.length}</p>
            <p>Active Tasks</p>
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

      {/* ===== Bottom Section ===== */}
      <aside className={Style.task}>
        {/* Left */}
        <div>
          <div className={Style.task_header}>
            <span>Tasks Matched For You</span>
            <NavLink>View all</NavLink>
          </div>

          <div className={Style.display_task}>
            <Task tasks={tasks} action="View Details" path="singleTask" />
          </div>
        </div>

        {/* Right */}
        <div>
          <h6>Quick Actions</h6>
          <div className={Style.quick_actions}>
            <p>Post New Task</p>
            <p>Review Tasks</p>
            <p>Go to My Tasks</p>
          </div>

          <h6>Escrow Status</h6>

          {/* 🔥 Escrow Progress Bars */}
          <div className={Style.escrow}>
            <div className={Style.escrow_item}>
              <div className={Style.escrow_label}>
                <span>Locked in escrow</span>
                <span>${escrow.locked}</span>
              </div>
              <div className={Style.progress}>
                <div
                  className={`${Style.progress_bar} ${Style.blue}`}
                  style={{ width: `${getPercent(escrow.locked)}%` }}
                />
              </div>
            </div>

            <div className={Style.escrow_item}>
              <div className={Style.escrow_label}>
                <span>Pending Release</span>
                <span>${escrow.pending}</span>
              </div>
              <div className={Style.progress}>
                <div
                  className={`${Style.progress_bar} ${Style.orange}`}
                  style={{ width: `${getPercent(escrow.pending)}%` }}
                />
              </div>
            </div>

            <div className={Style.escrow_item}>
              <div className={Style.escrow_label}>
                <span>Received This Month</span>
                <span>${escrow.received}</span>
              </div>
              <div className={Style.progress}>
                <div
                  className={`${Style.progress_bar} ${Style.green}`}
                  style={{ width: `${getPercent(escrow.received)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Dashboard;
