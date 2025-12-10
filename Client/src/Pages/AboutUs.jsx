import React from "react";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-6 py-12">
      
      {/* Heading */}
      <h1 className="text-4xl font-bold text-gray-800 mb-6">
        About E-Notes Sharing Platform
      </h1>

      {/* Intro Section */}
      <p className="text-gray-600 text-lg max-w-3xl text-center mb-10">
        E-Notes Sharing App is a student-powered learning platform designed to
        make academic note sharing easier, smarter, and faster. 
        Our goal is to help students collaborate, exchange knowledge, and access
        quality study material anytime, anywhere.
      </p>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl w-full">
        
        <div className="bg-white shadow-md p-6 rounded-lg border">
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">🎯 Our Mission</h2>
          <p className="text-gray-600">
            To create a digital academic environment where students can share 
            their class notes, study resources, presentations, PDFs, and 
            useful links effortlessly and securely.
          </p>
        </div>

        <div className="bg-white shadow-md p-6 rounded-lg border">
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">👁️ Our Vision</h2>
          <p className="text-gray-600">
            Building a collaborative student community that learns together 
            and grows together using modern technology.
          </p>
        </div>
      </div>

      {/* What We Provide */}
      <div className="mt-12 max-w-4xl w-full">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">
          📚 What We Provide
        </h2>

        <ul className="grid md:grid-cols-2 gap-5 text-gray-600 text-lg">
          <li className="bg-white p-4 rounded-md shadow border">✔ Upload & Share Notes</li>
          <li className="bg-white p-4 rounded-md shadow border">✔ Access Resources by Branch & Subject</li>
          <li className="bg-white p-4 rounded-md shadow border">✔ Image, PDF, Docs, Links Upload</li>
          <li className="bg-white p-4 rounded-md shadow border">✔ Admin-managed branch & subject system</li>
          <li className="bg-white p-4 rounded-md shadow border">✔ Student Profiles & Content History</li>
          <li className="bg-white p-4 rounded-md shadow border">✔ Easy & Clean UI for faster learning</li>
        </ul>
      </div>

      {/* Footer */}
      <p className="mt-12 text-gray-500">© {new Date().getFullYear()} E-Notes Sharing Platform — All Rights Reserved</p>
    </div>
  );
};

export default AboutUs;
