
import React, { useEffect, useState } from "react";
import axios from "axios";
import jwt_decode from "jwt-decode";
import { useNavigate } from "react-router-dom";
import { SERVICES } from "../services/service";
import { FaUpload, FaTrashAlt, FaVolumeUp } from "react-icons/fa";

function AudioManagement() {
  const [audios, setAudios] = useState([]);
  const [storedToken, setStoredToken] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("user");
    if (token) {
      try {
        const decoded = jwt_decode(token);
        if (decoded.exp * 1000 < Date.now()) {
          localStorage.removeItem("user");
          navigate("/login");
        } else {
          setStoredToken(token);
          fetchAudios(token);
        }
      } catch {
        localStorage.removeItem("user");
        navigate("/login");
      }
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const fetchAudios = async (token) => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/audios`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAudios(res.data);
    } catch (err) {
      console.error("Error fetching audios", err);
    }
  };

  const handleDelete = async (filename) => {
    if (!window.confirm("Are you sure you want to delete this audio?")) return;
    try {
      await axios.delete(`${process.env.REACT_APP_BASE_URL}/audios/${filename}`, {
        headers: { Authorization: `Bearer ${storedToken}` },
      });
      setAudios((prev) => prev.filter((a) => a.filename !== filename));
      window.alert("Audio deleted successfully");
    } catch (err) {
      console.error(err);
      window.alert("Failed to delete audio");
    }
  };

  const handleUploadMissing = async (serviceKey, file) => {
    if (!file) return;

    const formData = new FormData();
    formData.append("audio", file);
    formData.append("serviceName", serviceKey);

    try {
      const res = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/upload-audio`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${storedToken}`,
          },
        }
      );
      window.alert(res.data.message || "Upload successful!");
      fetchAudios(storedToken);
    } catch (err) {
      console.error(err);
      window.alert("Failed to upload audio");
    }
  };

  const uploadedKeys = audios.map((a) => a.serviceName);
  const missingServices = SERVICES.filter((s) => !uploadedKeys.includes(s.key));

  return (
    <div className="flex justify-center p-8">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg p-8">
        {/* Title */}
        <h2 className="flex items-center gap-3 text-3xl font-extrabold mb-8 text-gray-900">
          🎵 Audio Management
        </h2>

        {/* Uploaded Audios */}
        {audios.length === 0 ? (
          <p className="text-gray-500 italic">No audio files uploaded yet.</p>
        ) : (
          <div className="space-y-4 mb-10">
            {audios.map((audio) => (
              <div
                key={audio.filename}
                className="flex justify-between items-center bg-blue-50 border border-blue-200 rounded-lg p-4 hover:shadow-md transition"
              >
                <div className="flex items-center gap-4">
                  <FaVolumeUp className="text-blue-600 text-xl" />
                  <span className="font-medium text-gray-900">
                    {audio.serviceName}
                  </span>
                  <audio controls src={audio.url} className="h-8" />
                </div>
                <button
                  onClick={() => handleDelete(audio.filename)}
                  className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 shadow"
                >
                  <FaTrashAlt /> Delete
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Missing Services */}
        {missingServices.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              ⚠️ Services Missing Audio
            </h3>
            <div className="space-y-3">
              {missingServices.map((s) => (
                <div
                  key={s.key}
                  className="flex justify-between items-center bg-yellow-50 border border-yellow-200 rounded-lg p-4 hover:shadow-md transition"
                >
                  <span className="font-medium text-gray-800">{s.label}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-yellow-600 text-sm">
                      ❌ Not uploaded
                    </span>

                    {/* Hidden file input */}
                    <input
                      type="file"
                      accept=".wav"
                      id={`upload-${s.key}`}
                      style={{ display: "none" }}
                      onChange={(e) =>
                        handleUploadMissing(s.key, e.target.files[0])
                      }
                    />

                    {/* Upload Button */}
                    <label
                      htmlFor={`upload-${s.key}`}
                      className="cursor-pointer flex items-center gap-2 bg-green-600 px-4 py-2 rounded-lg text-white hover:bg-green-700 shadow"
                    >
                      <FaUpload /> Upload
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AudioManagement;
