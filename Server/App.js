const express = require("express");
const app = express();
const cors = require("cors");
const path = require("path");
require("dotenv").config();
require("./config/db-connection");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/uploads/profile", express.static("uploads/profile"));
app.use("/uploads/notes", express.static("uploads/notes"));

// Admin Routers
const adminAuthRouter = require("./route/admin/adminAuthRoutes");
const adminBranchRouter = require("./route/admin/adminBranchRoutes");
const adminSubjectRouter = require("./route/admin/adminSubjectRoutes")
const adminStudentRouter = require("./route/admin/adminStudentRoutes");

app.use("/admin", adminAuthRouter);
app.use("/admin/branch", adminBranchRouter);
app.use("/admin/subject", adminSubjectRouter);
app.use("/admin/student", adminStudentRouter);

// Student Routers
const studentAuthRouter = require("./route/student/studentAuthRoutes");
const studentPostRouter = require("./route/student/studentPostRoutes");
const studentSubjectRouter = require("./route/student/studentSubjectRoutes");

app.use("/student/auth", studentAuthRouter);
app.use("/student/post", studentPostRouter);
app.use("/student/subject", studentSubjectRouter);

// Download Route
app.get("/download/:filename", (req, res) => {
  const filename = req.params.filename;
  const filePath = path.join(__dirname, "uploads", filename);

  res.download(filePath, filename, (err) => {
    if (err) {
      console.error("Download error:", err);
      res.status(500).send("Error downloading file");
    }
  });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => console.log(`✅ Server running on port ${PORT}`));
