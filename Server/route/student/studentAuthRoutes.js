const express = require("express");
const router = express.Router();

const {
  registerStudent,
  loginStudent,
  getProfile,
} = require("../../controller/student/studentAuthController");

const upload = require("../../middleware/multerConfig");
const { protect: studentProtect } = require("../../middleware/studentAuthMiddleware");

router.post("/register", upload.single("profilePic"), registerStudent);
router.post("/login", loginStudent);
router.get("/profile", studentProtect, getProfile);

module.exports = router;
