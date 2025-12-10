import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const [previewImage, setPreviewImage] = useState(null);
  const [branchList, setBranchList] = useState([]);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  const password = watch("password");

  // ---------------- FETCH BRANCH LIST ----------------
  useEffect(() => {
    async function loadBranches() {
      try {
        const res = await axios.get("http://localhost:3000/admin/branch/list");

        // UNIVERSAL FIX → works with array OR {branches:array}
        const branches = Array.isArray(res.data)
          ? res.data
          : res.data.branches;

        setBranchList(branches || []);
      } catch (err) {
        console.log("Branch fetch error:", err);
      }
    }
    loadBranches();
  }, []);

  // ---------------- PASSWORD STRENGTH FUNCTION ----------------
  const getPasswordStrength = () => {
    if (!password) return "";
    if (password.length < 6) return "Weak";
    if (/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(password)) return "Medium";
    if (/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password))
      return "Strong";
    return "Weak";
  };

  // ---------------- FORM SUBMISSION ----------------
  const onSubmitFunction = async (data) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("rollNumber", data.rollNumber);
    formData.append("branch", data.branch); // ObjectId
    formData.append("password", data.password);

    if (data.profilePic && data.profilePic[0]) {
      formData.append("profilePic", data.profilePic[0]);
    }

    try {
      const res = await axios.post(
        "http://localhost:3000/student/auth/register",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      alert(res.data.message || "Registration Successful!");
      reset();
      setPreviewImage(null);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    }
  };

  // ---------------- PREVIEW IMAGE ----------------
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setPreviewImage(URL.createObjectURL(file));
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-600 via-gray-600 to-gray-600 p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
              <svg className="w-7 h-7 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-white">E-Notes</h1>
          </div>

          <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
            Share Knowledge,<br />Build Together
          </h2>
          <p className="text-indigo-100 text-lg max-w-md">
            Join thousands of students accessing quality educational notes.
          </p>
        </div>

        <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
            alt="Students collaborating"
            className="w-full h-80 object-cover"
          />
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Create Account
            </h2>
            <p className="text-gray-600">Join our community of learners today</p>
          </div>

          <form onSubmit={handleSubmit(onSubmitFunction)} className="space-y-5">

            {/* FULL NAME */}
            <div>
              <label className="text-gray-700 font-medium text-sm block mb-2">
                Full Name
              </label>
              <input
                {...register("name", {
                  required: "Full Name is required",
                  pattern: {
                    value: /^[A-Za-z ]{3,}$/,
                    message: "Only alphabets allowed (minimum 3 characters)",
                  },
                })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
                placeholder="John Doe"
              />
              {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
            </div>

            {/* EMAIL */}
            <div>
              <label className="text-gray-700 font-medium text-sm block mb-2">
                Email Address
              </label>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com|outlook\.com|hotmail\.com|icloud\.com|svitvasad\.ac\.in)$/,
                    message: "Enter valid email domain",
                  },
                })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
                placeholder="john@gmail.com"
              />
              {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
            </div>

            {/* ROLL NUMBER + BRANCH */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-gray-700 font-medium text-sm block mb-2">
                  Roll Number
                </label>
                <input
                  {...register("rollNumber", {
                    required: "Roll number required",
                    pattern: {
                      value: /^\d{2}(MCA|MBA|BCA|BBA)\d{3}$/,
                      message: "Format must be like 23MCA001, 12MBA111 etc",
                    },
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
                  placeholder="24MCA048"
                />
                {errors.rollNumber && (
                  <p className="text-red-500 text-xs">{errors.rollNumber.message}</p>
                )}
              </div>

              <div>
                <label className="text-gray-700 font-medium text-sm block mb-2">
                  Branch
                </label>
                <select
                  {...register("branch", { required: "Branch is required" })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select</option>

                  {branchList.map((b) => (
                    <option key={b._id} value={b._id}>
                      {b.name}
                    </option>
                  ))}
                </select>
                {errors.branch && (
                  <p className="text-red-500 text-xs">{errors.branch.message}</p>
                )}
              </div>
            </div>

            {/* PROFILE PIC */}
            <div>
              <label className="text-gray-700 font-medium text-sm block mb-2">
                Profile Picture
              </label>
              <input
                type="file"
                accept="image/*"
                {...register("profilePic")}
                onChange={handleImageChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-xl bg-white"
              />
              {previewImage && (
                <img
                  src={previewImage}
                  alt="Preview"
                  className="w-20 h-20 object-cover rounded-full border mt-3"
                />
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-gray-700 font-medium text-sm block mb-2">
                Password
              </label>
              <input
                type="password"
                {...register("password", {
                  required: "Password required",
                  minLength: { value: 6, message: "Minimum 6 characters" },
                })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />

              <p className={`text-sm mt-1 ${
                getPasswordStrength() === "Weak" && "text-red-500"
              } ${
                getPasswordStrength() === "Medium" && "text-yellow-500"
              } ${
                getPasswordStrength() === "Strong" && "text-green-600"
              }`}>
                {getPasswordStrength() &&
                  `Password Strength: ${getPasswordStrength()}`}
              </p>

              {errors.password && (
                <p className="text-red-500 text-xs">{errors.password.message}</p>
              )}
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="text-gray-700 font-medium text-sm block mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                {...register("cpassword", {
                  required: "Confirm Password required",
                  validate: (v) => v === watch("password") || "Passwords do not match",
                })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
              {errors.cpassword && (
                <p className="text-red-500 text-xs">{errors.cpassword.message}</p>
              )}
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-700 hover:to-purple-700 transition duration-200 shadow-lg hover:shadow-xl"
            >
              Create Account
            </button>

            {/* LOGIN LINK */}
            <p className="text-center text-sm text-gray-600 pt-2">
              Already have an account?{" "}
              <Link
                to="/"
                className="text-indigo-600 font-semibold hover:text-indigo-700 transition"
              >
                Sign in
              </Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
