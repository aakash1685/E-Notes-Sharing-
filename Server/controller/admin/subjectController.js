const Branch = require("../../model/branchModel");
const Subject = require("../../model/subjectModel");

//  Add Subject
exports.addSubject = async (req, res) => {
  try {
    const { name, branch } = req.body;
    if (!name || !branch)
      return res.status(400).json({ message: "Subject name & branch required" });

    const branchExists = await Branch.findById(branch);
    if (!branchExists)
      return res.status(404).json({ message: "Branch not found" });

    const subject = new Subject({ name, branch });
    await subject.save();
    res.status(201).json({ message: "Subject added successfully", subject });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

//  List Subjects
exports.listSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find().populate("branch", "name");
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update Subject
exports.updateSubject = async (req, res) => {
  try {
    const { name, branch } = req.body;
    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      { name, branch },
      { new: true }
    );
    if (!subject) return res.status(404).json({ message: "Subject not found" });
    res.json({ message: "Subject updated successfully", subject });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

//  Delete Subject
exports.deleteSubject = async (req, res) => {
  try {
    const subject = await Subject.findByIdAndDelete(req.params.id);
    if (!subject) return res.status(404).json({ message: "Subject not found" });
    res.json({ message: "Subject deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

