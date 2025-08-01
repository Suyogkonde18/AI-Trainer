import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [modules, setModules] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchModules = async () => {
      try {
        const res = await API.get('/modules');
        setModules(res.data);
      } catch (error) {
        console.error('Failed to load modules', error);
      }
    };
    fetchModules();
  }, []);

  const topVideos = [
    'https://www.youtube.com/embed/2ePf9rue1Ao', // What is AI?
    'https://www.youtube.com/embed/z-EtmaFJieY', // How Does AI Work?
    'https://www.youtube.com/embed/kWmX3pd1f10', // Machine Learning in 10 Min
    'https://www.youtube.com/embed/BrNs0M77Pd4', // AI in Self Driving Cars
    'https://www.youtube.com/embed/BrNs0M77Pd4', // MIT AI & Robotics
    'https://www.youtube.com/embed/V5aZjsWM2wo', // AI in Healthcare
    'https://www.youtube.com/embed/z-EtmaFJieY', // AI vs Human Jobs
    'https://www.youtube.com/embed/V5aZjsWM2wo', // OpenAI's GPT
    'https://www.youtube.com/embed/V5aZjsWM2wo', // Deep Learning Simplified
    'https://www.youtube.com/embed/BrNs0M77Pd4', // DeepMind AI
  ];

  const titlesAndDescriptions = [
    { title: 'AI in Healthcare', description: 'Explore how AI is transforming healthcare.' },
    { title: 'AI in Insurance', description: 'See how AI is optimizing the insurance industry.' },
    { title: 'Intro to Artificial Intelligence', description: 'Understand the basics of AI.' },
    { title: 'AI in Robotics', description: 'Learn how robots are powered by AI.' },
    { title: 'History of AI', description: 'Discover the evolution of artificial intelligence.' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 p-6 font-sans">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 text-center text-blue-800">
          🚀 Training Modules
        </h1>

        {/* Module List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {modules.slice(0, 5).map((mod, index) => (
            <div
              key={mod._id}
              onClick={() => navigate(`/module/${mod._id}`)}
              className="cursor-pointer bg-white border border-gray-200 hover:shadow-xl transition duration-300 p-6 rounded-2xl"
            >
              <h3 className="text-2xl font-semibold text-indigo-700">
                {titlesAndDescriptions[index]?.title || 'AI Module'}
              </h3>
              <p className="text-gray-600 mt-2">
                {titlesAndDescriptions[index]?.description || 'Description not available.'}
              </p>
            </div>
          ))}
        </div>

        {/* Video Section */}
        <h2 className="text-3xl font-bold mb-6 text-center text-purple-800">
          🎥 Top AI Videos
        </h2>
        <div className="flex gap-6 overflow-x-auto pb-4 px-1">
          {topVideos.map((url, i) => (
            <div key={i} className="min-w-[320px] rounded-xl shadow-md overflow-hidden bg-white">
              <iframe
                width="100%"
                height="200"
                src={url}
                title={`AI Video ${i + 1}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full rounded-t-xl"
              />
              <div className="p-3 text-center text-sm text-gray-700 font-medium bg-gray-50">
                Video {i + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
