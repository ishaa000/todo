
import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import "./PriorityDropdown.css";

const PRIORITIES = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

function PriorityDropdown({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const current = PRIORITIES.find((p) => p.value === value) || PRIORITIES[1];

  // Close the menu if thea user clicks anywhere outside this component
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSelect(priorityValue) {
    onChange(priorityValue);
    setIsOpen(false);
  }

  return (
    <div className="priority-dropdown" ref={containerRef}>
      <button
        type="button"
        className="priority-dropdown-trigger"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className={`priority-dot ${current.value}`} />
        {current.label}
        <ChevronDown size={14} />
      </button>

      {isOpen && (
        <div className="priority-dropdown-menu">
          {PRIORITIES.map((p) => (
            <button
              key={p.value}
              type="button"
              className={`priority-dropdown-item ${p.value === value ? "selected" : ""}`}
              onClick={() => handleSelect(p.value)}
            >
              <span className={`priority-dot ${p.value}`} />
              {p.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default PriorityDropdown;
