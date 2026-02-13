import React, { useState, useEffect } from "react"; // not-optimized
import axios from "axios";
import Error from "./Error";
import { RotatingLines } from "react-loader-spinner";
import jwt_decode from "jwt-decode";

import { useNavigate } from "react-router-dom";

function CreateCampaign() 
{

  const [priority,setPriority] = useState("AdTech")


  const [successMsg, setSuccessMsg] = useState(null);


  const [msgFromRes, setMsgFromRes] = useState("");
  const [onFailure, setOnFailure] = useState(false);
  const [showLoader, setShowLoader] = useState(false);


  const navigate = useNavigate();


  useEffect(() => {

    // Getting the user from the local storage
    const storedToken = localStorage.getItem('user');

    if (storedToken) 
    {

      try 
      {
          const decodedToken = jwt_decode(storedToken);

          if (decodedToken.exp * 1000 < Date.now()) 
          {
            // Token is expired, clear it from storage
            localStorage.removeItem('user');
          }
      }
      catch (error) 
      {
        localStorage.removeItem('user');
      }
    }
    else 
    {
      navigate("/login")
    }
  }, []);

  const [redirectToAnotherComponent, setRedirectToAnotherComponent] = useState(false);

  

  function handlePriority(e)
  {
    setPriority(e.target.value)
  }


  async function submitHandler(e) 
  {

    e.preventDefault();


    setShowLoader(true);

    // Fetching user from the local storage
    const storedToken = localStorage.getItem("user");

    console.log("Priority : ",priority);



    // Making request to the backend ,sending the form data 

    await axios.post(`${process.env.REACT_APP_BASE_URL}/updatePriority`, {priority:priority}, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${storedToken}`,
      },
    }).then(function (response) {

      console.log("====================");
      console.log("Response : ",response);

      if (response.data === "priority updated successfully") 
      {
        setSuccessMsg(true);
        setRedirectToAnotherComponent(true);

        setTimeout(() => {
          window.location.reload();
        }, 4000);

      }
      else 
      {
        setMsgFromRes(response.data);
        setOnFailure(true);
      }

      setShowLoader(false);
    })
      .catch(function (error) {
        setShowLoader(false);

        if (error.message == "Network Error") 
        {
          window.alert("Network Error . Maybe Server Closed ...");
        }
      });


    setTimeout(() => {
      setSuccessMsg(false);
      setOnFailure(false);
      setShowLoader(false);
      
    }, 4000);
  }

  return (
    <div>

      {/* If all the campaigns added to the backend successfully */}
      {successMsg && (
        <Error
          children="Campaign Added successfully"
          classes={`h-8 flex justify-center items-center font-base bg-green-400 absolute top-0 left-0 right-0 z-50`}
        />
      )}

      {onFailure && (
        <Error
          children={msgFromRes}
          classes={`h-8 flex justify-center items-center font-base bg-red-400 absolute top-0 left-0 right-0 z-50 transition`}
        />
      )}
      
      <form encType="multipart/form-data" className="text-left h-full">

      
        
      <div className="px-6 py-4 flex gap-5">
          <div className="flex items-center flex-col gap-2">
            <p className="text-gray-200 opacity-80">Select Priority</p>
            
                <select
                  name="campaignname3"
                  value={priority}
                  id="services"
                  className="px-4 py-2 rounded"
                  onChange={handlePriority}
                  >
                    
                  <option value="" disabled>
                    Select Priority
                  </option>
                  <option value="Adtech">AdTech</option>
                  <option value="Campaign">Campaign</option>
                  
                </select>
          </div>
        </div>


        {/* -------------------------------------------------- SUBMIT BUTTON --------------------------------------------- */}

        <div className="px-0 py-4 flex gap-5">
          <div className="flex items-center flex-col gap-2 ml-6">
            <p>&nbsp;</p>
            <button
              className="rounded active:bg-slate-500 p-2 bg-white px-10 py-2 duration-100 hover:bg-slate-300"
              onClick={submitHandler}>
              {showLoader ? (
                <RotatingLines strokeColor="grey" width="26" />
              ) : (
                "Submit"
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default CreateCampaign;
