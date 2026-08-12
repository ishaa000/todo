import { useState } from "react";
import { useFilteredTaskPage } from "../hooks/useFilteredTaskPage";
import { isUpcoming } from "../utils/dateHelpers";
import TaskList from "../components/tasks/TaskList";
import TaskInput from "../components/tasks/TaskInput";
import TaskInputModal from "../components/common/TaskInputModal";
import "./HomePage.css";

function Upcoming() {
  const { filteredTasks, tasks, addTask, editTask, toggleTask, deleteTask, editingTask, setEditingTask } =
    useFilteredTaskPage(isUpcoming);

  const [isAddOpen, setIsAddOpen] = useState(false);

  function handleEditRequest(task) {
    setEditingTask(task);
    setIsAddOpen(true);
  }

  function handleModalClose() {
    setIsAddOpen(false);
    setEditingTask(null);
  }

  return (
    <div className="home-page">

      <div className="task-toolbar task-toolbar--end">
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
          emptyMessage="No upcoming task"
        />
      </div>

      <TaskInputModal isOpen={isAddOpen} onClose={handleModalClose}>
        <TaskInput
          addTask={addTask}
          editTask={editTask}
          editingTask={editingTask}
          onDoneEditing={handleModalClose}
        />
      </TaskInputModal>
    </div>
  );
}

export default Upcoming;