import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Default_Profile_Pic from "../assets/Default_Profile_Pic.jpeg";

const EditProfileModal = ({ student, onClose }) => {
  const [previewImage, setPreviewImage] = useState(
    student.profileImage
      ? `http://localhost:3000/uploads/profile/${student.profileImage}`
      : Default_Profile_Pic
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: student.name,
      rollNumber: student.rollNumber,
    },
  });

  const onSubmit = (data) => {
    console.log("Updated Profile:", data);
    alert("Profile Updated ✅");
    onClose();
  };

  // Handle Image Preview (Frontend Only)
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Edit Profile</h2>

        {/* Image Preview */}
        <div className="flex flex-col items-center mb-4">
          <img
            src={previewImage}
            className="w-24 h-24 rounded-full object-cover border"
            alt="Preview"
          />
          <input
            type="file"
            accept="image/*"
            className="mt-2"
            onChange={handleImageChange}
          />
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Name */}
          <label className="block mb-1">Full Name</label>
          <input
            className="w-full p-2 border rounded"
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mb-2">{errors.name.message}</p>
          )}

          {/* Roll Number */}
          <label className="block mb-1 mt-3">Roll Number</label>
          <input
            className="w-full p-2 border rounded"
            {...register("rollNumber", {
              required: "Roll Number is required",
            })}
          />
          {errors.rollNumber && (
            <p className="text-red-500 text-sm mb-2">
              {errors.rollNumber.message}
            </p>
          )}

          {/* Buttons */}
          <div className="flex gap-3 justify-end mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfileModal;
