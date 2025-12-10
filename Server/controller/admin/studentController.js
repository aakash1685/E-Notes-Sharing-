// controller/studentController.js
const Student = require("../../model/studentModel");
const Post = require("../../model/postModel");

exports.listStudents = async (req, res) => {
  try {
    const students = await Student.find()
      .populate("branch", "name") // get branch name
      .select("name email rollNumber branch");

    res.json(students);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching students",
      error: error.message,
    });
  }
};

// ========================
// GET FULL STUDENT DETAILS
// ========================
exports.getStudentDetails = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate("branch", "name")
      .select("-password");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const posts = await Post.find({ student: req.params.id })
      .populate("subject", "name")
      .select("subject description mediaType fileUrl linkUrl createdAt");

    res.json({
      ...student._doc,
      posts,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching student details",
      error: error.message,
    });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const studentId = req.params.id;

    const student = await Student.findByIdAndDelete(studentId);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Delete their posts too
    await Post.deleteMany({ student: studentId });

    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting student",
      error: error.message,
    });
  }
};
