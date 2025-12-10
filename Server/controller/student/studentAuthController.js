const studentModel = require("../../model/studentModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const registerStudent = async (req, res) => {
  try {
    const { name, email, password, branch, rollNumber } = req.body;

    // Get uploaded file
    const profilePic = req.file ? req.file.filename : "";

    console.log("REQ BODY:", req.body);
    console.log("REQ FILE:", req.file);

    if (!name || !email || !password || !branch || !rollNumber) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    // Check duplicates
    const existingEmail = await studentModel.findOne({ email });
    const existingRoll = await studentModel.findOne({ rollNumber });

    if (existingEmail)
      return res.status(400).json({ message: "Email already registered" });

    if (existingRoll)
      return res.status(400).json({ message: "Roll number already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newStudent = await studentModel.create({
      name,
      email,
      password: hashedPassword,
      branch,
      rollNumber,
      profilePic, // 👈 FIXED — matches model
    });

    const token = jwt.sign(
      {
        id: newStudent._id,
        name: newStudent.name,
        email: newStudent.email,
        branch: newStudent.branch,
        rollNumber: newStudent.rollNumber,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.status(201).json({
      message: "Registration successful",
      token,
      student: {
        id: newStudent._id,
        name: newStudent.name,
        email: newStudent.email,
        branch: newStudent.branch,
        rollNumber: newStudent.rollNumber,
        profilePic: profilePic
          ? `${req.protocol}://${req.get("host")}/uploads/profile/${profilePic}`
          : "",
      },
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "All fields are required" });

    // ⭐ Populate branch name instead of ObjectId
    const student = await studentModel
      .findOne({ email })
      .populate("branch", "name");

    if (!student) return res.status(400).json({ message: "Invalid email" });

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    // ⭐ Send branch name instead of branch ID
    const token = jwt.sign(
      {
        id: student._id,
        name: student.name,
        email: student.email,
        branch: student.branch.name, // FIXED ✔
        rollNumber: student.rollNumber,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        branch: student.branch.name, // FIXED ✔
        rollNumber: student.rollNumber,
        profileImage: student.profileImage,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


const getProfile = async (req, res) => {
  try {
    const student = await studentModel
      .findById(req.student._id)
      .select("-password")
      .populate("branch", "name");   // <-- ADD THIS

    if (!student)
      return res.status(404).json({ message: "Student not found" });

    res.json(student);
  } catch (err) {
    console.error("Profile error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = { registerStudent, loginStudent, getProfile };
