import React, { useState, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { motion } from "framer-motion";

const BACKEND_BASE = "http://localhost:3000";

const ExplorePost = () => {
  const [posts, setPosts] = useState([]);
  const [allPosts, setAllPosts] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [branchInfo, setBranchInfo] = useState({ id: "", name: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { register, setValue, watch } = useForm({
    defaultValues: { q: "", branch: "", subject: "" },
  });

  const q = watch("q");
  const subject = watch("subject");

  // FETCH STUDENT
  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await axios.get(`${BACKEND_BASE}/student/auth/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const branch = res.data.branch;
        if (!branch) return;

        const branchId = typeof branch === "string" ? branch : branch._id;
        const branchName = typeof branch === "string" ? "" : branch.name;

        setValue("branch", branchName);
        setBranchInfo({ id: branchId, name: branchName });
      } catch (err) {
        console.error("Failed to fetch student:", err);
      }
    };

    fetchStudent();
  }, [setValue]);

  // FETCH SUBJECTS
  useEffect(() => {
    if (!branchInfo.name) return;

    const fetchSubjects = async () => {
      try {
        const res = await axios.get(
          `${BACKEND_BASE}/student/subject/subjects/${branchInfo.name}`
        );

        setSubjects(res.data.subjects || []);
      } catch (err) {
        console.warn("Failed to fetch subjects", err);
        setSubjects([]);
      }
    };

    fetchSubjects();
  }, [branchInfo.name]);

  // FETCH POSTS
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);

        const resAll = await axios.get(`${BACKEND_BASE}/student/post/all`);
        setAllPosts(resAll.data || []);
        setPosts(resAll.data || []);
      } catch (err) {
        console.error("Error fetching posts:", err);
        setError("Failed to load posts.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // FILTER LOGIC
  const filteredPosts = useMemo(() => {
    const list = allPosts || [];

    return list.filter((post) => {
      if (branchInfo.name) {
        const pBranchName = post.branch?.name;
        if (pBranchName !== branchInfo.name) return false;
      }

      if (subject) {
        const pSubject = post.subject?._id?.toString();
        if (pSubject !== subject) return false;
      }

      if (q && q.trim()) {
        const term = q.trim().toLowerCase();
        const matches =
          (post.description || "").toLowerCase().includes(term) ||
          (post.originalName || "").toLowerCase().includes(term) ||
          (post.subject?.name || "").toLowerCase().includes(term);

        if (!matches) return false;
      }

      return true;
    });
  }, [allPosts, branchInfo.name, subject, q]);

  useEffect(() => {
    setPosts(filteredPosts);
  }, [filteredPosts]);

  // DOWNLOAD FILE
  const handleDownload = (fileUrl) => {
    if (!fileUrl) return;

    const url = fileUrl.startsWith("http") ? fileUrl : `${BACKEND_BASE}${fileUrl}`;

    axios({
      url,
      method: "GET",
      responseType: "blob",
    })
      .then((response) => {
        const blob = new Blob([response.data]);
        const objectUrl = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = objectUrl;
        link.download = fileUrl.split("/").pop();
        link.click();
      })
      .catch(() => alert("Download failed"));
  };

  // OPEN FILE IN NEW TAB
  const openInNewTab = (fileUrl) => {
    if (!fileUrl) return;
    const url = fileUrl.startsWith("http") ? fileUrl : `${BACKEND_BASE}${fileUrl}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-gray-800 mb-6">
          Explore Shared Materials
        </h2>

        {/* FILTER BAR */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <div className="flex items-center bg-white px-5 py-2 rounded-full shadow border border-gray-200">
            <input
              {...register("q")}
              placeholder="Search files..."
              className="bg-transparent outline-none text-sm"
            />
          </div>

          <div className="bg-white px-5 py-2 rounded-full shadow border border-gray-200 text-sm font-medium">
            {branchInfo.name || "Branch"}
          </div>

          <div className="bg-white px-5 py-2 rounded-full shadow border border-gray-200">
            <select
              {...register("subject")}
              className="bg-transparent text-sm outline-none"
            >
              <option value="">All subjects</option>
              {subjects.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading && <p className="text-center text-gray-500">Loading posts...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-2">
          {posts.length === 0 && !loading && (
            <p className="text-center text-gray-500 col-span-full">No posts found.</p>
          )}

          {posts.map((post) => {
            const file = post.fileUrl || "";
            const ext = file.split(".").pop()?.toLowerCase();
            const fileName = post.originalName || post.subject?.name || "File";

            return (
              <motion.div
                key={post._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                onClick={() => openInNewTab(post.fileUrl)}
                className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-xl transition duration-200 cursor-pointer"
              >
                {/* USER INFO */}
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={
                      post.student?.profilePic
                        ? `${BACKEND_BASE}/uploads/profile/${post.student.profilePic}`
                        : "/default-avatar.png"
                    }
                    className="h-12 w-12 rounded-full object-cover shadow"
                  />
                  <div>
                    <p className="font-semibold text-gray-800 text-lg">
                      {post.student?.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* SUBJECT */}
                <p className="text-md text-gray-700 font-medium mb-3">
                  Subject: <span className="text-gray-900">{post.subject?.name}</span>
                </p>

                {/* FILE PREVIEW */}
                <div className="flex justify-center mb-4">
                  {/* IMAGE */}
                  {["jpg", "jpeg", "png", "webp"].includes(ext) && (
                    <img
                      src={`${BACKEND_BASE}${file}`}
                      className="w-full h-44 rounded-xl object-cover"
                    />
                  )}

                  {/* PDF */}
                  {ext === "pdf" && (
                    <img src="/pdf.png" className="w-20 opacity-80" />
                  )}

                  {/* VIDEO */}
                  {["mp4", "webm", "mkv"].includes(ext) && (
                    <img src="/video.png" className="w-20 opacity-80" />
                  )}

                  {/* OTHER FILES */}
                  {!["jpg", "jpeg", "png", "webp", "pdf", "mp4", "webm", "mkv"].includes(ext) && (
                    <img src="/file.png" className="w-20 opacity-80" />
                  )}
                </div>

                <p className="text-blue-700 font-semibold text-lg mb-1">{fileName}</p>

                <p className="text-gray-600 text-sm line-clamp-3 mb-5">
                  {post.description}
                </p>

                {/* DOWNLOAD BUTTON */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDownload(post.fileUrl);
                  }}
                  className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm hover:bg-blue-700 w-full shadow"
                >
                  Download File
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ExplorePost;
