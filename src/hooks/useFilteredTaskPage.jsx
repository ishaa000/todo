
import { useState } from "react";
import { useTaskContext } from "../context/TaskContext";

export function useFilteredTaskPage(filterFn) {
  const { tasks, addTask, editTask, toggleTask, deleteTask } = useTaskContext();
  const [editingTask, setEditingTask] = useState(null);

  const filteredTasks = tasks
    .filter(filterFn)
    .sort((a, b) => b.createdAt - a.createdAt);

  return {
    tasks,
    filteredTasks,
    addTask,
    editTask,
    toggleTask,
    deleteTask,
    editingTask,
    setEditingTask,
  };
}