import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Please fill in all fields");
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      login(data.token, data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 
    bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#1e293b]">

      <div className="w-full max-w-md">

        {/* 🔥 Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-9 h-9 bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-sm">TF</span>
            </div>
            <span className="font-bold text-indigo-400 text-xl">Taskify</span>
          </Link>

          <h1 className="text-2xl font-bold text-white">Welcome back</h1>
          <p className="text-gray-400 mt-1">Sign in to your account</p>
        </div>

        {/* 🔥 Card */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl 
        border border-white/10 p-8 shadow-xl">

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 
            text-red-400 rounded-lg px-4 py-3 text-sm mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className="w-full px-3.5 py-2.5 rounded-lg 
                bg-white/10 text-white placeholder-gray-400 
                border border-white/10 
                focus:outline-none focus:ring-2 focus:ring-indigo-500 
                text-sm"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Your password"
                className="w-full px-3.5 py-2.5 rounded-lg 
                bg-white/10 text-white placeholder-gray-400 
                border border-white/10 
                focus:outline-none focus:ring-2 focus:ring-indigo-500 
                text-sm"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold 
              bg-gradient-to-r from-indigo-500 to-green-500 text-white 
              hover:scale-105 hover:shadow-lg transition-all duration-300 
              disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          {/* Signup */}
          <p className="text-center text-sm text-gray-400 mt-6">
            Don't have an account?{" "}
            <Link to="/signup" className="text-indigo-400 font-medium hover:underline">
              Sign up
            </Link>
          </p>

          {/* Demo */}
          <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-lg">
            <p className="text-xs font-medium text-gray-300 mb-2">Demo accounts:</p>
            <p className="text-xs text-gray-400">Admin: admin@example.com / password123</p>
            <p className="text-xs text-gray-400">Member: member@example.com / password123</p>
          </div>
        </div>
      </div>
    </div>
  );
}