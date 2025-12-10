const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure folder exists
const ensureDirExists = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

// Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = "uploads/general";

    if (file.mimetype.startsWith("image/")) {
      folder = "uploads/profile";
    } else if (
      file.mimetype.includes("pdf") ||
      file.mimetype.includes("word") ||
      file.mimetype.includes("excel") ||
      file.mimetype.includes("presentation") ||
      file.mimetype.includes("ms-powerpoint") ||
      file.mimetype.includes("zip") ||
      file.mimetype.includes("rar") ||
      file.mimetype.includes("text") ||
      file.mimetype.includes("audio") ||
      file.mimetype.includes("video")
    ) {
      folder = "uploads/notes";
    }

    ensureDirExists(folder);
    cb(null, folder);
  },

  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

// File Filter
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    return cb(null, true);
  }

const allowed = [
  "application/pdf",

  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",

  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",

  // ZIP
  "application/zip",
  "application/x-zip",
  "application/x-zip-compressed",
  "application/octet-stream",

  // RAR
  "application/x-rar-compressed",
  "application/x-rar",
  "application/vnd.rar",

  "text/plain",

  "video/mp4",
  "video/webm",
  "video/x-matroska",

  "audio/mpeg",
  "audio/mp3",
  "audio/wav"
];

  if (allowed.includes(file.mimetype)) {
    return cb(null, true);
  }

  cb(new Error("Invalid file type"), false);
};

// Multer Upload
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20MB limit
});

module.exports = upload;
