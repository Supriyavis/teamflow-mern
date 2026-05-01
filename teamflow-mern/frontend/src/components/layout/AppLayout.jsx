import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/tasks", label: "Tasks", icon: CheckSquare },
  { to: "/team", label: "Team", icon: Users, adminOnly: true },
];

export default function AppLayout() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const visibleNav = navItems.filter((item) => !item.adminOnly || isAdmin);

  const Sidebar = () => (
    <div className="flex flex-col h-full 
    bg-gradient-to-b from-[#020617] via-[#0f172a] to-[#1e293b] 
    text-white border-r border-white/10 backdrop-blur-xl">

      {/* 🔥 Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-sm">TF</span>
          </div>
          <span className="font-bold text-lg text-indigo-400">TeamFlow</span>
        </div>
      </div>

      {/* 🔥 Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {visibleNav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "bg-indigo-500/20 text-indigo-400 shadow-lg"
                  : "text-gray-300 hover:bg-white/10 hover:text-white hover:translate-x-1"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* 🔥 User + Logout */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-9 h-9 bg-indigo-500/20 rounded-full flex items-center justify-center">
            <span className="text-indigo-400 font-semibold text-sm">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
            <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium 
          text-gray-300 hover:bg-red-500/20 hover:text-red-400 transition-all duration-300"
        >
          <LogOut size={18} />
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen 
    bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#1e293b] 
    overflow-hidden text-white">

      {/* 🔥 Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-shrink-0 flex-col">
        <Sidebar />
      </aside>

      {/* 🔥 Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-64 h-full flex flex-col shadow-xl">
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 p-1 text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
            <Sidebar />
          </aside>
        </div>
      )}

      {/* 🔥 Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* 🔥 Mobile Header */}
        <header className="md:hidden flex items-center gap-3 px-4 py-3 
        bg-[#020617] border-b border-white/10">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-1.5 text-gray-300 hover:bg-white/10 rounded-md"
          >
            <Menu size={20} />
          </button>
          <span className="font-bold text-indigo-400">TeamFlow</span>
        </header>

        {/* 🔥 Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}