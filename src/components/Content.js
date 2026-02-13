// import React, { useEffect, useState } from 'react';
// import Button from './Button';
// import CreateCampaign from './CreateCampaign';
// import ViewCampaigns from './ViewCampaigns';
// import HandlePriority from './Priority';
// import UploadAudio from './UploadAudio'; // ✅ Import UploadAudio

// const Content = () => {
//   const [states, setStates] = useState({
//     viewCampBtn: false,
//     createCampBtn: true,
//     view: true,
//     priority: false,
//     uploadAudio: false, // ✅ Add uploadAudio flag
//   });

//   const handleCreateCampaign = () => {
//     setStates({
//       view: true,
//       createCampBtn: true,
//       viewCampBtn: false,
//       priority: false,
//       uploadAudio: false,
//     });
//   };

//   const handleViewCampaigns = () => {
//     setStates({
//       view: false,
//       viewCampBtn: true,
//       createCampBtn: false,
//       priority: false,
//       uploadAudio: false,
//     });
//   };

//   const handleSetPriority = () => {
//     setStates({
//       view: true,
//       viewCampBtn: false,
//       createCampBtn: false,
//       priority: true,
//       uploadAudio: false,
//     });
//   };

//   const handleUploadAudio = () => {
//     setStates({
//       view: false,
//       viewCampBtn: false,
//       createCampBtn: false,
//       priority: false,
//       uploadAudio: true,
//     });
//   };

//   useEffect(() => {
//     const statesJson = sessionStorage.getItem('states');
//     const sessionStates = JSON.parse(statesJson);
//     if (sessionStates) {
//       setStates(sessionStates);
//     }
//   }, []);

//   useEffect(() => {
//     sessionStorage.setItem('states', JSON.stringify(states));
//   }, [states]);

//   return (
//     <div className="p-12 flex w-full relative">
//       <div className="border-l border-t border-b w-72 pt-6 rounded-sm">

//         {/* Create Campaigns */}
//         <button
//           className={`border text-white px-5 py-2 rounded w-48 mb-3 hover:bg-white-500 transition-bg duration-200 hover:border-white hover:text-black hover:bg-white active:bg-gray-400 ${
//             states.createCampBtn ? 'btnActive' : ''
//           }`}
//           onClick={handleCreateCampaign}>
//           Create Campaigns
//         </button>

//         {/* View Campaigns */}
//         <button
//           className={`border text-white px-5 py-2 rounded w-48 mb-3 hover:bg-white-500 transition-bg duration-200 hover:border-white hover:text-black hover:bg-white active:bg-gray-400 ${
//             states.viewCampBtn ? 'btnActive' : ''
//           }`}
//           onClick={handleViewCampaigns}>
//           View Campaigns
//         </button>

//         {/* Upload Audio */}
//         <button
//           className={`border text-white px-5 py-2 rounded w-48 mb-3 hover:bg-white-500 transition-bg duration-200 hover:border-white hover:text-black hover:bg-white active:bg-gray-400 ${
//             states.uploadAudio ? 'btnActive' : ''
//           }`}
//           onClick={handleUploadAudio}>
//           Upload Audio
//         </button>

//         {/* Handle Priority - Optional button if needed
//         <button
//           className={`border text-white px-5 py-2 rounded w-48 mb-3 hover:bg-white-500 transition-bg duration-200 hover:border-white hover:text-black hover:bg-white active:bg-gray-400 ${
//             states.priority ? 'btnActive' : ''
//           }`}
//           onClick={handleSetPriority}>
//           Set Priority
//         </button> */}
//       </div>

//       {/* Right Content Panel */}
//       <div className="border w-full rounded-sm">
//         {!states.view ? (
//           states.uploadAudio ? <UploadAudio /> : <ViewCampaigns />
//         ) : states.createCampBtn ? (
//           <CreateCampaign />
//         ) : (
//           <HandlePriority />
//         )}
//       </div>
//     </div>
//   );
// };

// export default Content;


import React, { useEffect, useState } from 'react';
import Button from './Button';
import CreateCampaign from './CreateCampaign';
import ViewCampaigns from './ViewCampaigns';
import HandlePriority from './Priority';
import AudioManagement from './AudioManagement'; // ✅ only one for audio

const Content = () => {
  const [states, setStates] = useState({
    viewCampBtn: false,
    createCampBtn: true,
    view: true,
    priority: false,
    audioManagement: false, // ✅ keep only this
  });

  const handleCreateCampaign = () => {
    setStates({
      view: true,
      createCampBtn: true,
      viewCampBtn: false,
      priority: false,
      audioManagement: false,
    });
  };

  const handleViewCampaigns = () => {
    setStates({
      view: false,
      viewCampBtn: true,
      createCampBtn: false,
      priority: false,
      audioManagement: false,
    });
  };

  const handleSetPriority = () => {
    setStates({
      view: true,
      viewCampBtn: false,
      createCampBtn: false,
      priority: true,
      audioManagement: false,
    });
  };

  const handleAudioManagement = () => {
    setStates({
      view: false,
      viewCampBtn: false,
      createCampBtn: false,
      priority: false,
      audioManagement: true,
    });
  };

  useEffect(() => {
    const statesJson = sessionStorage.getItem('states');
    const sessionStates = JSON.parse(statesJson);
    if (sessionStates) {
      setStates(sessionStates);
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem('states', JSON.stringify(states));
  }, [states]);

  return (
    <div className="p-12 flex w-full relative">
      {/* Sidebar */}
      <div className="border-l border-t border-b w-72 pt-6 rounded-sm">
        {/* Create Campaigns */}
        <button
          className={`border text-white px-5 py-2 rounded w-48 mb-3 hover:bg-white-500 transition-bg duration-200 hover:border-white hover:text-black hover:bg-white active:bg-gray-400 ${
            states.createCampBtn ? 'btnActive' : ''
          }`}
          onClick={handleCreateCampaign}>
          Create Campaigns
        </button>

        {/* View Campaigns */}
        <button
          className={`border text-white px-5 py-2 rounded w-48 mb-3 hover:bg-white-500 transition-bg duration-200 hover:border-white hover:text-black hover:bg-white active:bg-gray-400 ${
            states.viewCampBtn ? 'btnActive' : ''
          }`}
          onClick={handleViewCampaigns}>
          View Campaigns
        </button>

        {/* Audio Management (Upload + Manage in one place) */}
        <button
          className={`border text-white px-5 py-2 rounded w-48 mb-3 hover:bg-white-500 transition-bg duration-200 hover:border-white hover:text-black hover:bg-white active:bg-gray-400 ${
            states.audioManagement ? 'btnActive' : ''
          }`}
          onClick={handleAudioManagement}>
          Audio Management
        </button>

        {/* Priority - optional */}
        {/* <button
          className={`border text-white px-5 py-2 rounded w-48 mb-3 hover:bg-white-500 transition-bg duration-200 hover:border-white hover:text-black hover:bg-white active:bg-gray-400 ${
            states.priority ? 'btnActive' : ''
          }`}
          onClick={handleSetPriority}>
          Set Priority
        </button> */}
      </div>

      {/* Right Content Panel */}
      <div className="border w-full rounded-sm">
        {states.audioManagement ? (
          <AudioManagement />
        ) : states.viewCampBtn ? (
          <ViewCampaigns />
        ) : states.createCampBtn ? (
          <CreateCampaign />
        ) : null}
      </div>
    </div>
  );
};

export default Content;
