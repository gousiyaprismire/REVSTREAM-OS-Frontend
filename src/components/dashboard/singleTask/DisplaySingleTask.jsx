import { useState } from "react";
import Style from "./displaySingleTask.module.css";
import AcceptTaskModal from "../model/AcceptTaskModel";
import TaskAcceptedModal from "../model/TaskAcceptedModel";
import { useLocation, useNavigate } from "react-router-dom";

const DisplaySingleTask = () => {
  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const { state } = useLocation();
  const navigate = useNavigate();

  // 🚑 Prevent crash if page refreshes
  if (!state) {
    return (
      <div style={{ padding: "40px", color: "white" }}>
        Task not found. <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  const taskData = state;

  const deliverables = [
    "Technical design document",
    "API documentation",
    "User manual and training materials",
    "Deployment and maintenance guides",
  ];

  const handleAcceptTask = () => {
    setShowAcceptModal(false);
    setShowSuccessModal(true);
  };

  return (
    <>
      <section className={Style.task_details_wrapper}>
        <div className={Style.task_card}>
          <h4 className={Style.back}>← Task Details</h4>

          <h2>
            {taskData.title}
            <span className={Style.price}> ({taskData.price})</span>
          </h2>

          <div className={Style.tags}>
            {taskData.skills?.map((tag, i) => (
              <span key={i}>{tag}</span>
            ))}
          </div>

          <h3>Primary Objective</h3>
          <p>{taskData.desc}</p>

          <h3>Deliverables</h3>
          <ul>
            {deliverables.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <div className={Style.action_row}>
            <button className={Style.ghost}>Save For Later</button>
            <button
              className={Style.primary}
              onClick={() => setShowAcceptModal(true)}
            >
              Accept Now
            </button>
          </div>
        </div>

        <div className={Style.side_panel}>
          <div className={Style.info_card}>
            <h4>⏳ Time & Deadline</h4>
            <p>
              <strong>Deadline</strong>
              <br />
              {taskData.duration || "N/A"}
            </p>
          </div>

          <div className={`${Style.info_card} ${Style.note}`}>
            <h4>📝 Note</h4>
            <p>{taskData.note || "No notes provided."}</p>
          </div>

          <div className={Style.info_card}>
            <h4>Ask Questions</h4>
            <textarea placeholder="Enter your queries here..." />
            <button className={`${Style.primary} ${Style.full}`}>Submit</button>
          </div>
        </div>
      </section>

      {showAcceptModal && (
        <AcceptTaskModal
          task={taskData}
          onClose={() => setShowAcceptModal(false)}
          onAccept={handleAcceptTask}
        />
      )}

      {showSuccessModal && (
        <TaskAcceptedModal
          task={taskData}
          onClose={() => setShowSuccessModal(false)}
        />
      )}
    </>
  );
};

export default DisplaySingleTask;
