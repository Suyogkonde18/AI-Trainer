import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';

const CertificatePage = () => {
  const { id } = useParams();
  const [eligible, setEligible] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkProgress = async () => {
      try {
        const res = await API.get(`/progress/complete/${id}`);
        setEligible(res.data.completedAll);
      } catch (err) {
        console.error("❌ Error checking completion status", err);
        setEligible(false);
      } finally {
        setLoading(false);
      }
    };
    checkProgress();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-lg text-blue-600 font-semibold animate-pulse">
          ⏳ Checking eligibility...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-xl p-8 max-w-md w-full text-center">
        <h2 className="text-3xl font-bold text-indigo-700 mb-4">🎓 Certificate</h2>

        {eligible ? (
          <>
            <p className="text-green-600 font-medium mb-6">
              ✅ Congratulations! You’ve completed all required modules.
            </p>
            <a
              href={`/certificate/download/${id}`}
              download
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 inline-block"
            >
              ⬇️ Download Certificate
            </a>
          </>
        ) : (
          <p className="text-red-500 font-medium">
            ⚠️ You need to complete all modules to unlock your certificate.
          </p>
        )}
      </div>
    </div>
  );
};

export default CertificatePage;
