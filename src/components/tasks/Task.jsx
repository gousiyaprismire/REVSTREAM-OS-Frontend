import "./Task.css";

const Task = ({ tasks }) => {
  
  return (
    <>
      {tasks.map((task, i) => (
        <div className="task-card" key={i}>
          <div className="task-top">
            <span>Task ID : #{task.id}</span>
            <span>MATCH: {task.match}</span>
            <span>{task.time}</span>
          </div>

          <h3>
            {task.title} <span className="price">({task.price})</span>
          </h3>

          <div className="skills">
            {task.skills.map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>

          <div className="task-bottom">
            <div className="meta">
              Urgency : <span className="high">{task.urgency}</span>
              <span> ⏱ {task.daysLeft}</span>
            </div>

            <button className="action-btn">{task.action} →</button>
          </div>
        </div>
      ))}
    </>
  );
};

export default Task;
