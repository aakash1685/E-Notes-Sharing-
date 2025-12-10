const mongoose = require("mongoose");
const validator = require("validator");

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    validate: [validator.isEmail, "Please provide a valid email"],
  },

  password: {
    type: String,
    required: true,
    minlength: 6,
  },

  branch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Branch",
    required: true,
  },

  rollNumber: {
    type: String,
    required: true,
    unique: true,
  },

  profilePic: {
    type: String,
    default: "",
  },

  savedPosts: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);
