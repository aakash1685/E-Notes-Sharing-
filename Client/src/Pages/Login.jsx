import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  async function onSubmitFunction(data) {
    try {
      const res = await axios.post("http://localhost:3000/student/auth/login", data);

      console.log("Token:", res.data.token);

      // ⭐ Save token
      localStorage.setItem("token", res.data.token);

      // ⭐ Save student name and branch
      localStorage.setItem("studentName", res.data.student.name);
      localStorage.setItem("studentBranch", res.data.student.branch);

      // ⭐ Update navbar instantly
      window.dispatchEvent(new Event("storage"));

      navigate("/home");
    } catch (err) {
      console.error(err.response?.data);
      alert(err.response?.data?.message || "Login failed!");
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-zinc-100">
      <div className="bg-white shadow-md rounded-xl p-8 w-[90%] max-w-md">
        <h1 className="text-3xl font-semibold text-center mb-6">Login</h1>

        <form onSubmit={handleSubmit(onSubmitFunction)}>
          {/* Email */}
          <div className="mb-4">
            <label className="text-lg font-medium">E-mail:</label>
            <input
              type="email"
              className="p-2 w-full rounded-md border border-gray-400 mt-1"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="text-lg font-medium">Password:</label>
            <input
              type="password"
              className="p-2 w-full rounded-md border border-gray-400 mt-1"
              {...register("password", { required: "Password is required" })}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition text-lg font-medium"
          >
            Login
          </button>

          <div className="mt-4 text-center">
            <p className="text-md">
              New User?{" "}
              <Link to="/register">
                <span className="text-blue-600 hover:underline">Register</span>
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
