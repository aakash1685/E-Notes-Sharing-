// controller/adminController.js
const jwt = require("jsonwebtoken");
require("dotenv").config();

// Hardcoded admin credentials
const ADMIN_ID = "admin";
const ADMIN_PASSWORD = "1685";

// ---------------- ADMIN LOGIN ----------------
const adminLogin = (req, res) => {
  try {
    const { id, password } = req.body;

    if (!id || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Validate admin credentials
    if (id !== ADMIN_ID || password !== ADMIN_PASSWORD) {
      return res.status(401).json({ message: "Invalid admin credentials." });
    }

    // Create token with admin role
    const token = jwt.sign(
      { id: ADMIN_ID, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      message: "Admin login successful",
      token,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};

// ---------------- ADMIN PROFILE ----------------
const adminProfile = (req, res) => {
  return res.status(200).json({
    role: "admin",
    adminId: req.user.id,
    message: "Welcome Admin",
  });
};

module.exports = { adminLogin, adminProfile };

