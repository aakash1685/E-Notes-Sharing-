const Post = require("../../model/postModel");
const Branch = require("../../model/branchModel");

// CREATE POST
const createPost = async (req, res) => {
  try {
    const { branch, subject, description, mediaType, linkUrl } = req.body;

    if (!req.student)
      return res.status(401).json({ message: "Unauthorized" });

    if (!branch || !subject || !description || !mediaType)
      return res
        .status(400)
        .json({ message: "All required fields must be provided" });

    const findBranch = await Branch.findOne({ name: branch });
    if (!findBranch)
      return res.status(400).json({ message: "Invalid branch name" });

    const postData = {
      student: req.student._id,
      branch: findBranch._id,
      subject,
      description,
      mediaType,
    };

    // FILE UPLOAD SUPPORTS:
    // pdf, image, video, audio, ppt, zip, txt, code, excel, doc
    if (req.file) {
      const correctPath = "/" + req.file.path.replace(/\\/g, "/");
      postData.fileUrl = correctPath;
      postData.originalName = req.file.originalname;
    } 
    
    // LINK SUPPORTS:
    // link, external_link (Google drive, YouTube, website, etc.)
    else if ((mediaType === "link" || mediaType === "external_link") && linkUrl) {
      postData.linkUrl = linkUrl;
      postData.originalName = linkUrl;
    } 
    
    else {
      return res.status(400).json({
        message: "Please provide file or link URL",
      });
    }

    const newPost = new Post(postData);
    await newPost.save();

    res.status(201).json({
      message: "Post created successfully",
      post: newPost,
    });

  } catch (error) {
    console.error("Create post error:", error);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// GET ALL POSTS
const getAllPost = async (req, res) => {
  try {
    let posts = await Post.find()
      .populate({
        path: "student",
        select: "name email profilePic branch",
      })
      .populate("branch", "name")
      .populate("subject", "name")
      .sort({ createdAt: -1 });

    posts = posts.map((post) => {
      if (post.student) {
        const pic = post.student.profilePic;
        if (!pic || !pic.includes(".")) {
          post.student.profilePic = null;
        }
      }
      return post;
    });

    res.status(200).json(posts);

  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({
      message: "Error fetching posts",
      error: error.message,
    });
  }
};

// FILTERED POSTS
const getFilteredPosts = async (req, res) => {
  try {
    const { branch, subject, q } = req.query;

    if (!branch) {
      return res.status(400).json({ message: "Branch is required" });
    }

    const filter = { branch };

    if (subject) {
      filter.subject = subject;
    }

    if (q) {
      const searchRegex = new RegExp(q, "i");
      filter.$or = [
        { description: searchRegex },
        { originalName: searchRegex },
        { subjectName: searchRegex },
      ];
    }

    const posts = await Post.find(filter)
      .populate("student", "name profilePic")
      .populate("subject", "name");

    res.json(posts);
  } catch (err) {
    console.error("Error fetching filtered posts:", err);
    res.status(500).json({ message: "Failed to fetch posts" });
  }
};

module.exports = { createPost, getAllPost, getFilteredPosts };
