import TaskItem from "./TaskItem";

function TaskList({ tasks, toggleTask, deleteTask, onEditRequest, filteredTasks, emptyMessage }) {
  // return (
  //   <div>
  //     {filteredTasks.length === 0 && emptyMessage && (
  //       <p className="task-list-empty">{emptyMessage}</p>
  //     )}
  //     {filteredTasks.map((task) => (
  //       <TaskItem
  //         key={task.id}
  //         task={task}
  //         toggleTask={toggleTask}
  //         deleteTask={deleteTask}
  //         onEditRequest={onEditRequest}
  //       />
  //     ))}
  //   </div>
  // );

  if (filteredTasks.length === 0) {
    return <p className="task-list-empty">{emptyMessage || "No tasks"}</p>;
  }

  return (
    <div className="task-table-shell">
      <table className="task-table">
        <thead>
          <tr>
            <th>Task Title</th>
            <th>Priority</th>
            <th>Due Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
              onEditRequest={onEditRequest}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TaskList;