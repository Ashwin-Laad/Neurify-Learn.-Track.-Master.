"use client"

import { useParams } from 'next/navigation';
import AppHeader from '../../workspace/components/app-header';
import ChapterContent from '../_components/Chapter-Content/page';
import ChapterSideBar from '../_components/Chapter-SIdebar/page';
import { useState, useEffect } from 'react';
import axios from 'axios';
export default function Course() {


  //useParmas works for the client components only
  const { course_id } = useParams(); //name has to be that of []



  //stores both the courses and enrollment for that particular course
  const [courseInfo, setCourseState] = useState(null);
  useEffect(() => {

    //can have an async fucntion
    if (course_id) {
      getResults();
    }

  }, )

  const getResults = async () => {
    //now send a request to the server for the course details
    const result = await axios.get("/api/enroll-course?course_id=" + course_id);
    setCourseState(result.data); //returns an array
    console.log(result.data);
  }
  if (!courseInfo) {
    return <div>Loading...</div>;
  }

  return (

    <>
      <AppHeader />
      <div className="flex">
    <ChapterSideBar courseInfo={courseInfo} />
    {/* refresh data will invove the fucntion to get the latest data from the enrollment table and rerender the course info and share it to child component again*/}
    <ChapterContent courseInfo={courseInfo}  refreshData={()=>{getResults}}/>
  </div>
    </>

  );
}