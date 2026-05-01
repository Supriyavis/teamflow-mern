import { useAuth } from "../../context/AuthContext";
import { useDashboardStats, useProjectStats } from "../../hooks/useStats";
import StatusBadge from "../../components/common/StatusBadge";
import PriorityBadge from "../../components/common/PriorityBadge";
import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { CheckCircle2, Clock, AlertCircle, FolderOpen, Users, ListChecks } from "lucide-react";

// 🔥 UPDATED CARD (Glass + Hover)
const StatCard = ({ label, value, icon: Icon, color }) => (
  <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-5 flex items-center gap-4 
  hover:scale-105 hover:shadow-xl transition-all duration-300">
    
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color} shadow-md`}>
      <Icon size={22} />
    </div>

    <div>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-sm text-gray-400">{label}</p>
    </div>
  </div>
);

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: projectStats, isLoading: projLoading } = useProjectStats();

  if (statsLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  const statCards = [
    { label: "Total Tasks", value: stats?.totalTasks ?? 0, icon: ListChecks, color: "bg-indigo-500/20 text-indigo-400" },
    { label: "Completed", value: stats?.completedTasks ?? 0, icon: CheckCircle2, color: "bg-green-500/20 text-green-400" },
    { label: "Pending", value: stats?.pendingTasks ?? 0, icon: Clock, color: "bg-yellow-500/20 text-yellow-400" },
    { label: "Overdue", value: stats?.overdueTasks ?? 0, icon: AlertCircle, color: "bg-red-500/20 text-red-400" },
    { label: "Projects", value: stats?.totalProjects ?? 0, icon: FolderOpen, color: "bg-purple-500/20 text-purple-400" },
    { label: "Team Members", value: stats?.totalMembers ?? 0, icon: Users, color: "bg-cyan-500/20 text-cyan-400" },
  ];

  return (
    <div className="space-y-8 p-6 min-h-screen 
    bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#1e293b] text-white">

      {/* 🔥 Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Welcome back, <span className="text-indigo-400">{user?.name?.split(" ")[0]}</span>
        </h1>
        <p className="text-gray-400 mt-1">
          {isAdmin ? "Here's an overview of your team's work." : "Here's your task overview."}
        </p>
      </div>

      {/* 🔥 Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </div>

      {/* 🔥 My Stats */}
      {!isAdmin && (
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-5 hover:shadow-lg transition">
            <p className="text-sm text-gray-400 mb-1">My Tasks</p>
            <p className="text-3xl font-bold text-white">{stats?.myTasks ?? 0}</p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-5 hover:shadow-lg transition">
            <p className="text-sm text-gray-400 mb-1">My Completed</p>
            <p className="text-3xl font-bold text-green-400">{stats?.myCompletedTasks ?? 0}</p>
          </div>
        </div>
      )}

      {/* 🔥 Chart */}
      {!projLoading && projectStats && projectStats.length > 0 && (
        <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Tasks by Project</h2>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={projectStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="projectName" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: "#020617", border: "1px solid #334155" }} />
              
              <Bar dataKey="completedTasks" fill="#22c55e" radius={[6, 6, 0, 0]} />
              <Bar dataKey="inProgressTasks" fill="#6366f1" radius={[6, 6, 0, 0]} />
              <Bar dataKey="overdueTasks" fill="#ef4444" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* 🔥 Recent Activity */}
      {stats?.recentActivity && stats.recentActivity.length > 0 && (
        <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
            <Link to="/tasks" className="text-indigo-400 hover:underline">View all</Link>
          </div>

          <div className="divide-y divide-gray-700">
            {stats.recentActivity.map((task) => (
              <div key={task.id} className="py-3 flex items-center justify-between hover:bg-white/5 rounded-lg px-2 transition">
                
                <div className="min-w-0">
                  <Link
                    to={`/tasks/${task.id}`}
                    className="text-sm font-medium text-white hover:text-indigo-400 truncate block"
                  >
                    {task.title}
                  </Link>
                  <p className="text-xs text-gray-400 mt-0.5">{task.project?.name}</p>
                </div>

                <div className="flex items-center gap-2">
                  <PriorityBadge priority={task.priority} />
                  <StatusBadge status={task.status} />
                </div>

              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}