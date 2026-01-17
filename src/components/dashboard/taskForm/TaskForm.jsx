import React, { useRef, useState } from "react";
import Style from "./taskFrom.module.css";
import { useDispatch } from "react-redux";
import { addTaskData } from "../../redux/thunk/taskThunk";

const TaskForm = () => {
  const fileInputRef = useRef(null);

  const [taskDetails, setTaskDetails] = useState({
    title: "",
    description: "",
    type: "",
    dueDate: "",
    urgency: "",
    attachments: [],
    note: "",
    price: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskDetails((prev) => ({ ...prev, [name]: value }));
  };

  let dispatch = useDispatch();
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

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalTask = {
      ...taskDetails,
      createdAt: new Date(),
    };

    dispatch(addTaskData(finalTask));
    // console.log(finalTask);
  };

  return (
    <section className={Style.task_form}>
      <form onSubmit={handleSubmit}>
        {/* Title */}
        <aside>
          <label>Task Title/Name</label>
          <input
            type="text"
            name="title"
            value={taskDetails.title}
            onChange={handleChange}
            placeholder="Enter The Title"
            required
          />
        </aside>

        {/* Description */}
        <aside>
          <label>Task Description</label>
          <textarea
            name="description"
            value={taskDetails.description}
            onChange={handleChange}
            placeholder="Enter your description here!"
          />
        </aside>

        {/* Type */}
        <aside>
          <label>Task Type/Category</label>
          <select
            name="type"
            value={taskDetails.type}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="work">Work</option>
            <option value="personal">Personal</option>
            <option value="urgent">Urgent</option>
          </select>
        </aside>

        {/* Due Date */}
        <aside>
          <label>Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={taskDetails.dueDate}
            onChange={handleChange}
          />
        </aside>

        {/* Urgency */}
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
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </label>
          ))}
        </aside>

        {/* 🔥 Drag & Drop Upload */}
        <aside>
          <label>Upload Attachments</label>

          <div
            className={Style.drop_zone}
            onClick={() => fileInputRef.current.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
          >
            <p>
              <strong>Drag and drop files here</strong>
              <br />
              Or click to browse. All files are acceptable
            </p>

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
              <span key={index} className={Style.file_chip}>
                {file.name}
                <button type="button" onClick={() => removeFile(index)}>
                  ×
                </button>
              </span>
            ))}
          </div>
        </aside>

        {/* Note */}
        <aside>
          <label>Note</label>
          <input
            type="text"
            name="note"
            value={taskDetails.note}
            onChange={handleChange}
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
