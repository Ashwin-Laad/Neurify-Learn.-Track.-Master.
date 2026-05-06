//dynamic route to /workspace/course-edit/[]--> dynamic id
// to fetch something or update to a database create an api end point and using axios send the request

"use client"

import axios from "axios";

//the page has to be a DEFAULT export, page does not have any default export by default
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import CourseInfo from "../_components/courseInfo/page";
import ChapterList from "../_components/chapterList/page";


// Client component
// → must return JSX immediately
// → no waiting allowed at top level
// Server component
// → can be async
// → can await before returning JSX
export default function EditDetails({viewCourse=false}) {

  //get the course id 
  // const { course_id } = params;---> only for a server component
  //auto fetches it from the url
  const {course_id}=useParams();
  //to store the course and its state
  const [course,setCourseState]= useState();
  //becuase using a hook make it a client component
  //runs only on mount
  useEffect(() => {

    //can have an async fucntion

    getResults();
  }, [])

  const getResults = async () => {
    //now send a request to the server for the course details
    const result = await axios.get("/api/course?course_id=" + course_id);
    console.log(result); //here i am passing result[0] from db so we directly get an object in the axios.data
    setCourseState(result.data);
  }

  return (
    <> 
    <CourseInfo course={course} viewCourse={viewCourse}/>
    <ChapterList course={course} />
    </>
  )
}