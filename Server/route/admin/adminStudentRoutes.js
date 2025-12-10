const express = require("express");
const router = express.Router();

const adminProtect = require("../../middleware/adminAuthMiddleware");
const { protect: studentProtect } = require("../../middleware/studentAuthMiddleware");

const {
  listStudents,
  getStudentDetails,
  deleteStudent
} = require("../../controller/admin/studentController");

const Student = require("../../model/studentModel");

router.get("/me", studentProtect, async (req, res) => {
  try {
    const studentId = req.student._id;

    const student = await Student.findById(studentId)
      .populate("branch", "name")
      .select("-password");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

router.get("/list", adminProtect, listStudents);
router.get("/:id", adminProtect, getStudentDetails);
router.delete("/:id", adminProtect, deleteStudent);

module.exports = router;
