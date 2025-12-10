import React from "react";
import { motion } from "framer-motion";
import { FaCloudUploadAlt, FaDownload, FaBookOpen, FaUsers } from "react-icons/fa";

const Features = () => {
  const features = [
    {
      icon: <FaCloudUploadAlt size={34} />,
      title: "Upload Notes",
      desc: "Easily upload your academic notes, assignments, and study resources.",
    },
    {
      icon: <FaDownload size={34} />,
      title: "Free Download",
      desc: "Access and download notes shared by other students for free.",
    },
    {
      icon: <FaBookOpen size={34} />,
      title: "Multiple Subjects",
      desc: "Find organized notes by subject, semester, and course.",
    },
    {
      icon: <FaUsers size={34} />,
      title: "Student Community",
      desc: "Join a growing student community focused on collaborative learning.",
    },
  ];

  return (
    <div className="w-full py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Use Our Platform?</h2>
        <p className="text-gray-600 mb-10">
          A simple and collaborative platform for students to share and access academic notes.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg duration-300 border-t-4 border-blue-500 hover:translate-y-[-5px]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="text-blue-600 mb-3 flex justify-center">{item.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
