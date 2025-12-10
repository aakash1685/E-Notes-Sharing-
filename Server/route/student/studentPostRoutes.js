// route/postRouter.js
const express = require("express");
const router = express.Router();
const { protect } = require("../../middleware/studentAuthMiddleware");
const { createPost, getAllPost, getFilteredPosts } = require("../../controller/student/studentPostController");
const upload = require("../../middleware/multerConfig");

router.post("/create", protect, upload.single("file"), createPost);
router.get("/all", getAllPost);
router.get("/",getFilteredPosts)

module.exports = router;
