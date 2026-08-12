import { useState, useEffect, useRef } from "react";
import PriorityDropdown from "./PriorityDropdown";
import * as chrono from "chrono-node";
import "./TaskInput.css";

function TaskInput({ addTask, editTask, editingTask, onDoneEditing, initialDate, showDatePicker = true }) {
  const [rawInput, setRawInput] = useState('');
  const [priority, setPriority] = useState('medium');

  // Manual structured states
  const [manualDate, setManualDate] = useState(''); // "YYYY-MM-DD"
  const [manualTime, setManualTime] = useState(''); // "HH:MM"
  const [dateTouched, setDateTouched] = useState(false);
  const [timeTouched, setTimeTouched] = useState(false);

  // Custom UI Visibility Controls
  const [showCustomDateMenu, setShowCustomDateMenu] = useState(false);
  const [showCustomTimeMenu, setShowCustomTimeMenu] = useState(false);

  const inputRef = useRef(null);
  const dateDropdownRef = useRef(null);
  const timeDropdownRef = useRef(null);
  const isEditMode = editingTask !== null;

  // Chrono Natural Language Parser
  const chronoResults = rawInput ? chrono.parse(rawInput) : [];
  const dateMatch = chronoResults[0] || null;
  const parsedDate = dateMatch ? dateMatch.start.date() : null;
  const cleanTitle = dateMatch ? rawInput.replace(dateMatch.text, '').replace(/\s+/g, ' ').trim() : rawInput.trim();

  // Close menus if user clicks outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dateDropdownRef.current && !dateDropdownRef.current.contains(event.target)) {
        setShowCustomDateMenu(false);
      }
      if (timeDropdownRef.current && !timeDropdownRef.current.contains(event.target)) {
        setShowCustomTimeMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function computeDueDate() {
    const base = parsedDate || (initialDate ? new Date(initialDate) : null);
    let year, month, day;

    if (dateTouched && manualDate) {
      const [y, m, d] = manualDate.split('-').map(Number);
      year = y; month = m - 1; day = d;
    } else if (base) {
      year = base.getFullYear(); month = base.getMonth(); day = base.getDate();
    } else {
      return null;
    }

    let hours = 0, minutes = 0;
    if (timeTouched && manualTime) {
      const [h, mi] = manualTime.split(':').map(Number);
      hours = h; minutes = mi;
    } else if (base) {
      hours = base.getHours(); minutes = base.getMinutes();
    }
    return new Date(year, month, day, hours, minutes);
  }

  const computedDate = computeDueDate();

  useEffect(() => {
    if (editingTask) {
      setRawInput(editingTask.title);
      setPriority(editingTask.priority || 'medium');
      if (editingTask.dueDate) {
        const d = new Date(editingTask.dueDate);
        setManualDate(d.toISOString().slice(0, 10));
        setManualTime(d.toTimeString().slice(0, 5));
        setDateTouched(true);
        setTimeTouched(true);
      } else {
        setManualDate(''); setManualTime(''); setDateTouched(false); setTimeTouched(false);
      }
    } else {
      setRawInput('');
      setPriority('medium');
      setManualDate(initialDate ? initialDate.toISOString().slice(0, 10) : '');
      setManualTime('');
      setDateTouched(false); setTimeTouched(false);
    }
    inputRef.current?.focus();
  }, [editingTask, initialDate]);

  function formatDisplayDate() {
    if (manualDate) {
      return new Date(manualDate + 'T00:00:00').toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
    }
    if (parsedDate) {
      return parsedDate.toLocaleDateString(undefined, { month: "short", day: "numeric" }) + " (Detected)";
    }
    return "Set Date";
  }

  function formatDisplayTime() {
    if (manualTime) {
      const [h, m] = manualTime.split(':');
      const ampm = h >= 12 ? 'PM' : 'AM';
      return `${h % 12 || 12}:${m} ${ampm}`;
    }
    if (parsedDate && dateMatch?.start.knownValues.hour !== undefined) {
      return parsedDate.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }) + " (Detected)";
    }
    return "Set Time";
  }

  function handleQuickDate(daysOffset) {
    const d = new Date();
    d.setDate(d.getDate() + daysOffset);
    setManualDate(d.toISOString().slice(0, 10));
    setDateTouched(true);
    setShowCustomDateMenu(false);
  }

  function handleQuickTime(timeString) {
    setManualTime(timeString);
    setTimeTouched(true);
    setShowCustomTimeMenu(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (cleanTitle === '' && !isEditMode) return;
    const dueDateISO = computedDate ? computedDate.toISOString() : null;
    const title = isEditMode ? (cleanTitle || editingTask.title) : cleanTitle;

    if (isEditMode) {
      editTask(editingTask.id, { title, dueDate: dueDateISO, priority });
      onDoneEditing();
    } else {
      addTask(title, { dueDate: dueDateISO, priority });
    }
    setRawInput(''); setPriority('medium'); setManualDate(''); setManualTime('');
    setDateTouched(false); setTimeTouched(false);
  }

  return (
    <form className="task-input" onSubmit={handleSubmit}>
      <div className="task-input-main">
        <label className="task-title">Task Title</label>
        <input 
          ref={inputRef} 
          className="task-input-field" 
          type="text" 
          value={rawInput} 
          onChange={(e) => setRawInput(e.target.value)} 
          placeholder="Task title (e.g. Buy milk tomorrow at 5pm)" 
        />
      </div>

      <div className="custom-pickers-row">
        {showDatePicker && (
          <div className="picker-container" ref={dateDropdownRef}>
            <label className="task-date">Due Date</label>
            <button 
              type="button" 
              className={`custom-picker-trigger ${manualDate ? 'has-value' : ''}`}
              onClick={() => setShowCustomDateMenu(!showCustomDateMenu)}
            >
              {formatDisplayDate()}
            </button>
            
            {showCustomDateMenu && (
              <div className="custom-picker-dropdown">
                <div className="picker-divider">Choose Specific Date</div>
                <input 
                  type="date" 
                  value={manualDate} 
                  className="manual-date-field"
                  onChange={(e) => { setManualDate(e.target.value); setDateTouched(true); }} 
                />
                
                
                <div className="picker-divider">Quick Shortcuts</div>
                <button type="button" onClick={() => handleQuickDate(0)}>Today</button>
                <button type="button" onClick={() => handleQuickDate(1)}>Tomorrow</button>
                <button type="button" onClick={() => handleQuickDate(7)}>Next Week</button>
              </div>
            )}

          </div>
        )}

        <div className="picker-container" ref={timeDropdownRef}>
          <label className="task-time">Due Time</label>
          <button 
            type="button" 
            className={`custom-picker-trigger ${manualTime ? 'has-value' : ''}`}
            onClick={() => setShowCustomTimeMenu(!showCustomTimeMenu)}
          >
            {formatDisplayTime()}
          </button>

          {showCustomTimeMenu && (
            <div className="custom-picker-dropdown">
              <button type="button" onClick={() => handleQuickTime("09:00")}>Morning (9:00 AM)</button>
              <button type="button" onClick={() => handleQuickTime("13:00")}>Afternoon (1:00 PM)</button>
              <button type="button" onClick={() => handleQuickTime("18:00")}>Evening (6:00 PM)</button>
              <div className="picker-divider">or choose specific</div>
              <input 
                type="time" 
                value={manualTime} 
                onChange={(e) => { setManualTime(e.target.value); setTimeTouched(true); }} 
              />
            </div>
          )}
        </div>
      </div>

      <label className="task-priority">Priority</label>
      <PriorityDropdown value={priority} onChange={setPriority} />

      <div className="task-input-actions">
        <button type="button" className="cancel-btn" onClick={onDoneEditing}>Cancel</button>
        <button type="submit" className="task-submit-btn">{isEditMode ? "Save" : "Add Task"}</button>
      </div>
    </form>
  );
}

export default TaskInput;
