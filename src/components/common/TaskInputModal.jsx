import "./TaskInputModal.css";

function TaskInputModal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="task-modal-overlay" onClick={onClose}>
      <div className="task-modal-panel" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

export default TaskInputModal;