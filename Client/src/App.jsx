import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import PostContent from "./Pages/PostContent";
import Profile from "./Pages/Profile";
import Register from "./Pages/Register";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import AboutUs from "./Pages/AboutUs";
import ExplorePost from "./Pages/ExplorePost";
import ProtectedRoute from "./Components/ProtectedRoute";

import AdminLogin from "./Pages/AdminLogin";
import AdminDashboard from "./Pages/AdminDashboard";
import AdminProtectedRoute from "./Components/AdminProtectedRoute";


// -----------------------
// Layout Wrapper
// -----------------------
const LayoutWrapper = ({ children }) => {
  const location = useLocation();

  // Detect if route begins with /admin
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Navbar />}

      {children}

      {!isAdminRoute && <Footer />}
    </>
  );
};


// -----------------------
// App Component
// -----------------------
const App = () => {
  return (
    <BrowserRouter>
      <LayoutWrapper>
        <Routes>

          {/* Public Routes */}
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/aboutus" element={<AboutUs />} />

          {/* Admin Public Route */}
          <Route path="/admin" element={<AdminLogin />} />

          {/* Admin Protected Route */}
          <Route
            path="/admin/dashboard"
            element={
              <AdminProtectedRoute>
                <AdminDashboard />
              </AdminProtectedRoute>
            }
          />

          {/* Student Protected Routes */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/postcontent"
            element={
              <ProtectedRoute>
                <PostContent />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/explore"
            element={
              <ProtectedRoute>
                <ExplorePost />
              </ProtectedRoute>
            }
          />

        </Routes>
      </LayoutWrapper>
    </BrowserRouter>
  );
};

export default App;
