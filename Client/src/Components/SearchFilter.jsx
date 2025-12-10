import React from "react";
import { useForm } from "react-hook-form";

const SearchFilter = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  function onSubmitFunction(data) {
    console.log(data);
  }

  return (
    <div className="flex justify-center  border-b border-gray-300 mb-5">
      <form
        onSubmit={handleSubmit(onSubmitFunction)}
        className="flex flex-wrap items-center mb-5 justify-center gap-4 bg-zinc-100  rounded-xl w-[90%] max-w-5xl"
      >
        {/* Search Box */}
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Search</label>
          <input
            type="text"
            {...register("search")}
            placeholder="Search by title or keyword..."
            className="border border-gray-400 rounded-xl p-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Semester Filter */}
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Semester</label>
          <select
            {...register("semester", { required: "Semester required" })}
            className="border rounded-md p-2 w-48 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Select Semester</option>
            <option value="1st Semester">1st Semester</option>
            <option value="2nd Semester">2nd Semester</option>
            <option value="3rd Semester">3rd Semester</option>
            <option value="4th Semester">4th Semester</option>
          </select>
          {errors.semester && (
            <p className="text-red-500 text-xs mt-1">{errors.semester.message}</p>
          )}
        </div>

        {/* Subject Filter */}
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Subject</label>
          <select
            {...register("subject", { required: "Subject required" })}
            className="border rounded-md p-2 w-56 focus:outline-none focus:ring-2 focus:ring-blue-400"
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
            <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>
          )}
        </div>


      </form>
    </div>
  );
};

export default SearchFilter;
