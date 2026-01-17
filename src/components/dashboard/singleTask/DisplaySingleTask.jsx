import { useState } from "react";
import Style from "./displaySingleTask.module.css";
import AcceptTaskModal from "../model/AcceptTaskModel";
import TaskAcceptedModal from "../model/TaskAcceptedModel";

const DisplaySingleTask = () => {
  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const taskData = {
    title: "Dashboard Redesign",
    price: 1200,
    currency: "USD",
    taskId: "#0002692347",
    tags: ["Figma", "UI/UX", "Prototyping", "A/B Testing"],

    primaryObjective:
      "Develop an interactive, real-time dashboard to consolidate, visualize, and monitor key performance indicators (KPIs), operational metrics, and business intelligence data from multiple data sources into a single-pane-of-glass view.",

    skills: [
      "Proficiency is essential in Figma.",
      "Strong working knowledge of Adobe Creative Suite (Photoshop, Illustrator, After Effects).",
      "Basic understanding of HTML/CSS constraints.",
      "Familiarity with After Effects or interaction design tools is a plus.",
    ],

    deliverables: [
      "Technical design document",
      "API documentation",
      "User manual and training materials",
      "Deployment and maintenance guides",
    ],

    timeline: {
      estimated: "2 – 3 weeks",
      deadline: "Mon, Jan 25, 2026",
    },

    note: "Please review all task details before accepting and also check for schedule conflicts with your existing commitments.",
  };

  const handleAcceptTask = () => {
    setShowAcceptModal(false);

    // 🔐 Backend API call will go here later
    // dispatch(acceptTaskThunk(taskData))

    setShowSuccessModal(true);
  };

  return (
    <>
      <section className={Style.task_details_wrapper}>
        {/* LEFT CARD */}
        <div className={Style.task_card}>
          <h4 className={Style.back}>← Task Details</h4>

          <h2>
            {taskData.title}{" "}
            <span className={Style.price}>
              (${taskData.price.toLocaleString()})
            </span>
          </h2>

          <div className={Style.tags}>
            {taskData.tags.map((tag, i) => (
              <span key={i}>{tag}</span>
            ))}
          </div>

          <h3>Primary Objective</h3>
          <p>{taskData.primaryObjective}</p>

          <h3>Skills & Tools</h3>
          <ul>
            {taskData.skills.map((skill, i) => (
              <li key={i}>{skill}</li>
            ))}
          </ul>

          <h3>Deliverables</h3>
          <ul>
            {taskData.deliverables.map((item, i) => (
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

        {/* RIGHT SIDE */}
        <div className={Style.side_panel}>
          <div className={Style.info_card}>
            <h4>⏳ Time & Deadline</h4>
            <p>
              <strong>Estimated Time</strong>
              <br />
              {taskData.timeline.estimated}
            </p>
            <p>
              <strong>Deadline</strong>
              <br />
              {taskData.timeline.deadline}
            </p>
          </div>

          <div className={`${Style.info_card} ${Style.note}`}>
            <h4>📝 Note</h4>
            <p>{taskData.note}</p>
          </div>

          <div className={Style.info_card}>
            <h4>Ask Questions</h4>
            <textarea placeholder="Enter your queries here..." />
            <button className={`${Style.primary} ${Style.full}`}>Submit</button>
          </div>
        </div>
      </section>

      {/* ACCEPT CONFIRMATION MODAL */}
      {showAcceptModal && (
        <AcceptTaskModal
          task={taskData}
          onClose={() => setShowAcceptModal(false)}
          onAccept={handleAcceptTask}
        />
      )}

      {/* SUCCESS MODAL */}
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
