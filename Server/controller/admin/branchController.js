const Branch = require("../../model/branchModel");
const Subject = require("../../model/subjectModel");

exports.addBranch = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) return res.status(400).json({ message: "Branch name required" });

    const exists = await Branch.findOne({ name });
    if (exists)
      return res.status(400).json({ message: "Branch already exists" });

    const branch = new Branch({ name });
    await branch.save();

    res.status(201).json({ message: "Branch added successfully", branch });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.listBranches = async (req, res) => {
  try {
    const branches = await Branch.find().select("name");
    res.json(branches); // MUST BE ARRAY
  } catch (error) {
    res.status(500).json({
      message: "Error fetching branches",
      error: error.message,
    });
  }
};

exports.updateBranch = async (req, res) => {
  try {
    const { name } = req.body;

    const branch = await Branch.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true }
    );

    if (!branch) return res.status(404).json({ message: "Branch not found" });

    res.json({ message: "Branch updated successfully", branch });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.deleteBranch = async (req, res) => {
  try {
    const branchId = req.params.id;

    const branch = await Branch.findById(branchId);
    if (!branch) return res.status(404).json({ message: "Branch not found" });

    await Subject.deleteMany({ branch: branchId });
    await Branch.findByIdAndDelete(branchId);

    res.json({ message: "Branch and related subjects deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
