const STATUS_STYLES = {
  todo: "bg-slate-100 text-slate-700",
  in_progress: "bg-blue-100 text-blue-700",
  done: "bg-green-100 text-green-700",
  overdue: "bg-red-100 text-red-700",
  active: "bg-indigo-100 text-indigo-700",
  completed: "bg-green-100 text-green-700",
  archived: "bg-slate-100 text-slate-600",
};

const STATUS_LABELS = {
  todo: "To Do",
  in_progress: "In Progress",
  done: "Done",
  overdue: "Overdue",
  active: "Active",
  completed: "Completed",
  archived: "Archived",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLES[status] || "bg-slate-100 text-slate-700"}`}
    >
      {STATUS_LABELS[status] || status}
    </span>
  );
}
