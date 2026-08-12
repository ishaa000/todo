export function getPriorityColor(priority) {
  switch (priority) {
    case "high":
      return "var(--color-priority-high)";
    case "medium":
      return "var(--color-priority-medium)";
    case "low":
      return "var(--color-priority-low)";
    default:
      return "var(--color-primary)";
  }
}