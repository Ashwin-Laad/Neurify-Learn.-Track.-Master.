//here using useEffect has to be served on the client side
"use client"

import { useUser } from "@clerk/nextjs";
import axios from "axios";
import React, { useEffect,useState } from "react";
import {userDetailContext} from "./context/user-detail.jsx";
import { selectChapterContext } from "./context/selected-chapter-index.jsx";

//work of this provider is to pass the user details to all children so can be used 
//for that createNewUser function also used which adds new user or validates if exists

function UserProvider({ children }) {

  //if i came till here means i am authenticated else middlewre would not have allowed
  
  const { user } = useUser();
  const [userDetail, setUserDetail]= useState();
  const [selectedChapterIndex, setSelectedChapterIndex]=useState(0);

  const createNewUser = async () => {
    const result = await axios.post("/api/user", {
      //provided by clerk
      name: user?.fullName,
      email: user?.primaryEmailAddress?.emailAddress,
    });

    //what ever user info is there is stored on the db which i will get 
    //just put it equal to the state
    console.log(result);
    setUserDetail(result.data);
    return result;
  };
//run when the component first mounts and run wheneve user changes
//It runs once on mount, and then again whenever user changes
  useEffect(() => {
    if (user) {
      createNewUser();
    }
  }, [user]);

  //now going to wrap all my children with the provided context
  //for value default one i will set a state

  return(
    //send both the userDetail and the setUserDetail so it can be used and changed by the child component
    //what ever value is provided here will be sent to the pages
  <userDetailContext.Provider value={{userDetail, setUserDetail}}>
    <selectChapterContext.Provider value={{selectedChapterIndex, setSelectedChapterIndex}}>
      {children}
    </selectChapterContext.Provider>
 
  </userDetailContext.Provider>
  )
}

export default UserProvider;