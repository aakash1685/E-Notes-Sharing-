const express = require("express");
const router = express.Router();

const { getSubjectsByBranch } = require("../../controller/student/studentSubjectController");

router.get("/subjects/:branchName", getSubjectsByBranch);

module.exports = router;