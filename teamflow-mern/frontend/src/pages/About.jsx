import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">TF</span>
            </div>
            <span className="font-bold text-slate-900 text-xl">TeamFlow</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-slate-600 hover:text-slate-900 text-sm font-medium">Log in</Link>
            <Link
              to="/signup"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
        <h1 className="text-4xl font-bold text-slate-900 mb-6">About TeamFlow</h1>
        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
          TeamFlow is a full-stack team task management application built with the MERN stack —
          MongoDB, Express, React, and Node.js.
        </p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-3">What it does</h2>
            <p className="text-slate-600 leading-relaxed">
              TeamFlow helps teams organize their work through projects and tasks. Admins can create
              projects, assign tasks to team members, and track overall progress. Members can view
              their assigned tasks and update statuses as they work.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-3">Tech Stack</h2>
            <ul className="space-y-2 text-slate-600">
              <li><span className="font-medium text-slate-900">MongoDB</span> — Document database for flexible data storage</li>
              <li><span className="font-medium text-slate-900">Express.js</span> — Fast, minimal Node.js web framework</li>
              <li><span className="font-medium text-slate-900">React</span> — UI library with hooks and React Router</li>
              <li><span className="font-medium text-slate-900">Node.js</span> — Server-side JavaScript runtime</li>
              <li><span className="font-medium text-slate-900">Tailwind CSS</span> — Utility-first CSS framework</li>
              <li><span className="font-medium text-slate-900">JWT</span> — Secure token-based authentication</li>
              <li><span className="font-medium text-slate-900">TanStack Query</span> — Server state management and caching</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-3">Roles</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-indigo-50 rounded-xl p-4">
                <h3 className="font-semibold text-indigo-900 mb-2">Admin</h3>
                <ul className="text-sm text-indigo-700 space-y-1">
                  <li>Create and manage projects</li>
                  <li>Create and assign tasks</li>
                  <li>View and manage all team members</li>
                  <li>Delete tasks and projects</li>
                </ul>
              </div>
              <div className="bg-slate-50 rounded-xl p-4">
                <h3 className="font-semibold text-slate-900 mb-2">Member</h3>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>View all projects and tasks</li>
                  <li>Update status on assigned tasks</li>
                  <li>View the dashboard</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
