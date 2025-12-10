import React from "react";
import { useForm } from "react-hook-form";

const UploadNotes = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const uploadType = watch("uploadType");

  function onSubmitFunction(data) {
    console.log(data);
  }
  return (
    <div className="flex justify-center py-10">
      <div className="bg-zinc-200 border rounded-md flex flex-col items-center w-120">
        <h1 className="text-3xl font-semibold m-3">Upload Notes</h1>

        <form onSubmit={handleSubmit(onSubmitFunction)}>
          {/* Semester */}
          <div className="flex flex-col p-1 mt-1">
            <label className="text-lg">Semester:</label>

            <select
              {...register("semester", { required: "Semester is required" })}
              className="p-1 rounded-md border border-gray-400 mt-1"
            >
              <option value="">Select Semester</option>
              <option value="1st Semester">1st Semester</option>
              <option value="2nd Semester">2nd Semester</option>
              <option value="3rd Semester">3rd Semester</option>
              <option value="4th Semester">4th Semester</option>
            </select>

            {errors.semester && (
              <p className="text-red-500 text-sm mt-1">
                {errors.semester.message}
              </p>
            )}
          </div>

          {/* Subject */}
          <div className="flex flex-col p-1 mt-1">
            <label className="text-lg">Subject:</label>

            <select
              {...register("subject", { required: "Subject is required" })}
              className="p-1 rounded-md border border-gray-400 mt-1"
            >
              <option value="">Select Subject</option>
              <option value="DBMS">DBMS</option>
              <option value="Data Structure">Data Structure</option>
              <option value="Operating System">Operating System</option>
              <option value="Cloud Computing">Cloud Computing</option>
              <option value="Web Development">Web Development</option>
              <option value="Java Programming">Java Programming</option>
            </select>

            {errors.subject && (
              <p className="text-red-500 text-sm mt-1">
                {errors.subject.message}
              </p>
            )}
          </div>

          {/* Title */}
          <div className="flex flex-col p-1 mt-1">
            <label className="text-lg">Title:</label>
            <input
              className="p-1 rounded-md border mt-1"
              {...register("title", { required: "Title is required" })}
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="flex flex-col p-1 mt-1">
            <label className="text-lg">Description:</label>
            <textarea
              className="p-1 rounded-md border mt-1"
              rows="3"
              {...register("description", {
                required: "Description is required",
                minLength: { value: 10, message: "Minimum 10 characters" },
              })}
            ></textarea>
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Upload Type */}
          <div className="flex flex-col p-1 mt-1">
            <label className="text-lg">Upload Type:</label>
            <select
              {...register("uploadType", { required: "Select upload type" })}
              className="p-1 rounded-md border mt-1"
            >
              <option value="">--Select--</option>
              <option value="pdf">PDF</option>
              <option value="image">Image</option>
              <option value="doc">DOC</option>
              <option value="docx">DOCX</option>
              <option value="xls">XLS</option>
              <option value="xlsx">XLSX</option>
              <option value="link">External Link</option>
            </select>
            {errors.uploadType && (
              <p className="text-red-500 text-sm mt-1">
                {errors.uploadType.message}
              </p>
            )}
          </div>

          {/* File Upload */}
          {uploadType !== "link" && uploadType && (
            <div className="flex flex-col p-1 mt-1">
              <label className="text-lg">Upload File:</label>
              <input
                type="file"
                className="p-1 rounded-md border mt-1"
                {...register("file", {
                  required: "File is required",
                  validate: {
                    fileSize: (file) =>
                      file[0]?.size < 5 * 1024 * 1024 || "Max size 5MB allowed",
                  },
                })}
              />
              {errors.file && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.file.message}
                </p>
              )}
            </div>
          )}

          {/* Link input */}
          {uploadType === "link" && (
            <div className="flex flex-col p-1 mt-1">
              <label className="text-lg">Resource Link:</label>
              <input
                className="p-1 rounded-md border mt-1"
                {...register("link", {
                  required: "Link is required",
                  pattern: {
                    value: /^https?:\/\/.+/i,
                    message: "Enter a valid URL",
                  },
                })}
              />
              {errors.link && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.link.message}
                </p>
              )}
            </div>
          )}

          {/* Submit */}
          <div className="flex flex-col border rounded-md p-1 m-2 bg-green-500">
            <input type="submit" value="Upload" className="cursor-pointer" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadNotes;
