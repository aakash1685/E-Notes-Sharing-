const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },

  branch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Branch",
    required: true
  },

  subject: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject",
    required: true
  },

  description: {
    type: String,
    required: true
  },

  mediaType: {
    type: String,
    enum: ["pdf", "image", "doc", "docx", "xls", "xlsx", "link"],
    required: true
  },

  fileUrl: {
    type: String
  },

  linkUrl: {
    type: String
  },

  // ⭐ ADD THIS FIELD ⭐
  originalName: {
    type: String,
    default: null
  }

}, { timestamps: true });

module.exports = mongoose.model("Post", postSchema);
