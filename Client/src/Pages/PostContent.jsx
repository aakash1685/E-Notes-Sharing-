import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

const PostContent = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const [subjects, setSubjects] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);

  const uploadType = watch("mediaType");

  const studentBranch = localStorage.getItem("studentBranch");

  const loadSubjects = async (branchName) => {
    try {
      const res = await axios.get(
        `http://localhost:3000/student/subject/subjects/${branchName}`
      );

      setSubjects(res.data.subjects);
    } catch (error) {
      console.log("Error loading subjects", error);
    }
  };

  useEffect(() => {
    if (studentBranch) {
      setValue("branch", studentBranch);
      loadSubjects(studentBranch);
    }
  }, [studentBranch, setValue]);

  const onSubmit = async (data) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        return;
      }

      const formData = new FormData();
      formData.append("branch", data.branch);
      formData.append("subject", data.subject);
      formData.append("description", data.description || "");
      formData.append("mediaType", data.mediaType);

      if (data.mediaType === "link" || data.mediaType === "external_link") {
        formData.append("linkUrl", data.mediaUrl);
      } else {
        formData.append("file", data.mediaUrl[0]);
      }

      const res = await axios.post(
        "http://localhost:3000/student/post/create",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
          onUploadProgress: (e) => {
            const percent = Math.round((e.loaded * 100) / e.total);
            setUploadProgress(percent);
          },
        }
      );

      if (res.status === 201) {
        alert("Post uploaded successfully");
        reset();
        setUploadProgress(0);
      }
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Upload failed");
    }
  };

  // Accept attribute based on selected media type
  const getAcceptTypes = () => {
    switch (uploadType) {
      case "image":
        return ".jpg,.jpeg,.png,.webp";
      case "pdf":
        return ".pdf";
      case "doc":
        return ".doc,.docx";
      case "ppt":
        return ".ppt,.pptx";
      case "txt":
        return ".txt";
      case "code":
        return ".js,.py,.java,.cpp,.ts";
      case "sheet":
        return ".xls,.xlsx";
      default:
        return "";
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-6 mt-8">
      <h2 className="text-xl font-semibold text-center text-gray-700 mb-5">
        Post Your Content
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        <div>
          <label className="block font-medium mb-1">Branch</label>
          <input
            type="text"
            value={studentBranch}
            readOnly
            className="w-full border rounded p-2 bg-gray-100 cursor-not-allowed"
            {...register("branch", { required: true })}
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Subject</label>
          <select
            {...register("subject", { required: "Subject is required" })}
            className="w-full border rounded p-2"
          >
            <option value="">Select</option>

            {subjects.map((sub) => (
              <option key={sub._id} value={sub._id}>
                {sub.name}
              </option>
            ))}
          </select>

          {errors.subject && (
            <p className="text-red-500 text-sm">{errors.subject.message}</p>
          )}
        </div>

        <div>
          <label className="block font-medium mb-1">Select Media Type</label>
          <select
            {...register("mediaType", { required: "Choose media type" })}
            className="w-full border rounded p-2"
          >
            <option value="">Select</option>

            <option value="pdf">PDF</option>
            <option value="image">Image</option>
            <option value="link">Link</option>

            {/* Removed audio, video */}
            <option value="doc">DOC / DOCX</option>
            <option value="ppt">PPT / PPTX</option>
            <option value="txt">Text File</option>
            <option value="code">Code File</option>
            <option value="sheet">Excel / CSV</option>
            <option value="external_link">External Resource</option>
          </select>
        </div>

        {(uploadType === "pdf" ||
          uploadType === "image" ||
          uploadType === "doc" ||
          uploadType === "ppt" ||
          uploadType === "txt" ||
          uploadType === "code" ||
          uploadType === "sheet") && (
          <div>
            <label className="block font-medium mb-1">Upload File</label>
            <input
              type="file"
              accept={getAcceptTypes()}
              {...register("mediaUrl", { required: "File is required" })}
              className="w-full border rounded p-2"
            />
          </div>
        )}

        {(uploadType === "link" || uploadType === "external_link") && (
          <div>
            <label className="block font-medium mb-1">Enter Link</label>
            <input
              type="url"
              {...register("mediaUrl", { required: "Link is required" })}
              className="w-full border rounded p-2"
              placeholder="https://example.com"
            />
          </div>
        )}

        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea
            {...register("description")}
            className="w-full border rounded p-2"
            rows="3"
            placeholder="Write a short description..."
          />
        </div>

        {uploadProgress > 0 && (
          <div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="text-center text-sm mt-1">
              Uploading... {uploadProgress}%
            </p>
          </div>
        )}

        <button
          type="submit"
          className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg w-full hover:bg-blue-700"
        >
          Upload Post
        </button>
      </form>
    </div>
  );
};

export default PostContent;
