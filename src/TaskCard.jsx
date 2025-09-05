import React from "react";
import "./index.css";

const TaskCard = ({ title, description, assignedUser, users, task, onMoveTask }) => {
  const user = assignedUser && users[assignedUser];
  
  const handleDragStart = (e) => {
    e.dataTransfer.setData('application/json', JSON.stringify(task));
    e.target.classList.add('dragging');
  };

  const handleDragEnd = (e) => {
    e.target.classList.remove('dragging');
  };

  const handleClick = () => {
    // Cycle through statuses: todo -> inProgress -> done -> todo
    const statusMap = {
      'todo': 'inProgress',
      'inProgress': 'done', 
      'done': 'todo'
    };
    
    const currentStatus = task.status || 'todo';
    const newStatus = statusMap[currentStatus] || 'todo';
    
    onMoveTask(task.id, newStatus);
  };
  
  return (
    <div 
      className="task-card"
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleClick}
      title="Click to change status or drag to move"
    >
      <h4 className="card_title">{title}</h4>
      {user && (
        <span className="card_user">{user.firstName} {user.lastName}</span>
      )}
      <p className="card_description">{description}</p>
    </div>
  );
};

export default TaskCard;
