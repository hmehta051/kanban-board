import React from "react";
import TaskCard from "./TaskCard";

const TaskColumn = ({ title, tasks, users, columnType, onMoveTask }) => {
  console.log(`TaskColumn ${title}:`, tasks);
  
  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drag-over');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    
    try {
      const taskData = JSON.parse(e.dataTransfer.getData('application/json'));
      
      // Don't move if it's already in the same column
      if (taskData.status === columnType) {
        return;
      }
      
      onMoveTask(taskData.id, columnType);
    } catch (error) {
      console.error('Error handling drop:', error);
    }
  };
  
  return (
    <div 
      className="task-column"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <h3 className="task-column-title">{title}</h3>
      {tasks && tasks.length > 0 ? (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            title={task.title}
            description={task.description}
            assignedUser={task.assignedUser}
            users={users}
            task={task}
            onMoveTask={onMoveTask}
          />
        ))
      ) : (
        <p className="no-tasks">No tasks in this column</p>
      )}
    </div>
  );
};

export default TaskColumn;
