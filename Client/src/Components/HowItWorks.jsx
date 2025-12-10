import React from "react";
import { motion } from "framer-motion";
import { FaUserPlus, FaUpload, FaSearch, FaDownload } from "react-icons/fa";

const HowItWorks = () => {
  const steps = [
    {
      icon: <FaUserPlus size={30} />,
      title: "1. Create Account",
      desc: "Sign up as a student to access and share notes.",
    },
    {
      icon: <FaUpload size={30} />,
      title: "2. Upload Notes",
      desc: "Upload your notes, PPTs, PDFs, and study resources.",
    },
    {
      icon: <FaSearch size={30} />,
      title: "3. Search Notes",
      desc: "Find notes by subject, semester, or title.",
    },
    {
      icon: <FaDownload size={30} />,
      title: "4. Download & Study",
      desc: "Download available notes and start learning anytime.",
    },
  ];

  return (
    <div className="w-full py-20 bg-white">
      <div className="max-w-6xl mx-auto text-center px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works?</h2>
        <p className="text-gray-600 mb-10">
          Follow these simple steps to start sharing and accessing notes effortlessly.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="p-6 bg-gray-50 border border-gray-200 rounded-2xl shadow hover:shadow-lg duration-300 hover:translate-y-[-5px]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-blue-600 mb-3 flex justify-center">{step.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
