import { useParams, Link } from "react-router-dom";
import { useProject } from "../../hooks/useProjects";
import { useTasks } from "../../hooks/useTasks";
import { useAuth } from "../../context/AuthContext";
import StatusBadge from "../../components/common/StatusBadge";
import PriorityBadge from "../../components/common/PriorityBadge";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";

export default function ProjectDetail() {
  const { id } = useParams();
  const { isAdmin } = useAuth();
  const { data: project, isLoading: projLoading } = useProject(id);
  const { data: tasks, isLoading: tasksLoading } = useTasks({ projectId: id });
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");

  if (projLoading || tasksLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!project) return <p className="text-slate-500">Project not found.</p>;

  const filtered = (tasks || []).filter((t) => {
    if (statusFilter && t.status !== statusFilter) return false;
    if (priorityFilter && t.priority !== priorityFilter) return false;
    return true;
  });

  const pct = project.taskCount > 0
    ? Math.round((project.completedTaskCount / project.taskCount) * 100)
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link to="/projects" className="p-2 hover:bg-slate-100 rounded-lg">
          <ArrowLeft size={18} className="text-slate-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{project.name}</h1>
          {project.description && (
            <p className="text-slate-500 mt-0.5 text-sm">{project.description}</p>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 p-5 flex flex-wrap gap-6">
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Status</p>
          <StatusBadge status={project.status} />
        </div>
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Total Tasks</p>
          <p className="font-semibold text-slate-900">{project.taskCount}</p>
        </div>
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Completed</p>
          <p className="font-semibold text-slate-900">{project.completedTaskCount}</p>
        </div>
        <div className="flex-1 min-w-40">
          <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Progress</p>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 bg-slate-100 rounded-full">
              <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${pct}%` }} />
            </div>
            <span className="text-sm font-medium text-slate-700">{pct}%</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All statuses</option>
          <option value="todo">To Do</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
          <option value="overdue">Overdue</option>
        </select>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        {isAdmin && (
          <Link
            to={`/tasks?projectId=${id}`}
            className="ml-auto flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700"
          >
            Manage Tasks
          </Link>
        )}
      </div>

      <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-400">No tasks match the current filters.</div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-400 uppercase tracking-wide">
                <th className="text-left px-5 py-3">Task</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Priority</th>
                <th className="text-left px-4 py-3">Assignee</th>
                <th className="text-left px-4 py-3">Due</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((task) => (
                <tr key={task.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3">
                    <Link to={`/tasks/${task.id}`} className="text-sm font-medium text-slate-900 hover:text-indigo-600">
                      {task.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={task.status} /></td>
                  <td className="px-4 py-3"><PriorityBadge priority={task.priority} /></td>
                  <td className="px-4 py-3 text-sm text-slate-500">{task.assignee?.name || "—"}</td>
                  <td className="px-4 py-3 text-sm text-slate-500">
                    {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
