import React, { useState, useEffect } from "react";
import TaskColumn from "./TaskColumn";
import CreateTaskForm from "./CreateTaskForm";
import "./index.css";

const TASKS_URL = "https://api-regional.codesignalcontent.com:443/task-management-system/tasks";
const USERS_URL = "https://api-regional.codesignalcontent.com/task-management-system/users";

const App = () => {
  const [tasks, setTasks] = useState({
    todoItems: [],
    inProgressItems: [],
    doneItems: []
  });
  const [users, setUsers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch user data by ID
  const fetchUser = async (userId) => {
    try {
      const response = await fetch(`${USERS_URL}/${userId}`);
      if (response.ok) {
        const userData = await response.json();
        return userData;
      } else if (response.status === 404) {
        return { id: userId, firstName: "Unknown", lastName: "User" };
      }
      return null;
    } catch (error) {
      console.error(`Error fetching user ${userId}:`, error);
      return { id: userId, firstName: "Unknown", lastName: "User" };
    }
  };

  // Fetch all tasks and users
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch tasks
      const tasksResponse = await fetch(TASKS_URL);
      if (!tasksResponse.ok) {
        throw new Error('Failed to fetch tasks');
      }
      const tasksData = await tasksResponse.json();
      
      console.log('Tasks data from API:', tasksData);

      // Get unique user IDs from tasks
      const userIds = [...new Set(tasksData.flatMap(task => 
        task.assignedUser ? [task.assignedUser] : []
      ))];

      console.log('User IDs found:', userIds);

      // Fetch all users
      const usersData = {};
      for (const userId of userIds) {
        const userData = await fetchUser(userId);
        if (userData) {
          usersData[userId] = userData;
        }
      }

      console.log('Users data:', usersData);
      setUsers(usersData);

      // Organize tasks by status - handle different possible status values
      const organizedTasks = {
        todoItems: tasksData.filter(task => 
          task.status === 'todo' || task.status === 'To Do' || task.status === 'TO_DO' || !task.status
        ),
        inProgressItems: tasksData.filter(task => 
          task.status === 'inProgress' || task.status === 'In Progress' || task.status === 'IN_PROGRESS'
        ),
        doneItems: tasksData.filter(task => 
          task.status === 'done' || task.status === 'Done' || task.status === 'DONE'
        )
      };

      // If no tasks are categorized, put all tasks in todo as fallback
      const totalCategorized = organizedTasks.todoItems.length + organizedTasks.inProgressItems.length + organizedTasks.doneItems.length;
      if (totalCategorized === 0 && tasksData.length > 0) {
        console.log('No tasks categorized by status, putting all in todo');
        organizedTasks.todoItems = tasksData;
      }

      console.log('Organized tasks:', organizedTasks);
      setTasks(organizedTasks);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to load tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = (newTask) => {
    setTasks((prev) => ({
      ...prev,
      todoItems: [...prev.todoItems, newTask],
    }));
  };

  const handleMoveTask = (taskId, newStatus) => {
    setTasks((prev) => {
      const allTasks = [...prev.todoItems, ...prev.inProgressItems, ...prev.doneItems];
      const taskToMove = allTasks.find(task => task.id === taskId);
      
      if (!taskToMove) return prev;

      // Remove task from all columns
      const updatedTask = { ...taskToMove, status: newStatus };
      
      const newTodoItems = prev.todoItems.filter(task => task.id !== taskId);
      const newInProgressItems = prev.inProgressItems.filter(task => task.id !== taskId);
      const newDoneItems = prev.doneItems.filter(task => task.id !== taskId);

      // Add task to appropriate column
      switch (newStatus) {
        case 'todo':
          return {
            ...prev,
            todoItems: [...newTodoItems, updatedTask],
            inProgressItems: newInProgressItems,
            doneItems: newDoneItems
          };
        case 'inProgress':
          return {
            ...prev,
            todoItems: newTodoItems,
            inProgressItems: [...newInProgressItems, updatedTask],
            doneItems: newDoneItems
          };
        case 'done':
          return {
            ...prev,
            todoItems: newTodoItems,
            inProgressItems: newInProgressItems,
            doneItems: [...newDoneItems, updatedTask]
          };
        default:
          return prev;
      }
    });
  };

  if (loading) {
    return (
      <div className="app">
        <aside className="sidebar">
          <div className="sidebar-item">
            <span className="sidebar-icon">📊</span>
            <span>HISTORY</span>
          </div>
          <div className="sidebar-item">
            <span className="sidebar-icon">📋</span>
            <span>RULES</span>
          </div>
          <div className="sidebar-item">
            <span className="sidebar-icon">ℹ️</span>
            <span>INFO</span>
          </div>
          <div className="sidebar-item">
            <span className="sidebar-icon">⚙️</span>
            <span>SETTINGS</span>
          </div>
        </aside>
        
        <main className="main-content">
          <div className="loading">Loading tasks...</div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <aside className="sidebar">
          <div className="sidebar-item">
            <span className="sidebar-icon">📊</span>
            <span>HISTORY</span>
          </div>
          <div className="sidebar-item">
            <span className="sidebar-icon">📋</span>
            <span>RULES</span>
          </div>
          <div className="sidebar-item">
            <span className="sidebar-icon">ℹ️</span>
            <span>INFO</span>
          </div>
          <div className="sidebar-item">
            <span className="sidebar-icon">⚙️</span>
            <span>SETTINGS</span>
          </div>
        </aside>
        
        <main className="main-content">
          <div className="error">
            <p>{error}</p>
            <button onClick={fetchTasks} className="retry-btn">Retry</button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-item">
          <span className="sidebar-icon">📊</span>
          <span>HISTORY</span>
        </div>
        <div className="sidebar-item">
          <span className="sidebar-icon">📋</span>
          <span>RULES</span>
        </div>
        <div className="sidebar-item">
          <span className="sidebar-icon">ℹ️</span>
          <span>INFO</span>
        </div>
        <div className="sidebar-item">
          <span className="sidebar-icon">⚙️</span>
          <span>SETTINGS</span>
        </div>
      </aside>
      
      <main className="main-content">
        <CreateTaskForm onAddTask={handleAddTask} />
        
        <h2 className="board-title">Tasks</h2>
        <div className="board-columns">
          <TaskColumn 
            title="To Do" 
            tasks={tasks.todoItems} 
            users={users} 
            columnType="todo"
            onMoveTask={handleMoveTask}
          />
          <TaskColumn 
            title="In Progress" 
            tasks={tasks.inProgressItems} 
            users={users} 
            columnType="inProgress"
            onMoveTask={handleMoveTask}
          />
          <TaskColumn 
            title="Done" 
            tasks={tasks.doneItems} 
            users={users} 
            columnType="done"
            onMoveTask={handleMoveTask}
          />
        </div>
      </main>
    </div>
  );
};

export default App;

