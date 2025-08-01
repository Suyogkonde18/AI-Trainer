import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

const ModuleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [module, setModule] = useState(null);

  useEffect(() => {
    const fetchModule = async () => {
      try {
        const res = await API.get(`/modules/${id}`);
        setModule(res.data);
      } catch (error) {
        console.error("Error fetching module", error);
      }
    };
    fetchModule();
  }, [id]);

  const markComplete = async () => {
    try {
      await API.post(`/progress/complete/${id}`);
      alert("✅ Module marked as complete");
      navigate(`/certificate/${id}`);
    } catch (err) {
      alert("❌ Failed to mark as complete");
    }
  };

  const getEmbedUrl = (url) => {
    try {
      if (url.includes("watch?v=")) {
        return url.replace("watch?v=", "embed/");
      }
      if (url.includes("youtu.be/")) {
        const videoId = url.split("youtu.be/")[1];
        return `https://www.youtube.com/embed/${videoId}`;
      }
      if (url.includes("youtube.com/embed/")) {
        return url;
      }
    } catch (e) {
      console.error("Invalid video URL format", url);
    }
    return "";
  };

  if (!module)
    return (
      <p className="text-center py-10 text-xl font-semibold text-gray-700">
        ⏳ Loading module...
      </p>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 py-12 px-4 font-sans">
      <div className="max-w-5xl mx-auto bg-white shadow-2xl rounded-3xl p-8 md:p-14">
        <h2 className="text-4xl font-extrabold text-indigo-700 mb-6 text-center">
          {module.title}
        </h2>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 text-center">
          {module.description}
        </p>

        {/* PPT Links */}
        {module.pptUrl && (
          <div className="flex justify-center items-center gap-6 mb-10">
            <a
              href={module.pptUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-full shadow transition"
            >
              📄 View PPT
            </a>
            <a
              href={module.pptUrl}
              download
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-full shadow transition"
            >
              ⬇️ Download PPT
            </a>
          </div>
        )}

        {/* YouTube Videos */}
        <div className="space-y-10">
          {Array.isArray(module.videoUrls) && module.videoUrls.length > 0 ? (
            module.videoUrls.map((url, idx) => {
              const embedUrl = getEmbedUrl(url);
              return embedUrl ? (
                <div key={idx} className="w-full aspect-w-16 aspect-h-9">
                  <iframe
                    className="w-full rounded-xl shadow-lg"
                    src={embedUrl}
                    title={`Video ${idx + 1}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              ) : (
                <p key={idx} className="text-red-600 text-center font-medium">
                  ⚠️ Invalid video URL
                </p>
              );
            })
          ) : (
            <p className="text-red-500 text-center font-semibold">
              ⚠️ No videos available for this module.
            </p>
          )}
        </div>

        {/* Mark Complete Button */}
        <div className="text-center mt-12">
          <button
            onClick={markComplete}
            className="bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white text-lg font-bold px-8 py-4 rounded-full shadow-lg transition-all duration-300"
          >
            ✅ Mark as Complete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModuleDetails;
