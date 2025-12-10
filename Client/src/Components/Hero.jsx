import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <div className="w-full bg-gradient-to-b from-blue-600 to-blue-400 text-white flex flex-col items-center text-center py-20 px-4">
      
      <motion.h1
        className="text-4xl md:text-5xl font-bold mb-4 leading-tight"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Welcome to{" "}
        <span className="text-yellow-300">E-Notes Sharing Platform</span>
      </motion.h1>

      <motion.p
        className="text-lg md:text-xl mb-8 max-w-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        A collaborative space for students to <b>share</b>, <b>explore</b> and{" "}
        <b>learn</b> with free academic resources.
      </motion.p>

      <motion.div
        className="flex flex-wrap justify-center gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Link
          to="/explore"
          className="px-6 py-3 bg-yellow-400 text-blue-900 font-semibold rounded-full shadow hover:bg-yellow-300 transition duration-300"
        >
          Browse Notes
        </Link>
      </motion.div>
    </div>
  );
};

export default Hero;
