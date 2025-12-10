// controllers/student/exploreController.js
const Subject = require("../../model/subjectModel");
const Branch = require("../../model/branchModel");

exports.getSubjectsByBranch = async (req, res) => {
  try {
    const branchName = req.params.branchName;

    // Find branch by name
    const branch = await Branch.findOne({ name: branchName });
    if (!branch) {
      return res.status(404).json({ message: "Branch not found" });
    }

    // Get subjects of this branch directly (FAST)
    const subjects = await Subject.find({ branch: branch._id })
      .select("name");

    res.json({ subjects });
  } catch (err) {
    console.error("Error in getSubjectsByBranch:", err);
    res.status(500).json({ message: "Server error" });
  }
};
