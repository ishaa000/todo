// src/pages/HomePage.jsx
import { useState } from "react";
import { useTaskContext } from "../context/TaskContext";
import TaskList from "../components/tasks/TaskList";
import {useTasks} from "../hooks/useTasks";
import TaskInput from "../components/tasks/TaskInput";
import TaskInputModal from "../components/common/TaskInputModal";
import { getPriorityColor } from "../utils/priorityHelpers";

import "./HomePage.css";

function HomePage() {
    const { tasks, addTask, toggleTask, deleteTask, editTask, totalTasks, completedTasks, pendingTasks } =
    useTaskContext();

    const [filter, setFilter] = useState("all");
    const [editingTask, setEditingTask] = useState(null);
    const [isAddOpen, setIsAddOpen] = useState(false);

    const highCount = tasks.filter(t => t.priority === "high").length;
    const mediumCount = tasks.filter(t => t.priority === "medium").length;
    const lowCount = tasks.filter(t => t.priority === "low").length;

    const filteredTasks = tasks.filter((task) => {
        if (filter === "completed") return task.completed;
        if (filter === "pending") return !task.completed;
        return true;
        
    })
    .sort((a, b) => b.id - a.id);


    function handleEditRequest(task) {
        setEditingTask(task);
        setIsAddOpen(true);
    }

    function handleModalClose() {
        setEditingTask(null);
        setIsAddOpen(false);
    }

    function getEmptyMessage(filter) {
        if (filter === "completed") return "No completed tasks";
        if (filter === "pending") return "No pending tasks";
        return "No tasks yet — click + Add Task to create one!";
    }

    return (
        <div className="home-page">
            

            {/* <ul className="task-stats">
                <li>Total: {totalTasks}</li>
                <li>Completed: {completedTasks}</li>
                <li>Pending: {pendingTasks}</li>
            </ul> */}
            <div className="task-toolbar">
                <div className="task-filters">
                    <button
                    className={filter === "all" ? "active" : ""}
                    onClick={() => setFilter("all")}
                    >
                    All ({totalTasks})
                    </button>
                    <button
                    className={filter === "pending" ? "active" : ""}
                    onClick={() => setFilter("pending")}
                    >
                    Pending ({pendingTasks})
                    </button>
                    <button
                    className={filter === "completed" ? "active" : ""}
                    onClick={() => setFilter("completed")}
                    >
                    Completed ({completedTasks})
                    </button>
                </div>
                {/* <div className="priority-filters">
                    <ul className="priority-stats">Priority:
                        <li><span className="filter-dot" style={{ "--priority-color": getPriorityColor("high") }} /> High ({highCount})</li>
                        <li><span className="filter-dot" style={{ "--priority-color": getPriorityColor("medium") }} /> Medium ({mediumCount})</li>
                        <li><span className="filter-dot" style={{ "--priority-color": getPriorityColor("low") }} /> Low ({lowCount})</li>
                    </ul>
                </div> */}
                <button className="add-task-trigger" onClick={() => setIsAddOpen(true)}>
                    Add Task
                </button>
                
            </div>
            <div className="task-list-container">
            <TaskList
                tasks={tasks}
                filteredTasks={filteredTasks}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
                onEditRequest={handleEditRequest}
                emptyMessage={getEmptyMessage(filter)}
            />
            </div>

            

            <TaskInputModal isOpen={isAddOpen} onClose={handleModalClose}>
                <TaskInput addTask={addTask} editTask={editTask} editingTask={editingTask} onDoneEditing={handleModalClose}/>
            </TaskInputModal>
        </div>
  );
}

export default HomePage;