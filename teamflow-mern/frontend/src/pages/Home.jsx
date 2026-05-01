import { Link } from "react-router-dom";
import { CheckSquare, FolderKanban, Users, BarChart2, ArrowRight } from "lucide-react";

const features = [
  {
    icon: FolderKanban,
    title: "Project Management",
    description: "Create and manage projects, track progress, and keep your team aligned.",
  },
  {
    icon: CheckSquare,
    title: "Task Tracking",
    description: "Assign tasks, set priorities and due dates, and monitor completion rates.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Role-based access for admins and members with clear accountability.",
  },
  {
    icon: BarChart2,
    title: "Dashboard Analytics",
    description: "Real-time stats on task completion, overdue items, and project health.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen text-white 
    bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#1e293b]">

      {/* 🔥 Navbar */}
      <header className="border-b border-white/10 backdrop-blur-md bg-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-sm">TF</span>
            </div>
            <span className="font-bold text-indigo-400 text-xl">Taskify</span>
          </div>

          <nav className="flex items-center gap-4">
            <Link to="/about" className="text-gray-300 hover:text-white text-sm font-medium">
              About
            </Link>
            <Link to="/login" className="text-gray-300 hover:text-white text-sm font-medium">
              Log in
            </Link>
            <Link
              to="/signup"
              className="bg-gradient-to-r from-indigo-500 to-green-500 
              text-white px-4 py-2 rounded-lg text-sm font-medium 
              hover:scale-105 transition"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      {/* 🔥 Hero Section */}
      <main>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-24 text-center">
          
          <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
            The workspace for <br />
            <span className="text-indigo-400">high-performing teams</span>
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            Taskify brings your team's work, projects, and collaboration into one focused command center.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 
              bg-gradient-to-r from-indigo-500 to-green-500 
              px-8 py-3.5 rounded-xl font-semibold 
              hover:scale-105 transition shadow-lg"
            >
              Start for free <ArrowRight size={18} />
            </Link>

            <Link
              to="/login"
              className="inline-flex items-center gap-2 
              border border-white/10 px-8 py-3.5 rounded-xl 
              hover:bg-white/10 transition"
            >
              Sign in
            </Link>

          </div>
        </section>

        {/* 🔥 Features */}
        <section className="py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">

            <h2 className="text-3xl font-bold text-center mb-4">
              Everything your team needs
            </h2>

            <p className="text-gray-400 text-center mb-16 max-w-xl mx-auto">
              Built for teams that care about focus and delivering results.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map(({ icon: Icon, title, description }) => (
                
                <div
                  key={title}
                  className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 
                  border border-white/10 hover:scale-105 hover:shadow-xl 
                  transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-indigo-500/20 rounded-xl 
                  flex items-center justify-center mb-4">
                    <Icon size={24} className="text-indigo-400" />
                  </div>

                  <h3 className="font-semibold text-white mb-2">{title}</h3>
                  <p className="text-gray-400 text-sm">{description}</p>
                </div>

              ))}
            </div>
          </div>
        </section>

        {/* 🔥 CTA */}
        <section className="py-24 text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">

            <h2 className="text-4xl font-bold mb-6">
              Ready to get started?
            </h2>

            <p className="text-gray-400 text-lg mb-10">
              Create your account and invite your team in minutes.
            </p>

            <Link
              to="/signup"
              className="inline-flex items-center gap-2 
              bg-gradient-to-r from-indigo-500 to-green-500 
              px-10 py-4 rounded-xl text-lg font-semibold 
              hover:scale-105 transition shadow-lg"
            >
              Create free account <ArrowRight size={20} />
            </Link>

          </div>
        </section>
      </main>

      {/* 🔥 Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          
          <p className="text-gray-500 text-sm">2024 Taskify. All rights reserved.</p>

          <nav className="flex gap-6">
            <Link to="/about" className="text-gray-500 hover:text-white text-sm">
              About
            </Link>
            <Link to="/login" className="text-gray-500 hover:text-white text-sm">
              Login
            </Link>
          </nav>

        </div>
      </footer>
    </div>
  );
}