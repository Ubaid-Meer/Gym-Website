import React, { useEffect, useState } from "react";
import API from "../services/Api.js";

export default function Workout() {
  const [videos, setVideos] = useState([]);

  const fetchVideos = async () => {
    try {
      const res = await API.get("/post/video");
      setVideos(res.data);
    } catch (error) {
      console.error("Error in Fetching Video", error);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  return (
    <div className="min-h-screen bg-black p-6">

      <h1 className="text-4xl text-yellow-500 font-bold text-center mb-10">
        Workout Videos
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {videos.length > 0 ? (
          videos.map((video) => (
            <div
              key={video._id}
              className="bg-gray-900 border border-yellow-500 rounded-xl p-4 shadow-lg"
            >

              <video
                width="100%"
                controls
                className="rounded-lg mb-3"
              >
                <source
                  src={`http://localhost:5000/videos/${video.videoUrl}`}
                  type="video/mp4"
                />
              </video>

              <h3 className="text-yellow-500 font-bold text-lg">
                {video.title}
              </h3>

              <p className="text-gray-300 text-sm mt-1">
                {video.description}
              </p>

            </div>
          ))
        ) : (
          <p className="text-center text-gray-400 col-span-3">
            No videos available
          </p>
        )}

      </div>

    </div>
  );
}