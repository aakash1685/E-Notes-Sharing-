const express = require("express");
const router = express.Router();
const adminProtect = require("../../middleware/adminAuthMiddleware");

const {addBranch,listBranches,updateBranch,deleteBranch} = require("../../controller/admin/branchController");

router.post("/add", adminProtect, addBranch);
router.get("/list", listBranches);
router.put("/update/:id", adminProtect, updateBranch);
router.delete("/delete/:id", adminProtect, deleteBranch);

module.exports = router;