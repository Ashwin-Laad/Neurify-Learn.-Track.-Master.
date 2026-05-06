"use client";

import { selectChapterContext } from "../../../../context/selected-chapter-index";
import React, { useContext, useState } from "react";
import axios from "axios";

function ChapterContent({ courseInfo ,refreshData}) {
  const course = courseInfo?.courses;
  const courseContent = course?.courseContent || [];
  const courseId=course?.cid;
  const { selectedChapterIndex } = useContext(selectChapterContext);


  const chapter = courseContent?.[selectedChapterIndex];
  let completedChapters=[...(courseInfo?.enroll_courses?.completedChapters)??[]]; //only replaces null or undefined
  const markAsComplete=async ()=>{
    //once chapter is marked as completed will store the index in the completed chapter column of the table enrollment
    //get the completed chapters till now 
  
    
   
      completedChapters.push(selectedChapterIndex);
      const result=await axios.put("/api/enroll-course/",{
        courseId: courseId, 
        completedChapters:completedChapters
      })
        console.log(result);

        //when chapter mark as completed i need to change the side bar and course info so send refresh data back to parent component

        refreshData();
    
  }


  if (!chapter) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        Select a chapter to view content
      </div>
    );
  }

  return (
<div className="flex-1 h-screen overflow-y-auto bg-gray-950 text-gray-100 p-8">

  {/* Chapter Title */}
  <h1 className="text-3xl font-bold mb-2 text-white">
    {chapter.chapterName}
  </h1>

  <p className="text-gray-400 mb-6">
    {chapter.duration && `Duration: ${chapter.duration}`}
  </p>

  {/* Topics */}
  <div className="space-y-6">
    {chapter.topics?.map((topic, index) => (
      <div
        key={index}
        className="bg-gray-900 border border-gray-800 rounded-xl p-5 shadow hover:shadow-lg transition"
      >
        <h2 className="text-lg font-semibold text-indigo-400 mb-2">
          {topic.topic}
        </h2>

        <div
          className="text-gray-300 leading-relaxed prose prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: topic.content }}
        />
      </div>
    ))}
  </div>

  {/* Action Button */}
  <div className="mt-10 flex justify-end">
    {completedChapters.includes(selectedChapterIndex) ? <button
      className="px-6 py-3 rounded-xl bg-green-600 hover:bg-green-500 active:scale-95 transition font-semibold shadow-lg shadow-green-600/20"
    
    >
      ✓ Marked as Completed
    </button>:<button
      className="px-6 py-3 rounded-xl bg-green-600 hover:bg-green-500 active:scale-95 transition font-semibold shadow-lg shadow-green-600/20"
      onClick={() =>{markAsComplete()}}
    >
      ✓ Mark as Completed
    </button>}
  </div>

</div>
  );
}

export default ChapterContent;