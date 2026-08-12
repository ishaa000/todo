// src/hooks/useTasks.js
import { useState, useEffect } from "react";

export function useTasks() {
  const [tasks, setTasks] = useState(() => { // Initialize tasks from local storage
    return JSON.parse(localStorage.getItem("tasks")) || [];
  });

  useEffect(() => {   //when task changes, save latest tasks to local storage
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(title, options = {}) {
    if (title.trim() === "") return;
    const newTask = {
         id: Date.now(), 
         title, 
         completed: false ,
         dueDate: options.dueDate || null,
         priority: options.priority || "medium",
         createdAt: Date.now(),

    };
    setTasks((prev) => [...prev, newTask]);
  }

  function editTask(taskId, updates) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              title: updates.title,
              dueDate: updates.dueDate ?? task.dueDate,
              priority: updates.priority ?? task.priority,
            }
          : task
      )
    );
  }

  function toggleTask(taskId) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(taskId) {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  }

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return {
    tasks,
    addTask,
    editTask,
    toggleTask,
    deleteTask,
    totalTasks,
    completedTasks,
    pendingTasks,
  };
}
export default useTasks;