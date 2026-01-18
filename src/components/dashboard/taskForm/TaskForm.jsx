import React, { useRef, useState } from "react";
import Style from "./taskFrom.module.css";
import { useDispatch } from "react-redux";
import { addTaskData } from "../../redux/thunk/taskThunk";

const TaskForm = () => {
  const fileInputRef = useRef(null);
  const dispatch = useDispatch();

  const [taskDetails, setTaskDetails] = useState({
    title: "",
    description: "",
    type: "",
    dueDate: "",
    urgency: "",
    attachments: [],
    note: "",
    price: "",
    skill: [], // ✅ skills as array
  });

  const [skillInput, setSkillInput] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskDetails((prev) => ({ ...prev, [name]: value }));
  };

  /* ---------- Skills Logic ---------- */
  const handleSkillKeyDown = (e) => {
    if (e.key === "Enter" && skillInput.trim()) {
      e.preventDefault();

      if (!taskDetails.skill.includes(skillInput.trim())) {
        setTaskDetails((prev) => ({
          ...prev,
          skill: [...prev.skill, skillInput.trim()],
        }));
      }

      setSkillInput("");
    }
  };

  const removeSkill = (index) => {
    setTaskDetails((prev) => ({
      ...prev,
      skill: prev.skill.filter((_, i) => i !== index),
    }));
  };

  /* ---------- File Upload ---------- */
  const handleFiles = (files) => {
    setTaskDetails((prev) => ({
      ...prev,
      attachments: [...prev.attachments, ...Array.from(files)],
    }));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };

  const removeFile = (index) => {
    setTaskDetails((prev) => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index),
    }));
  };

  /* ---------- Submit ---------- */
  const handleSubmit = (e) => {
    e.preventDefault();

    const finalTask = {
      ...taskDetails,
      price: Number(taskDetails.price),
      createdAt: new Date(),
    };

    // console.log(finalTask);
    dispatch(addTaskData(finalTask));

    // reset form
    setTaskDetails({
      title: "",
      description: "",
      type: "",
      dueDate: "",
      urgency: "",
      attachments: [],
      note: "",
      price: "",
      skill: [],
    });
    setSkillInput("");
  };

  return (
    <section className={Style.task_form}>
      <form onSubmit={handleSubmit}>
        <aside>
          <label>Task Title</label>
          <input
            type="text"
            name="title"
            value={taskDetails.title}
            onChange={handleChange}
            required
            placeholder="Enter the title"
          />
        </aside>

        <aside>
          <label>Description</label>
          <textarea
            name="description"
            value={taskDetails.description}
            onChange={handleChange}
            placeholder="Enter the description"
          />
        </aside>

        <aside>
          <label>Price</label>
          <input
            type="number"
            name="price"
            value={taskDetails.price}
            onChange={handleChange}
            min="1"
            required
            placeholder="Enter the Price"
          />
        </aside>

        {/* 🔥 Skills Input */}
        <aside>
          <label>Skills</label>
          <input
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleSkillKeyDown}
            placeholder="Type a skill and press Enter"
          />

          <div className={Style.skill_list}>
            {taskDetails.skill.map((skill, index) => (
              <span key={index} className={Style.skill_chip}>
                {skill}
                <button type="button" onClick={() => removeSkill(index)}>
                  ×
                </button>
              </span>
            ))}
          </div>
        </aside>

        <aside>
          <label>Task Type</label>
          <select
            name="type"
            value={taskDetails.type}
            onChange={handleChange}
            required
          >
            <option value="">Select</option>
            <option value="work">Work</option>
            <option value="personal">Personal</option>
            <option value="urgent">Urgent</option>
          </select>
        </aside>

        <aside>
          <label>Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={taskDetails.dueDate}
            onChange={handleChange}
          />
        </aside>

        <aside>
          <label>Urgency</label>
          {["high", "medium", "low"].map((level) => (
            <label key={level}>
              <input
                type="radio"
                name="urgency"
                value={level}
                checked={taskDetails.urgency === level}
                onChange={handleChange}
              />
              {level.toUpperCase()}
            </label>
          ))}
        </aside>

        {/* File Upload */}
        <aside>
          <label>Attachments</label>
          <div
            className={Style.drop_zone}
            onClick={() => fileInputRef.current.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
          >
            <p>Drag & Drop or Click to Upload</p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              hidden
              onChange={(e) => handleFiles(e.target.files)}
            />
          </div>

          <div className={Style.file_list}>
            {taskDetails.attachments.map((file, index) => (
              <span key={index}>
                {file.name}
                <button type="button" onClick={() => removeFile(index)}>
                  ×
                </button>
              </span>
            ))}
          </div>
        </aside>

        <aside>
          <label>Note</label>
          <input
            type="text"
            name="note"
            value={taskDetails.note}
            onChange={handleChange}
            placeholder="Enter the note"
          />
        </aside>

        <aside>
          <button type="submit">Add Task</button>
        </aside>
      </form>
    </section>
  );
};

export default TaskForm;
