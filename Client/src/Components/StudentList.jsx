import React, { useState, useEffect } from "react";
import axios from "axios";
import { X, Trash2 } from "lucide-react";

const StudentList = ({ branches, getHeaders }) => {
  const [students, setStudents] = useState([]);
  const [filteredBranch, setFilteredBranch] = useState("");
  const [studentDetails, setStudentDetails] = useState(null);

  const API = {
    STUDENT: "http://localhost:3000/admin/student",
  };

  // Load students
  const loadStudents = async () => {
    try {
      const res = await axios.get(`${API.STUDENT}/list`, {
        headers: getHeaders(),
      });
      setStudents(res.data);
    } catch (err) {
      console.error("Student list load failed:", err);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // Fetch single student details
  const fetchStudentDetails = async (id) => {
    try {
      const res = await axios.get(`${API.STUDENT}/${id}`, {
        headers: getHeaders(),
      });
      setStudentDetails(res.data);
    } catch (err) {
      console.error("Details fetch failed:", err);
    }
  };

  // Delete student
  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this student?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`${API.STUDENT}/${id}`, {
        headers: getHeaders(),
      });

      alert("Student deleted successfully!");
      setStudentDetails(null);
      loadStudents(); // self-refresh
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete student");
    }
  };

  const filteredStudents = filteredBranch
    ? students.filter((s) => s.branch?._id === filteredBranch)
    : students;

  return (
    <div className="max-w-6xl mx-auto bg-white p-6 shadow-lg rounded-xl">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-purple-600">👨‍🎓 Students</h2>

        <select
          className="border p-2 rounded-md"
          value={filteredBranch}
          onChange={(e) => setFilteredBranch(e.target.value)}
        >
          <option value="">All Branches</option>
          {branches.map((b) => (
            <option key={b._id} value={b._id}>
              {b.name}
            </option>
          ))}
        </select>
      </div>

      {/* Student Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        {filteredStudents.map((student) => {
          const latestPost = student.posts?.length
            ? student.posts[student.posts.length - 1]
            : null;

          return (
            <div
              key={student._id}
              className="bg-gray-50 border p-4 rounded-lg shadow relative"
            >
              <h3
                className="text-lg font-bold cursor-pointer"
                onClick={() => fetchStudentDetails(student._id)}
              >
                {student.name}
              </h3>

              <p className="text-sm text-gray-600">{student.email}</p>
              <p className="text-sm mt-1">
                Branch:
                <span className="font-semibold"> {student.branch?.name}</span>
              </p>

              {/* Delete Button */}
              <button
                className="absolute top-3 right-3 text-red-500 hover:text-red-700"
                onClick={() => deleteStudent(student._id)}
              >
                <Trash2 size={20} />
              </button>

              {/* ---- 🔥 SMALL POST PREVIEW WITH MEDIA ---- */}
              <div
                className="mt-3 p-2 bg-white border rounded shadow-sm cursor-pointer"
                onClick={() => fetchStudentDetails(student._id)}
              >
                <h4 className="text-xs font-semibold text-purple-600">
                  Latest Post:
                </h4>

                {latestPost ? (
                  <>
                    {/* Image Preview */}
                    {latestPost.mediaUrl && latestPost.mediaType === "image" && (
                      <img
                        src={latestPost.mediaUrl}
                        alt="post"
                        className="w-full h-24 object-cover rounded mt-2"
                      />
                    )}

                    {/* Video Preview */}
                    {latestPost.mediaUrl && latestPost.mediaType === "video" && (
                      <video
                        src={latestPost.mediaUrl}
                        className="w-full h-24 object-cover rounded mt-2"
                        muted
                      />
                    )}

                    <p className="text-sm font-bold mt-2">
                      {latestPost.subject?.name || "No Subject"}
                    </p>

                    <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                      {latestPost.description}
                    </p>
                  </>
                ) : (
                  <p className="text-xs text-gray-400 italic">No posts yet</p>
                )}
              </div>
            </div>
          );
        })}

      </div>

      {/* Details Popup */}
      {studentDetails && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

          {/* 🔥 FIXED POPUP MARGIN */}
          <div className="bg-white max-w-lg w-full p-6 rounded-lg relative shadow-xl pt-12">

            {/* Close Button */}
            <button
              className="absolute right-3 top-3 text-gray-600"
              onClick={() => setStudentDetails(null)}
            >
              <X size={22} />
            </button>

            {/* Delete Button */}
            <button
              className="absolute left-3 top-3 text-red-500 hover:text-red-700"
              onClick={() => deleteStudent(studentDetails._id)}
            >
              <Trash2 size={22} />
            </button>

            {/* Header */}
            <h2 className="text-2xl font-bold text-indigo-600">
              {studentDetails.name}
            </h2>

            <p className="text-sm mt-1"><b>Email:</b> {studentDetails.email}</p>
            <p className="text-sm"><b>Roll Number:</b> {studentDetails.rollNumber}</p>
            <p className="text-sm"><b>Branch:</b> {studentDetails.branch?.name}</p>

            {/* Posts */}
            <h3 className="text-lg mt-4 font-semibold text-green-600">📘 Posts</h3>

            {studentDetails.posts?.length > 0 ? (
              <ul className="ml-1 mt-2 space-y-4">

                {studentDetails.posts.map((post) => (
                  <li key={post._id} className="border-b pb-3">

                    {/* Subject & Description */}
                    <p className="font-semibold text-sm">
                      {post.subject?.name || "No Subject"}
                    </p>

                    <p className="text-gray-700 text-sm mt-1">
                      {post.description}
                    </p>

                    {/* 🔥 Image Preview */}
                    {post.mediaUrl && post.mediaType === "image" && (
                      <img
                        src={post.mediaUrl}
                        alt="post"
                        className="w-full h-32 object-cover rounded mt-2 shadow"
                      />
                    )}

                    {/* 🔥 Video Preview */}
                    {post.mediaUrl && post.mediaType === "video" && (
                      <video
                        src={post.mediaUrl}
                        controls
                        className="w-full h-32 object-cover rounded mt-2 shadow"
                      />
                    )}

                  </li>
                ))}

              </ul>
            ) : (
              <p className="text-gray-600 text-sm mt-2">No posts uploaded.</p>
            )}

          </div>
        </div>
      )}
    </div>
  );
};

export default StudentList;
