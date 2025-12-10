// route/adminRouter.js
const express = require("express");
const router = express.Router();

const { adminLogin, adminProfile } = require("../../controller/admin/authController");
const adminProtect = require("../../middleware/adminAuthMiddleware");

// Public Route
router.post("/login", adminLogin);

// Protected Route
router.get("/profile", adminProtect, adminProfile);

module.exports = router;
