import { useState } from "react";
import { Link } from "react-router-dom";
import { useProjects, useCreateProject, useUpdateProject, useDeleteProject } from "../../hooks/useProjects";
import { useAuth } from "../../context/AuthContext";
import StatusBadge from "../../components/common/StatusBadge";
import { Plus, Pencil, Trash2, FolderKanban } from "lucide-react";

const EMPTY_FORM = { name: "", description: "", status: "active" };

export default function Projects() {
  const { isAdmin } = useAuth();
  const { data: projects, isLoading } = useProjects();
  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();

  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  const openCreate = () => { setForm(EMPTY_FORM); setEditingProject(null); setShowForm(true); setError(""); };
  const openEdit = (p) => {
    setForm({ name: p.name, description: p.description || "", status: p.status });
    setEditingProject(p);
    setShowForm(true);
    setError("");
  };
  const closeForm = () => { setShowForm(false); setEditingProject(null); setForm(EMPTY_FORM); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) { setError("Project name is required"); return; }
    try {
      if (editingProject) {
        await updateProject.mutateAsync({ id: editingProject.id, ...form });
      } else {
        await createProject.mutateAsync(form);
      }
      closeForm();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save project");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project and all its tasks?")) return;
    await deleteProject.mutateAsync(id);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
          <p className="text-slate-500 mt-1">{projects?.length ?? 0} projects total</p>
        </div>
        {isAdmin && (
          <button
            onClick={openCreate}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700"
          >
            <Plus size={16} /> New Project
          </button>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-5">
              {editingProject ? "Edit Project" : "New Project"}
            </h2>
            {error && (
              <div className="bg-red-50 text-red-700 rounded-lg px-4 py-3 text-sm mb-4">{error}</div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Project name"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="Optional description"
                  rows={3}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-700"
                >
                  {editingProject ? "Save changes" : "Create project"}
                </button>
                <button
                  type="button"
                  onClick={closeForm}
                  className="flex-1 border border-slate-200 text-slate-700 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {projects && projects.length === 0 ? (
        <div className="text-center py-20">
          <FolderKanban size={48} className="text-slate-200 mx-auto mb-4" />
          <p className="text-slate-500">No projects yet.</p>
          {isAdmin && (
            <button onClick={openCreate} className="mt-4 text-indigo-600 text-sm font-medium hover:underline">
              Create your first project
            </button>
          )}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects?.map((project) => {
            const pct = project.taskCount > 0
              ? Math.round((project.completedTaskCount / project.taskCount) * 100)
              : 0;
            return (
              <div key={project.id} className="bg-white rounded-xl border border-slate-100 p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link
                      to={`/projects/${project.id}`}
                      className="text-base font-semibold text-slate-900 hover:text-indigo-600 truncate block"
                    >
                      {project.name}
                    </Link>
                    {project.description && (
                      <p className="text-sm text-slate-500 mt-1 line-clamp-2">{project.description}</p>
                    )}
                  </div>
                  {isAdmin && (
                    <div className="flex gap-1 flex-shrink-0">
                      <button onClick={() => openEdit(project)} className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-md hover:bg-indigo-50">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => handleDelete(project.id)} className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                    <span>{project.completedTaskCount}/{project.taskCount} tasks</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-500 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <StatusBadge status={project.status} />
                  <Link
                    to={`/projects/${project.id}`}
                    className="text-xs text-indigo-600 font-medium hover:underline"
                  >
                    View tasks
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
