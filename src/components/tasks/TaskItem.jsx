import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import ConfirmDialog from "../common/ConfirmDailog";
import "./TaskItem.css";

function formatDueDate(dueDate) {
  if (!dueDate) return null;
  return new Date(dueDate).toLocaleString(undefined, {
    month: "short",
    day: "numeric", 
    hour: "numeric",
    minute: "2-digit",
  });
}

function TaskItem({ task, toggleTask, deleteTask, onEditRequest }) {
  const [showConfirm, setShowConfirm] = useState(false);

  function handleConfirmDelete() {
    deleteTask(task.id);
    setShowConfirm(false);
  }

  const formattedDate = formatDueDate(task.dueDate);

  // return (  
  //   <div className="task-item">
  //     <div className="task-left">
        
  //       <label className="custom-checkbox">
  //         <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} />
  //         <span className="custom-checkbox-box" />
  //       </label>

  //       <div className="task-text">
  //         <span className={task.completed ? "completed" : ""}>{task.title}</span>

  //         {(formattedDate || task.priority) && (
  //           <div className="task-meta">
  //             <span className={`priority-dot ${task.priority}`} />
  //             {formattedDate && <span className="task-due">{formattedDate}</span>}
  //           </div>
  //         )}
  //       </div>
  //     </div>

  //     <div className="task-actions">
  //       <button className="icon-btn edit" onClick={() => onEditRequest(task)} aria-label="Edit task">
  //         <Pencil size={18} />
  //       </button>
  //       <button className="icon-btn delete" onClick={() => setShowConfirm(true)} aria-label="Delete task">
  //         <Trash2 size={18} />
  //       </button>
  //     </div>

  //     <ConfirmDialog
  //       isOpen={showConfirm}
  //       title="Delete this task?"
  //       message={`${task.title} will be permanently deleted.`}
  //       onConfirm={handleConfirmDelete}
  //       onCancel={() => setShowConfirm(false)}
  //     />
  //   </div>
  // );

  return (
    <tr className="task-row">
      <td className="task-title-cell">
        <div className="task-title-content">
          <label className="custom-checkbox">
            <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} />
            <span className="custom-checkbox-box" />
          </label>
          <span className={task.completed ? "completed" : ""}>{task.title}</span>
        </div>
      </td>

      <td>
        <span className="priority-cell">
          <span className={`priority-dot ${task.priority}`} />
          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
        </span>
      </td>

      <td>{formattedDate || "—"}</td>

      <td>
        <div className="task-actions">
          <button className="icon-btn edit" onClick={() => onEditRequest(task)} aria-label="Edit task">
            <Pencil size={16} />
          </button>
          <button className="icon-btn delete" onClick={() => setShowConfirm(true)} aria-label="Delete task">
            <Trash2 size={16} />
          </button>
        </div>

        <ConfirmDialog
          isOpen={showConfirm}
          title="Delete this task?"
          message={`${task.title} will be permanently deleted.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setShowConfirm(false)}
        />
      </td>
    </tr>
  );
}

export default TaskItem;