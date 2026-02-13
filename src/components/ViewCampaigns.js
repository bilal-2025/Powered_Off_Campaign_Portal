import React, { useState, useEffect } from 'react';
import Campaign from './Campaign';
import axios from 'axios';
import { RotatingLines } from 'react-loader-spinner';
import AnotherComponent from './AnotherComponent';
import { useNavigate } from 'react-router-dom';


function ViewCampaigns() {

  // When a campaign is deleted 
  const [forceUpdate, setForceUpdate] = useState(false);

  const [activeCampaigns, setActiveCampaigns] = useState([]);
  const [inactiveCampaigns, setInactiveCampaigns] = useState([]);

  const [groupedInactiveCampaigns, setGroupedInactiveCampaigns] = useState([]);
  const [groupedActiveCampaigns, setGroupedActiveCampaigns] = useState([]);


  const [others, setOthers] = useState([]);
  const [serverIssue, setServerIssue] = useState(false);
  const [showLoader, setShowLoader] = useState(true)

  const navigate = useNavigate();

  useEffect(() => {

    // Fetching all the campaigns from the backend
    const fetchCampaigns = async () => {
      try 
      {
        const token = localStorage.getItem('user');

        // Fetch all the campaigns
        const response = await axios.get(`${process.env.REACT_APP_BASE_URL}/viewcampaigns`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        console.log("Response : ",response);

        if (response.data) {

          if (response.data.includes("jwt")) 
          {
            navigate("/login");
          }
          else 
          {
            const { data } = response;

            console.log("Campaigns data from backend : ", data);

            // Active campaigns
            const activeCamps = data.filter(item => item.isActive === 1);

            // Inactive campaigns
            const inactiveCamps = data.filter(item => item.isActive === 0);

            // Other campaigns
            const others = data.filter(item => item.other === 1)

            setOthers(others);
            setActiveCampaigns(activeCamps);
            setInactiveCampaigns(inactiveCamps);


            setShowLoader(false);

            let newGroupedCampaigns = [];
            for (let i = 0; i < inactiveCamps.length; i = i + 3) 
            {
              newGroupedCampaigns.push(inactiveCamps.slice(i, i + 3));
            }
            setGroupedInactiveCampaigns(newGroupedCampaigns)

            let new2GroupedCampaigns = [];
            for (let i = 0; i < activeCamps.length; i = i + 3) 
            {
              new2GroupedCampaigns.push(activeCamps.slice(i, i + 3));
            }
            setGroupedActiveCampaigns(new2GroupedCampaigns);
          }
        }
      }
      catch (error) {
        console.log(error);
        setServerIssue(true);
        setShowLoader(false);
      }
    };

    fetchCampaigns();
  }, []);

  const deleteCampaign = async (campaign_group_id) => {

    let selectResult = window.confirm("Are you sure you want to delete this campaign");

    if (selectResult == 1) {

      const token = localStorage.getItem('user')

      let deletedCampaigns = groupedInactiveCampaigns.filter((group) => {
        return group[0].campaign_group_id != campaign_group_id
      })

      setGroupedInactiveCampaigns(deletedCampaigns);


      try {
        const response = await axios.delete(`${process.env.REACT_APP_BASE_URL}/deleteCampaign/${campaign_group_id}`, {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });

      }
      catch (error) {
        console.log('Error in deleting campaign ', error);
      }

    }
    else {
      return;
    }
  };

  return (

    <div className='text-left h-full'>
      <h2 className='border-b py-3 pl-3 text-white'>Campaigns</h2>

      <div className='px-6 py-4 flex gap-5 flex-col scroll'>

        {/* Table header ------------------ */}
        <div className='grid grid-cols-5 w-full border-b leading-loose text-gray-200'>
          <div style={{ marginLeft: "10px" }}>Campaign Name</div>
          <div style={{ marginLeft: "40px" }}>Campaign Audio</div>
          <div style={{ marginLeft: "90px" }}>Start time</div>
          <div style={{ marginLeft: "80px" }}>End time</div>
          <div style={{ marginLeft: "50px" }}>Status</div>
        </div>

        <div className='classs'>

          {!activeCampaigns.length && !inactiveCampaigns.length ? (

            <h3 className='text-2xl text-center text-white mt-6'>
              {showLoader ? <div className='flex justify-center'><RotatingLines strokeColor="grey" width='55' /></div> : (serverIssue ? "Can't load campaigns, maybe Server issue" : 'No Campaigns added.')}
            </h3>
          ) : (
            groupedActiveCampaigns.map((item, i) => {
              return (
                <AnotherComponent groupedCampaigns={item} deleteCampaign={deleteCampaign} others={others} isactive={1} />
              )
            })
          )

          }
          {inactiveCampaigns.length > 0 && (
            <div className='mt-6'>
              <p className='nonActiveLine text-white'>Non Active Campaigns</p>
            </div>
          )}


          {/* Displaying the inactive campaigns */}
          {
            groupedInactiveCampaigns.map((item, i) => {
              return (

                <AnotherComponent groupedCampaigns={item} deleteCampaign={deleteCampaign} isactive={0} />

              )
            })
          }
        </div>
      </div>
    </div>

  );
}

export default ViewCampaigns;
