

// Strips the time portion, returns just the calendar-day part of a datetime string
function toDateOnly(dateTimeStr) {
  return dateTimeStr ? dateTimeStr.split("T")[0] : null;
}

function getTodayDateOnly() {
  return new Date().toISOString().split("T")[0];
}

export function isDueToday(task) {
  if (!task.dueDate) return false;
  return toDateOnly(task.dueDate) === getTodayDateOnly();
}

export function isUpcoming(task) {
  if (!task.dueDate) return false;
  return toDateOnly(task.dueDate) > getTodayDateOnly();
}

export function isOverdue(task) {
  if (!task.dueDate || task.completed) return false;
  return toDateOnly(task.dueDate) < getTodayDateOnly();
}

export function isSameDay(dateA, dateB) {
    return(
        dateA.getFullYear() === dateB.getFullYear() &&
        dateA.getMonth() === dateB.getMonth() &&
        dateA.getDate() === dateB.getDate()
    );
}