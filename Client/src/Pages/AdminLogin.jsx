// AdminLogin.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Eye, EyeOff, ShieldCheck, User, Lock } from "lucide-react";

const AdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!form.username || !form.password) {
      setError("Please enter both username and password");
      return;
    }

    setLoading(true);
    try {
      // <-- IMPORTANT: backend expects { id, password }
      const response = await axios.post("http://localhost:3000/admin/login", {
        id: form.username,
        password: form.password,
      });

      // backend returns { token } on success
      if (response.data && response.data.token) {
        localStorage.setItem("adminToken", response.data.token);
        setSuccess(true);
        // redirect to dashboard
        setTimeout(() => {
          window.location.href = "/admin/dashboard";
        }, 800);
      } else {
        // if your backend uses success/message fields, adapt this
        setError(response.data.message || "Login failed. Try again.");
      }
    } catch (err) {
      // prefer backend message if present
      const msg =
        err.response?.data?.Message || // note your backend used "Message"
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Server error. Try again later.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 via-white to-indigo-50">
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white/80 backdrop-blur-md border border-gray-200 shadow-2xl rounded-2xl p-8 w-full max-w-sm text-gray-800"
      >
        {/* Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="bg-indigo-600 p-3 rounded-full shadow-lg">
            <ShieldCheck size={36} className="text-white" />
          </div>
          <h2 className="text-2xl font-semibold mt-3 tracking-wide text-gray-800">
            Admin Login
          </h2>
          <p className="text-sm text-gray-500">Access your dashboard securely</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username */}
          <div className="relative">
            <User className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              name="username"
              placeholder="Admin Username"
              value={form.username}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-300 text-gray-700 rounded-lg pl-10 pr-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full bg-gray-50 border border-gray-300 text-gray-700 rounded-lg pl-10 pr-10 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2.5 text-gray-400 hover:text-indigo-500"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Error/Success */}
          {error && <p className="text-red-500 text-center text-sm">{error}</p>}
          {success && (
            <p className="text-green-500 text-center text-sm">
              ✅ Login successful! Redirecting...
            </p>
          )}

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow-lg transition-all disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </motion.button>
        </form>

        {/* Footer */}
        <div className="mt-6 text-center text-xs text-gray-400">
          © 2025 Admin Dashboard | Powered by Sky 🚀
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
