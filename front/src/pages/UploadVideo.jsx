import React, { useState } from "react";
import API from "../services/Api.js";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function UploadVideo() {
  const [form, setForm] = useState({
    title: "",
    description: "",
  });

  const [video, setVideo] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      data.append("title", form.title);
      data.append("description", form.description);
      data.append("video", video);

      const token = localStorage.getItem("token");

      await API.post("/post/video/upload", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Video Uploaded Successfully");

      setForm({
        title: "",
        description: "",
      });

      setVideo(null);

      navigate("/workout");

    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Upload Failed");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-gray-900 border border-yellow-500 rounded-2xl p-8 shadow-xl">

        <h1 className="text-3xl font-bold text-yellow-500 text-center mb-6">
          Upload Video
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="title"
            value={form.title}
            placeholder="Video Title"
            onChange={handleChange}
            className="w-full p-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:border-yellow-500 outline-none"
          />

          <input
            type="text"
            name="description"
            value={form.description}
            placeholder="Video Description"
            onChange={handleChange}
            className="w-full p-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:border-yellow-500 outline-none"
          />

          <input
            type="file"
            accept="video/*"
            onChange={(e) => setVideo(e.target.files[0])}
            className="w-full text-white"
          />

          <button
            type="submit"
            className="w-full bg-yellow-500 text-black py-3 rounded-lg font-bold hover:bg-yellow-400 transition"
          >
            Upload Video
          </button>

        </form>

      </div>

    </div>
  );
}