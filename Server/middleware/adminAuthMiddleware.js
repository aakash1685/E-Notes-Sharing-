const jwt = require("jsonwebtoken");
require("dotenv").config();

const adminProtect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    console.log("AUTH HEADER:", authHeader);

    // Check Bearer token format
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ Message: "No token provided" });
    }

    // Extract token
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check role: admin
    if (decoded.role !== "admin") {
      return res.status(403).json({ Message: "Not authorized admin" });
    }

    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ Message: "Invalid token" });
  }
};

module.exports = adminProtect;
