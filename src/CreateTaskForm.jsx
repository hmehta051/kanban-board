import React, { useState } from "react";

const CreateTaskForm = ({ onAddTask }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = {
      id: Date.now().toString(),
      title,
      description,
    };

    onAddTask(newTask);
    setTitle("");
    setDescription("");
  };

  return (
    <div className="create-task-section">
      <h3 className="create-task-title">Create task</h3>
      <form className="create-task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Collect item"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="task-input"
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="task-textarea"
        />
        <button type="submit" className="add-task-btn">Add new task</button>
      </form>
    </div>
  );
};

export default CreateTaskForm;
