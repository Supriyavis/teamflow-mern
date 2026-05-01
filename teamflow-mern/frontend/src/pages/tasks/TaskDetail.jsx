import { useParams, Link, useNavigate } from "react-router-dom";
import { useTask, useUpdateTask, useDeleteTask } from "../../hooks/useTasks";
import { useAuth } from "../../context/AuthContext";
import StatusBadge from "../../components/common/StatusBadge";
import PriorityBadge from "../../components/common/PriorityBadge";
import { ArrowLeft, Trash2 } from "lucide-react";

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin, user } = useAuth();
  const { data: task, isLoading } = useTask(id);
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }
  if (!task) return <p className="text-slate-500">Task not found.</p>;

  const isAssignee = task.assigneeId && (task.assigneeId === user?.id || task.assigneeId?.toString() === user?.id?.toString());
  const canUpdateStatus = isAdmin || isAssignee;

  const handleStatusChange = async (status) => {
    await updateTask.mutateAsync({ id: task.id, status });
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this task?")) return;
    await deleteTask.mutateAsync(task.id);
    navigate("/tasks");
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link to="/tasks" className="p-2 hover:bg-slate-100 rounded-lg">
          <ArrowLeft size={18} className="text-slate-600" />
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 flex-1">{task.title}</h1>
        {isAdmin && (
          <button onClick={handleDelete} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
            <Trash2 size={18} />
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl border border-slate-100 p-6 space-y-5">
        {task.description && (
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Description</p>
            <p className="text-slate-700 text-sm leading-relaxed">{task.description}</p>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wide mb-1.5">Status</p>
            {canUpdateStatus ? (
              <select
                value={task.status}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
                <option value="overdue">Overdue</option>
              </select>
            ) : (
              <StatusBadge status={task.status} />
            )}
          </div>

          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wide mb-1.5">Priority</p>
            <PriorityBadge priority={task.priority} />
          </div>

          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wide mb-1.5">Project</p>
            {task.project ? (
              <Link to={`/projects/${task.project.id}`} className="text-sm text-indigo-600 hover:underline">
                {task.project.name}
              </Link>
            ) : (
              <span className="text-sm text-slate-500">—</span>
            )}
          </div>

          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wide mb-1.5">Assignee</p>
            <p className="text-sm text-slate-700">{task.assignee?.name || "Unassigned"}</p>
          </div>

          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wide mb-1.5">Due Date</p>
            <p className="text-sm text-slate-700">
              {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No due date"}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wide mb-1.5">Created</p>
            <p className="text-sm text-slate-700">{new Date(task.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
