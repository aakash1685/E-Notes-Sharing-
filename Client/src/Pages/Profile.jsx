import React, { useEffect, useState } from "react";
import EditProfileModal from "./EditProfileModal";
import { Link } from "react-router-dom";
import axios from "axios";
import Default_Profile_Pic from "../assets/Default_Profile_Pic.jpeg";

const Profile = () => {
  const [openEdit, setOpenEdit] = useState(false);
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          console.error("No token found");
          return;
        }

        const res = await axios.get(
          "http://localhost:3000/student/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setStudent(res.data);
      } catch (error) {
        console.error(
          "Error fetching profile:",
          error.response?.data || error.message
        );
      }
    };

    fetchProfile();
  }, []);

  if (!student) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-semibold">Loading profile...</p>
      </div>
    );
  }

  const profileImage = student.profilePic
    ? `http://localhost:3000/uploads/profile/${student.profilePic}`
    : Default_Profile_Pic;

  return (
    <div className="flex justify-center p-6">
      <div className="bg-white shadow-lg border rounded-md w-96 flex flex-col items-center px-5 py-6">
        
        <img
          src={profileImage}
          alt="Profile"
          className="w-28 h-28 rounded-full border shadow object-cover"
        />

        <h2 className="text-2xl font-semibold mt-3">{student.name}</h2>
        <p className="text-gray-600 text-sm">{student.email}</p>

        <p className="mt-2 font-medium">
          {student.branch?.name || "No branch"} • Roll No: {student.rollNumber}
        </p>

        <p className="text-center text-gray-700 px-4 mt-3 text-sm">
          {student.bio || "No bio added yet."}
        </p>

        <div className="bg-gray-100 border rounded-md w-full p-4 mt-4 flex justify-between">
          <div>
            <p className="text-lg font-semibold">12</p>
            <p className="text-gray-600 text-sm">Notes Uploaded</p>
          </div>
          <div>
            <p className="text-lg font-semibold">Jan 2024</p>
            <p className="text-gray-600 text-sm">Joined</p>
          </div>
        </div>

        {/* UPDATE BUTTON REMOVED */}

        <Link to="/">
          <button
            onClick={() => localStorage.removeItem("token")}
            className="mt-3 w-48 bg-red-500 text-white py-2 rounded-md hover:bg-red-600 shadow"
          >
            Logout
          </button>
        </Link>
      </div>

      {openEdit && (
        <EditProfileModal student={student} onClose={() => setOpenEdit(false)} />
      )}
    </div>
  );
};

export default Profile;
