import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import axios from "axios";
import Profile_pic from "../assets/Default_Profile_Pic.jpeg";
import { Home, BookOpen, Upload, Info } from "lucide-react";

const BACKEND_BASE = "http://localhost:3000";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userImage, setUserImage] = useState(null);
  const [loadingUser, setLoadingUser] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const [authToken, setAuthToken] = useState(localStorage.getItem("token"));
  const isLoggedIn = !!authToken;

  const isActive = (path) =>
    location.pathname === path
      ? "bg-indigo-600 text-white shadow"
      : "bg-white text-gray-700";

  useEffect(() => {
    const updateToken = () => setAuthToken(localStorage.getItem("token"));
    window.addEventListener("storage", updateToken);
    return () => window.removeEventListener("storage", updateToken);
  }, []);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!authToken) return;

      try {
        setLoadingUser(true);

        const res = await axios.get(
          `${BACKEND_BASE}/student/auth/profile`,
          {
            headers: { Authorization: `Bearer ${authToken}` },
          }
        );

        if (res?.data?.profilePic) {
          setUserImage(res.data.profilePic);
        } else {
          setUserImage(null);
        }
      } catch (err) {
        console.log("Profile Error:", err);
        localStorage.removeItem("token");
        setAuthToken(null);
        navigate("/");
      } finally {
        setLoadingUser(false);
      }
    };

    if (isLoggedIn) fetchUserData();
  }, [isLoggedIn, authToken, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    setAuthToken(null);
    setUserImage(null);
    window.dispatchEvent(new Event("storage"));
    navigate("/");
  };

  const profileSrc = userImage
    ? `${BACKEND_BASE}/uploads/profile/${userImage}`
    : Profile_pic;

  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* LOGO */}
        <Link to="/home" className="text-2xl font-bold text-blue-600">
          E-Notes Sharing
        </Link>

        {/* ⭐ PILL NAVBAR WITH ADDED MARGIN */}
        <div className="hidden md:flex bg-gray-100 p-1 rounded-full shadow border border-gray-300 mx-6">

          <Link
            to="/home"
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition ${isActive("/home")}`}
          >
            <Home size={18} /> Home
          </Link>

          <Link
            to="/explore"
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition ${isActive("/explore")}`}
          >
            <BookOpen size={18} /> Explore
          </Link>

          <Link
            to="/postcontent"
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition ${isActive("/postcontent")}`}
          >
            <Upload size={18} /> Post
          </Link>

          <Link
            to="/aboutus"
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition ${isActive("/aboutus")}`}
          >
            <Info size={18} /> About
          </Link>

        </div>

        {/* RIGHT SIDE LOGIN / PROFILE */}
        <div className="hidden md:flex items-center gap-6">
          {!isLoggedIn ? (
            <Link
              to="/"
              className="px-4 py-2 border border-blue-500 text-blue-600 rounded-full"
            >
              Login
            </Link>
          ) : (
            <>
              <button
                onClick={handleLogout}
                className="px-4 py-2 border border-red-500 text-red-600 rounded-full"
              >
                Logout
              </button>

              <Link to="/profile" className="flex flex-col items-center">
                {loadingUser ? (
                  <div className="h-10 w-10 rounded-full bg-gray-200 animate-pulse"></div>
                ) : (
                  <img
                    src={profileSrc}
                    className="h-10 w-10 rounded-full border object-cover"
                    alt="profile"
                  />
                )}
                <p className="text-sm text-gray-600 mt-1">Profile</p>
              </Link>
            </>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* ⭐ MOBILE DROPDOWN */}
      {menuOpen && (
        <div className="md:hidden px-6 py-4 space-y-4 text-center">

          <Link
            to="/home"
            className={`block ${isActive("/home")}`}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          <Link
            to="/explore"
            className={`block ${isActive("/explore")}`}
            onClick={() => setMenuOpen(false)}
          >
            Explore
          </Link>

          <Link
            to="/postcontent"
            className={`block ${isActive("/postcontent")}`}
            onClick={() => setMenuOpen(false)}
          >
            Post
          </Link>

          <Link
            to="/aboutus"
            className={`block ${isActive("/aboutus")}`}
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>

          <hr />

          {!isLoggedIn ? (
            <Link to="/" onClick={() => setMenuOpen(false)}>
              Login
            </Link>
          ) : (
            <>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  handleLogout();
                }}
                className="w-full text-red-600 border border-red-400 py-2 rounded-md"
              >
                Logout
              </button>

              <Link to="/profile" onClick={() => setMenuOpen(false)}>
                Profile
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
