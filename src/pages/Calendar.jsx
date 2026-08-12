import React from "react";
import {useTaskContext} from "../context/TaskContext";
import {getMonthGrid} from "../utils/calendarHelpers";
import {isSameDay, isUpcoming} from "../utils/dateHelpers";
import {getPriorityColor} from "../utils/priorityHelpers";
import TaskInput from "../components/tasks/TaskInput";
import TaskItem from "../components/tasks/TaskItem";

import "./Calendar.css";



function Calendar() {

    // ── Data from context (single source of truth for tasks) ──
    const {tasks, addTask, editTask, toggleTask, deleteTask} = useTaskContext();

    // ── State: which month is showing, and which day (if any) is selected ──
    const today = new Date();
    const [year, setYear] = React.useState(today.getFullYear());
    const [month, setMonth] = React.useState(today.getMonth());
    const [selectedDate, setSelectedDate] = React.useState(null); // null = overlay closed
    const [activeFilter, setActiveFilter] = React.useState(null); // "all" | "completed" | "pending"
    const [editingTask, setEditingTask] = React.useState(null); // task being edited in the overlay

    // ── Derived: 42 calendar cells for the current year/month ──
    const grid = getMonthGrid(year, month);

    // ── Navigation handlers (shared by main header AND mini-calendar) ──
    function goToMonth(delta) {
        // delta: -1 = previous month, +1 = next month
        // Building a Date and reading it back lets JS handle year rollover for us
        const newDate = new Date(year, month + delta, 1);
        setYear(newDate.getFullYear());
        setMonth(newDate.getMonth());
    }

    function goToToday() {
        const now = new Date();
        setYear(now.getFullYear());
        setMonth(now.getMonth());
    }

    // ── Helper: all tasks due on a given date (calendar-day comparison) ──
    function getTasksForDate(date) {
        return tasks.filter(task => {
            if (!task.dueDate || !isSameDay(new Date(task.dueDate), date)) return false;
            if (activeFilter && task.priority !== activeFilter) return false;
            return true;
        });
    }

    function getAllTasksForDate(date) {
        return tasks.filter(task => {
            if (!task.dueDate || !isSameDay(new Date(task.dueDate), date)) return false;
            return true;
        });
    }

    // ── Click handler: opens the add/view overlay for a specific day ──
    // Used by both the main grid cells AND the mini-calendar cells
    function handleCellClick(date) {
        setSelectedDate(date);
        setEditingTask(null); // reset editing state when opening a new day
    }

    // ── Click handler: toggles the active priority filter for the sidebar list ──
    function handleFilterClick(priority) {
        setActiveFilter(prev => (prev === priority ? null : priority));
    }



    // ── Derived: "July 2026" style heading, shared by main + mini calendar ──
    const heading = new Date(year, month, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });

    // ── Derived: next 5 upcoming tasks, soonest first, for the sidebar list ──
    const upcomingTasks = tasks
        .filter(task => isUpcoming(task))
        .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
        .slice(0, 5);


    return (
        <div className="calendar-page">

            {/* ══════════════ MAIN CALENDAR (left column) ══════════════ */}
            <div className="calendar-main">

                {/* -- Prev / heading / Next / Today controls -- */}
                <div className="calendar-header">
                    <button onClick={() => goToMonth(-1)}>&lt;</button>
                    <h2>{heading}</h2>
                    <button onClick={goToToday}>Today</button>
                    <button onClick={() => goToMonth(1)}>&gt;</button>
                    
                </div>

                {/* -- Sun/Mon/Tue... labels above the grid -- */}
                <div className="calendar-grid-wrapper">
                    <div className="calendar-weekday-row">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                        <span key={d}>{d}</span>
                    ))}
                    </div>

                    {/* -- The 42-cell month grid itself -- */}
                
                    <div className="calendar-grid">
                        {grid.map((cell, index) => {
                            const dayTasks = getTasksForDate(cell.date);
                            const isToday = isSameDay(cell.date, today);

                            return (
                                <div
                                    key={cell.date.getTime()}
                                    className={`calendar-cell ${!cell.isCurrentMonth ? "calendar-cell--muted" : ""} ${isToday ? "calendar-cell--today" : ""}`}
                                    onClick={() => handleCellClick(cell.date)}
                                    >
                                    <span className="calendar-cell-number">{cell.date.getDate()}</span>

                                    {/* Task chips for this day — capped at 2, rest collapse into "+N more" */}
                                    <div className="calendar-cell-tasks">
                                        {dayTasks.slice(0, 2).map((task) => (
                                        <div
                                            key={task.id}
                                            className="calendar-task-chip"
                                            style={{ "--priority-color": getPriorityColor(task.priority) }}
                                        >
                                            {task.title}
                                        </div>
                                        ))}
                                        {dayTasks.length > 2 && (
                                        <div className="calendar-task-more">+{dayTasks.length - 2} more</div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* ══════════════ SIDEBAR (right column) ══════════════ */}
            <div className="calendar-sidebar">

                {/* -- Mini month-picker: same year/month state as main grid, just a compact view -- */}
                {/* <div className="mini-calendar">
                    <div className="mini-calendar-header">
                        <button onClick={() => goToMonth(-1)}>‹</button>
                        <span>{heading}</span>
                        <button onClick={() => goToMonth(1)}>›</button>
                    </div>
                    <div className="mini-calendar-grid">
                        {grid.map((cell) => (
                            <button
                                key={cell.date.getTime()}
                                className={`mini-calendar-cell ${!cell.isCurrentMonth ? "mini-calendar-cell--muted" : ""} ${isSameDay(cell.date, today) ? "mini-calendar-cell--today" : ""}`}
                                onClick={() => handleCellClick(cell.date)}
                            >
                                {cell.date.getDate()}
                            </button>
                        ))}
                    </div>
                </div> */}
                

                {/* -- Priority filter buttons for the sidebar list -- */}
                <div className="priority-legend">
                    <h3>Priority</h3>
                    {["high", "medium", "low"].map((level) => (
                        <button
                            key={level}
                            className={`priority-legend-item ${activeFilter === level ? "priority-legend-item--active" : ""}`}
                            onClick={() => handleFilterClick(level)}
                        >
                            <span
                                className="priority-legend-dot"
                                style={{ "--priority-color": getPriorityColor(level) }}
                            />
                            {level.charAt(0).toUpperCase() + level.slice(1)}
                        </button>
                    ))}
                </div>

                {/* -- Upcoming tasks list (read-only, next 5 by due date) -- */}
                <div className="upcoming-panel">
                    <h3>Upcoming</h3>
                    {upcomingTasks.length === 0 && <p className="upcoming-empty">Nothing coming up</p>}
                    <ul className="upcoming-list">
                        {upcomingTasks.map((task) => (
                            <li key={task.id} className="upcoming-item">
                                <span
                                    className="upcoming-priority-dot"
                                    style={{ "--priority-color": getPriorityColor(task.priority) }}
                                />
                                <span className="upcoming-title">{task.title}</span>
                                <span className="upcoming-date">
                                    {new Date(task.dueDate).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* ══════════════ ADD/VIEW OVERLAY (shown when a day is clicked) ══════════════ */}
            {/* Triggered by clicking either a main grid cell OR a mini-calendar cell */}
            {selectedDate && (
                <div className="calendar-input-overlay" onClick={() => setSelectedDate(null)}>
                    <div className="calendar-input-panel" onClick={(e) => e.stopPropagation()}>

                    <h3 className="overlay-date-heading">
                        {selectedDate.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
                    </h3>

                    {/* Existing tasks for this day — add/view/edit/delete*/}
                    {getTasksForDate(selectedDate).length > 0 && (
                        <div className="overlay-task-table-scroll">
                            <table className="task-table overlay-task-table">
                                {/* <thead>
                                    <tr>
                                    <th>Task</th>
                                    <th>Priority</th>
                                    <th>Due Date</th>
                                    <th>Actions</th>
                                    </tr>
                                </thead> */}
                                <tbody>
                                    {getTasksForDate(selectedDate).map((task) => (
                                        <TaskItem
                                            key={task.id}
                                            task={task}
                                            toggleTask={toggleTask}
                                            deleteTask={deleteTask}
                                            onEditRequest={setEditingTask}
                                        />
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                    <TaskInput
                        addTask={addTask}
                        editTask={editTask}
                        editingTask={editingTask}
                        initialDate={selectedDate}
                        onDoneEditing={() => {
                            setSelectedDate(null);
                            setEditingTask(null);
                        }}
                    />
                    </div>
                </div>
            )}
        </div>
    );
}
export default Calendar;