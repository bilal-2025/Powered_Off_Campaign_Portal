import React, { useEffect, useState } from 'react';
import Button from './Button';
import CreateCampaign from './CreateCampaign';
import ViewCampaigns from './ViewCampaigns';
import HandlePriority from './Priority';

const Content = () => {
  const [view, setView] = useState(true);
  const [createCampBtn, setCreateCampBtn] = useState(true); // to add active class to btn
  const [viewCampBtn, setViewCampBtn] = useState(false); // to add active class to btn

  const [priorityBtn,setPriorityBtn] = useState(false);

  const [states, setStates] = useState({
    viewCampBtn: false,
    createCampBtn: true,
    view: true,
    priority:false
  });

  const handleCreateCampaign = () => {
    setStates((prev) => ({
      view: true,
      createCampBtn: true,
      viewCampBtn: false,
      priority:false
    }));
  };

  const handleViewCampaigns = () => {


    setStates((prev) => ({
      view: false,
      viewCampBtn: true,
      createCampBtn: false,
      priority:false
    }));


  };

  const handleSetpriority = () =>{

    
    setStates((prev) => ({
      view: true,
      viewCampBtn: false,
      createCampBtn: false,
      priority:true
    }));

    
  }

  useEffect(() => {

    let statesJson = sessionStorage.getItem('states');
    let sessionStates = JSON.parse(statesJson);


    if (sessionStates) 
    {
      setStates((prev) => ({
        ...sessionStates,
      }));
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem('states', JSON.stringify(states));
  }, [states]);

  return (
    <div className="p-12 flex w-full relative">
      <div className="border-l border-t border-b w-72 pt-6 rounded-sm">

        <button
          className={`border text-white px-5 py-2 rounded w-48 mb-3 hover:bg-white-500 transition-bg duration-200 hover:border-white hover:text-black hover:bg-white active:bg-gray-400 ${
            states.createCampBtn ? 'btnActive' : ''
          }`}
          onClick={handleCreateCampaign}>
          Create Campaigns
        </button>


        <button
          className={`border text-white px-5 py-2 rounded w-48 mb-3 hover:bg-white-500 transition-bg duration-200 hover:border-white hover:text-black hover:bg-white active:bg-gray-400 ${
            states.viewCampBtn ? 'btnActive' : ''
          }`}
          onClick={handleViewCampaigns}>
          View Campaigns
        </button>


      </div>


      <div className="border w-full rounded-sm">
        {!states.view ? <ViewCampaigns /> : states.createCampBtn ? <CreateCampaign /> : <HandlePriority/>}
      </div>
      
    </div>
  );
};

export default Content;
