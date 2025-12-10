import React, { useState, useEffect } from "react";
import axios from "axios";
import { Pencil, Trash2, Plus, LogOut, BookOpen, Library, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import StudentList from "../Components/StudentList";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("branch");

  const getHeaders = () => ({
    Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
  });

  // STATES
  const [branches, setBranches] = useState([]);
  const [branchName, setBranchName] = useState("");
  const [editBranchId, setEditBranchId] = useState(null);

  const [subjects, setSubjects] = useState([]);
  const [subjectName, setSubjectName] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("");
  const [editSubjectId, setEditSubjectId] = useState(null);

  const [students, setStudents] = useState([]);

  const API = {
    BRANCH: "http://localhost:3000/admin/branch",
    SUBJECT: "http://localhost:3000/admin/subject",
    STUDENT: "http://localhost:3000/admin/student",
  };

  // FETCH ALL DATA
  const fetchAllData = async () => {
    try {
      const [branchRes, subjectRes, studentRes] = await Promise.all([
        axios.get(`${API.BRANCH}/list`, { headers: getHeaders() }),
        axios.get(`${API.SUBJECT}/list`, { headers: getHeaders() }),
        axios.get(`${API.STUDENT}/list`, { headers: getHeaders() }),
      ]);

      setBranches(Array.isArray(branchRes.data) ? branchRes.data : []);
      setSubjects(Array.isArray(subjectRes.data) ? subjectRes.data : []);
      setStudents(Array.isArray(studentRes.data) ? studentRes.data : []);
    } catch (err) {
      console.error("Error loading data:", err);

      if (err?.response?.status === 401) {
        localStorage.removeItem("adminToken");
        navigate("/admin");
      }
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("adminToken")) {
      navigate("/admin");
    } else {
      fetchAllData();
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin");
  };

  // ADD/UPDATE BRANCH
  const handleBranchSubmit = async (e) => {
    e.preventDefault();
    if (!branchName.trim()) return;

    try {
      if (editBranchId) {
        await axios.put(
          `${API.BRANCH}/update/${editBranchId}`,
          { name: branchName },
          { headers: getHeaders() }
        );
      } else {
        await axios.post(
          `${API.BRANCH}/add`,
          { name: branchName },
          { headers: getHeaders() }
        );
      }

      setBranchName("");
      setEditBranchId(null);
      fetchAllData();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving branch");
    }
  };

  const handleBranchDelete = async (id) => {
    if (!window.confirm("Delete this branch?")) return;

    try {
      await axios.delete(`${API.BRANCH}/delete/${id}`, { headers: getHeaders() });
      fetchAllData();
    } catch (err) {
      console.error("Branch delete failed:", err);
    }
  };

  // ADD/UPDATE SUBJECT
  const handleSubjectSubmit = async (e) => {
    e.preventDefault();
    if (!subjectName.trim() || !selectedBranch) return;

    try {
      if (editSubjectId) {
        await axios.put(
          `${API.SUBJECT}/update/${editSubjectId}`,
          { name: subjectName, branch: selectedBranch },
          { headers: getHeaders() }
        );
      } else {
        await axios.post(
          `${API.SUBJECT}/add`,
          { name: subjectName, branch: selectedBranch },
          { headers: getHeaders() }
        );
      }

      setSubjectName("");
      setSelectedBranch("");
      setEditSubjectId(null);
      fetchAllData();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving subject");
    }
  };

  const handleSubjectDelete = async (id) => {
    if (!window.confirm("Delete this subject?")) return;

    try {
      await axios.delete(`${API.SUBJECT}/delete/${id}`, { headers: getHeaders() });
      fetchAllData();
    } catch (err) {
      console.error("Subject delete error:", err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">

      {/* Topbar */}
      <div className="bg-indigo-600 text-white p-5 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>

        <button
          className="flex items-center gap-2 bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      <div className="p-8 flex-grow">

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-10">
          <div className="bg-white/70 backdrop-blur-md shadow-lg p-2 rounded-full flex gap-3 border">

            <button
              className={`px-6 py-2 rounded-full font-medium flex items-center gap-2 transition-all duration-300
                ${activeTab === "branch"
                  ? "bg-indigo-600 text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              onClick={() => setActiveTab("branch")}
            >
              <Library size={18} />
              Branches
            </button>

            <button
              className={`px-6 py-2 rounded-full font-medium flex items-center gap-2 transition-all duration-300
                ${activeTab === "subject"
                  ? "bg-indigo-600 text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              onClick={() => setActiveTab("subject")}
            >
              <BookOpen size={18} />
              Subjects
            </button>

            <button
              className={`px-6 py-2 rounded-full font-medium flex items-center gap-2 transition-all duration-300
                ${activeTab === "student"
                  ? "bg-indigo-600 text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              onClick={() => setActiveTab("student")}
            >
              <Users size={18} />
              Students
            </button>

          </div>
        </div>

        {/* Student Section */}
        {activeTab === "student" && (
          <StudentList
            students={students}
            branches={branches}
            getHeaders={getHeaders}
            extraNote="Click to view student post"
          />
        )}

        {/* ----------------------- BRANCH SECTION ----------------------- */}
        {activeTab === "branch" && (
          <div className="max-w-2xl mx-auto bg-white p-6 shadow-lg rounded-xl">
            <h2 className="text-2xl font-bold mb-4 text-blue-600">📚 Branches</h2>

            <form onSubmit={handleBranchSubmit} className="flex gap-3 mb-6">
              <input
                type="text"
                placeholder="Enter Branch Name"
                value={branchName}
                onChange={(e) => setBranchName(e.target.value)}
                className="border p-2 rounded-md flex-grow"
              />
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center gap-2">
                <Plus size={18} />
                {editBranchId ? "Update" : "Add"}
              </button>
            </form>

            <ul className="space-y-2">
              {branches.map((b) => (
                <li
                  key={b._id}
                  className="flex justify-between bg-gray-50 border p-3 rounded-md"
                >
                  <span>{b.name}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditBranchId(b._id);
                        setBranchName(b.name);
                      }}
                      className="text-yellow-500"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => handleBranchDelete(b._id)}
                      className="text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ----------------------- SUBJECT SECTION ----------------------- */}
        {activeTab === "subject" && (
          <div className="max-w-3xl mx-auto bg-white p-6 shadow-lg rounded-xl">
            <h2 className="text-2xl font-bold mb-4 text-green-600">📖 Subjects</h2>

            <form onSubmit={handleSubjectSubmit} className="flex gap-3 mb-6">
              <input
                type="text"
                placeholder="Enter Subject Name"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                className="border p-2 rounded-md flex-grow"
              />
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="border p-2 rounded-md"
              >
                <option value="">Select Branch</option>
                {branches.map((b) => (
                  <option key={b._id} value={b._id}>
                    {b.name}
                  </option>
                ))}
              </select>

              <button className="bg-green-600 text-white px-4 py-2 rounded-md flex items-center gap-2">
                <Plus size={18} />
                {editSubjectId ? "Update" : "Add"}
              </button>
            </form>

            <ul className="space-y-2">
              {subjects.map((subject) => (
                <li
                  key={subject._id}
                  className="flex justify-between bg-gray-50 border p-3 rounded-md"
                >
                  <span>
                    {subject.name}
                    <span className="text-gray-500 text-sm">
                      {" "}
                      ({subject.branch?.name})
                    </span>
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditSubjectId(subject._id);
                        setSubjectName(subject.name);
                        setSelectedBranch(subject.branch?._id);
                      }}
                      className="text-yellow-500"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => handleSubjectDelete(subject._id)}
                      className="text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

      </div>

      <footer className="bg-gray-800 text-white text-center py-4 mt-10">
        <p className="text-sm">
          Admin Panel — Student Notes System © {new Date().getFullYear()}
        </p>
        <p className="text-xs opacity-70">Designed & Developed by Aakash (Sky)</p>
      </footer>
    </div>
  );
};

export default AdminDashboard;
