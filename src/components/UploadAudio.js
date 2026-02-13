// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import jwt_decode from "jwt-decode";
// import { useNavigate } from "react-router-dom";

// function UploadAudio() {
//   const [serviceName, setServiceName] = useState("");
//   const [audioFile, setAudioFile] = useState(null);
//   const [message, setMessage] = useState("");
//   const [storedToken, setStoredToken] = useState(null);

//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem("user");

//     if (token) {
//       try {
//         const decoded = jwt_decode(token);
//         if (decoded.exp * 1000 < Date.now()) {
//           localStorage.removeItem("user");
//           navigate("/login");
//         } else {
//           setStoredToken(token);
//         }
//       } catch (error) {
//         localStorage.removeItem("user");
//         navigate("/login");
//       }
//     } else {
//       navigate("/login");
//     }
//   }, [navigate]);

//   const handleUpload = async (e) => {
//     e.preventDefault();

//     if (!serviceName || !audioFile) {
//       alert("Please select a service and choose a .wav file.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("audio", audioFile);
//     formData.append("serviceName", serviceName);

//     try {
//       const res = await axios.post(
//         `${process.env.REACT_APP_BASE_URL}/upload-audio`,
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//             Authorization: `Bearer ${storedToken}`,
//           },
//         }
//       );

//       setMessage(res.data.message || "Upload successful!");
//     } catch (err) {
//       if (err.response?.data?.message) {
//         setMessage(err.response.data.message);
//       } else {
//         setMessage("Upload failed.");
//       }
//       console.error(err);
//     }
//   };

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-bold text-white">Upload Audio File</h2>
//       <form onSubmit={handleUpload} className="flex flex-col gap-4 mt-4">
//         <select
//           value={serviceName}
//           onChange={(e) => setServiceName(e.target.value)}
//           className="p-2 border rounded"
//         >
//           <option value="">Select Service</option>
//           <option value="vip">VIP</option>
//           <option value="busuu">Busuu</option>
//           <option value="cbn">Callback Notification</option>
//           {/* Add more services here as needed */}
//         </select>

//         <input
//           type="file"
//           accept=".wav"
//           onChange={(e) => setAudioFile(e.target.files[0])}
//           className="p-2 border rounded"
//         />

//         <button
//           type="submit"
//           className="bg-blue-500 text-white px-4 py-2 rounded"
//         >
//           Upload
//         </button>
//       </form>

//       {message && <p className="mt-4 text-white">{message}</p>}
//     </div>
//   );
// }

// export default UploadAudio;





import React, { useState, useEffect } from "react";
import axios from "axios";
import jwt_decode from "jwt-decode";
import { useNavigate } from "react-router-dom";

function UploadAudio() {
  const [serviceName, setServiceName] = useState("");
  const [audioFile, setAudioFile] = useState(null);
  const [message, setMessage] = useState("");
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
        }
      } catch (error) {
        localStorage.removeItem("user");
        navigate("/login");
      }
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!serviceName || !audioFile) {
      alert("Please select a service and choose a .wav file.");
      return;
    }

    const formData = new FormData();
    formData.append("audio", audioFile);
    formData.append("serviceName", serviceName);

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

      const successMessage = res.data.message || "Upload successful!";
      setMessage(successMessage);

      // ✅ Show popup
      window.alert(successMessage);

      // ✅ Reset form
      setServiceName("");
      setAudioFile(null);
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || "Upload failed. Please try again.";
      setMessage(errorMsg);
      window.alert(errorMsg);
      console.error(err);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold text-white">Upload Audio File</h2>
      <form onSubmit={handleUpload} className="flex flex-col gap-4 mt-4">
        <select
          value={serviceName}
          onChange={(e) => setServiceName(e.target.value)}
          className="p-2 border rounded"
        >
          {/* <option value="">Select Service</option>
          <option value="vip">VIP</option>
          <option value="busuu">Busuu</option>
          <option value="cbn">Callback Notification</option> */}
                    <option value="">Select Service</option>
                    <option value="smartCall">Smart Call</option>
                    <option value="myStatus">My Status</option>
                    <option value="smartSms">Smart sms</option>
                    <option value="vip">vip</option>
                    <option value="ersaal">Ersaal</option>
                    <option value="notifyMe">Notify Me</option>
                    <option value="collectCall">Collect Call</option>
                    <option value="bkk">Bhakabar Kissan</option>
                    <option value="jm">Jazz Mosafir</option>
                    <option value="ff">Fit Flex</option>
                    <option value="ww">Weather Walay</option>
                    <option value="cbn">Callback Notification</option>
                    <option value="busuu">Busuu</option>

                    <option value="other" disabled>Others</option>
          {/* Add more services here as needed */}
        </select>

        <input
          type="file"
          accept=".wav"
          onChange={(e) => setAudioFile(e.target.files[0])}
          className="p-2 border rounded"
          key={audioFile ? audioFile.name : "file-input"} // Reset trick
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Upload
        </button>
      </form>

      {message && <p className="mt-4 text-white">{message}</p>}
    </div>
  );
}

export default UploadAudio;
