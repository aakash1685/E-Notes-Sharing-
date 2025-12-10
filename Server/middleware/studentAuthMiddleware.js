// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const Student = require("../model/studentModel");
require("dotenv").config();

const protect = async (req, res, next) => {
  try {
    let token;

    // Check for "Bearer <token>"
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ message: "No authorization token" });
    }

    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Validate user
    const student = await Student.findById(decoded.id).select("-password");
    if (!student) {
      return res.status(401).json({ message: "Invalid token - student not found" });
    }

    req.student = student; // attach student to request
    next();
  } catch (err) {
    console.error("Auth middleware error:", err.message);
    res.status(401).json({ message: "Token invalid or expired" });
  }
};

module.exports = { protect };
