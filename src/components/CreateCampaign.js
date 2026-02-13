
import React, { useState, useEffect } from "react";
import axios from "axios";
import jwt_decode from "jwt-decode";
import { useNavigate } from "react-router-dom";
import Error from "./Error";
import { RotatingLines } from "react-loader-spinner";
import { SERVICES } from "../services/service";
import { FaCheckCircle, FaBullhorn } from "react-icons/fa"; // ✅ icons

function CreateCampaign() {
  const [service1, setService1] = useState("");
  const [service2, setService2] = useState("");
  const [service3, setService3] = useState("");

  const [type1, setType1] = useState("primary");
  const [type2, setType2] = useState("secondary");
  const [type3, setType3] = useState("default");

  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const [other1, setOther1] = useState("");
  const [other2, setOther2] = useState("");
  const [other3, setOther3] = useState("");

  const [successMsg, setSuccessMsg] = useState(null);
  const [onFailure, setOnFailure] = useState(false);
  const [msgFromRes, setMsgFromRes] = useState("");
  const [showLoader, setShowLoader] = useState(false);

  const navigate = useNavigate();

  // ✅ Token validation
  useEffect(() => {
    const token = localStorage.getItem("user");
    if (token) {
      try {
        const decoded = jwt_decode(token);
        if (decoded.exp * 1000 < Date.now()) {
          localStorage.removeItem("user");
          navigate("/login");
        }
      } catch {
        localStorage.removeItem("user");
        navigate("/login");
      }
    } else {
      navigate("/login");
    }
  }, [navigate]);

  // ✅ Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowLoader(true);

    if (!startTime || !endTime || !service1 || !service2 || !service3) {
      alert("⚠️ Please fill all required fields.");
      setShowLoader(false);
      return;
    }
    if (service1 === service2 || service2 === service3 || service1 === service3) {
      alert("⚠️ All service names must be different.");
      setShowLoader(false);
      return;
    }
    if (type1 === type2 || type2 === type3 || type1 === type3) {
      alert("⚠️ All campaign types must be different.");
      setShowLoader(false);
      return;
    }

    // ✅ Time validations
    const now = new Date();
    const start = new Date(startTime);
    const end = new Date(endTime);

    if (start < now) {
      alert("⚠️ Start Time cannot be earlier than the current time.");
      setShowLoader(false);
      return;
    }

    if (end <= start) {
      alert("⚠️ End Time must be later than Start Time.");
      setShowLoader(false);
      return;
    }

    const campaigns = [
      {
        name: service1 === "other" ? other1 : service1,
        type: type1,
        isOther: service1 === "other" ? 1 : 0,
      },
      {
        name: service2 === "other" ? other2 : service2,
        type: type2,
        isOther: service2 === "other" ? 1 : 0,
      },
      {
        name: service3 === "other" ? other3 : service3,
        type: type3,
        isOther: service3 === "other" ? 1 : 0,
      },
    ];

    const storedToken = localStorage.getItem("user");

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/upload`,
        { campaigns, startTime, endTime },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${storedToken}`,
          },
        }
      );

      if (response.data === "All files uploaded Successfully") {
        setSuccessMsg("✅ Campaign created successfully!");
        setTimeout(() => window.location.reload(), 3000);
      } else {
        setMsgFromRes(response.data);
        setOnFailure(true);
      }
    } catch (err) {
      console.error(err);
      alert("❌ Network error or server issue.");
    } finally {
      setShowLoader(false);
    }
  };

  return (
    <div className="flex justify-center p-8">
      {successMsg && (
        <Error
          children={successMsg}
          classes="h-10 flex justify-center items-center font-medium bg-green-500 absolute top-0 left-0 right-0 z-50"
        />
      )}
      {onFailure && (
        <Error
          children={msgFromRes}
          classes="h-10 flex justify-center items-center font-medium bg-red-500 absolute top-0 left-0 right-0 z-50"
        />
      )}

      {/* Form Card */}
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-xl p-8">
        {/* Title */}
        <h2 className="flex items-center gap-3 text-4xl font-extrabold mb-10 text-gray-900">
          <FaBullhorn className="text-blue-600 text-5xl" /> 
          Create New Campaign
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {[1, 2, 3].map((index) => {
            const service = eval(`service${index}`);
            const type = eval(`type${index}`);
            const other = eval(`other${index}`);
            const setService = eval(`setService${index}`);
            const setType = eval(`setType${index}`);
            const setOther = eval(`setOther${index}`);

            return (
              <div
                key={index}
                className="flex flex-col md:flex-row gap-6 items-start md:items-end border-b border-gray-200 pb-6"
              >
                {/* Service Selector */}
                <div className="flex flex-col flex-1">
                  <label className="text-base font-semibold text-gray-900 mb-1">
                    Select Service {index}
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="p-3 rounded border border-blue-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 bg-blue-50 hover:bg-blue-100 transition"
                  >
                    <option value="">Select Service</option>
                    {SERVICES.map((s) => (
                      <option key={s.key} value={s.key}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Other Service Input */}
                {service === "other" && (
                  <div className="flex flex-col flex-1">
                    <label className="text-base font-semibold text-gray-900 mb-1">
                      Enter Custom Name
                    </label>
                    <input
                      type="text"
                      value={other}
                      onChange={(e) => setOther(e.target.value)}
                      className="p-3 rounded border border-blue-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 bg-blue-50 hover:bg-blue-100 transition"
                    />
                  </div>
                )}

                {/* Type Selector */}
                <div className="flex flex-col w-48">
                  <label className="text-base font-semibold text-gray-900 mb-1">
                    Campaign Type
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="p-3 rounded border border-blue-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 bg-blue-50 hover:bg-blue-100 transition"
                  >
                    {index === 1 && <option value="primary">Primary</option>}
                    {index === 2 && <option value="secondary">Secondary</option>}
                    {index === 3 && <option value="default">Default</option>}
                  </select>
                </div>
              </div>
            );
          })}

          {/* Start and End Times */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex flex-col flex-1">
              <label className="text-base font-semibold text-gray-900 mb-1">
                Start Time
              </label>
              <input
                type="datetime-local"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="p-3 rounded border border-blue-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 bg-blue-50 hover:bg-blue-100 transition"
              />
            </div>
            <div className="flex flex-col flex-1">
              <label className="text-base font-semibold text-gray-900 mb-1">
                End Time
              </label>
              <input
                type="datetime-local"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="p-3 rounded border border-blue-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 bg-blue-50 hover:bg-blue-100 transition"
              />
            </div>
          </div>

          {/* Submit Button Centered */}
          <div className="pt-8 flex justify-center">
            <button
              type="submit"
              className="flex items-center gap-2 bg-green-600 px-8 py-3 text-lg text-white font-semibold rounded-lg hover:bg-green-700 shadow-md transition"
            >
              {showLoader ? (
                <RotatingLines width="28" strokeColor="white" />
              ) : (
                <>
                  <FaCheckCircle className="text-xl" /> Submit Campaign
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateCampaign;
