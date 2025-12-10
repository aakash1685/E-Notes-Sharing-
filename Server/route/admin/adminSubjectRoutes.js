const express = require("express");
const router = express.Router();
const { addSubject, listSubjects, updateSubject, deleteSubject } = require("../../controller/admin/subjectController");
const adminProtect = require("../../middleware/adminAuthMiddleware");


router.post("/add", adminProtect, addSubject);
router.get("/list", listSubjects);
router.put("/update/:id", adminProtect, updateSubject);
router.delete("/delete/:id", adminProtect, deleteSubject);

module.exports = router;