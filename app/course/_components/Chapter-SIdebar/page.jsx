"use client";
import React, { useState, useContext } from "react";
import { selectChapterContext } from "../../../../context/selected-chapter-index";

function ChapterSideBar({ courseInfo }) {
  console.log("sidebar rendering");

  const { selectedChapterIndex, setSelectedChapterIndex } =
    useContext(selectChapterContext);

  const course = courseInfo?.courses;
  const courseContent = course?.courseContent || [];

  // ✅ safe fallback to prevent crashes
  const chapterCompleted =
    courseInfo?.enroll_courses?.completedChapters ?? [];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleChapter = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (!courseContent.length) {
    return <div className="text-white">No chapters</div>;
  }

  return (
    <div className="w-72 min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-gray-100 p-5 border-r border-gray-800">

      {/* Title */}
      <h2 className="text-xl font-bold mb-6 tracking-wide border-b border-gray-800 pb-3">
        📚 Chapters
      </h2>

      {courseContent.map((chapter, index) => {
        const isCompleted = chapterCompleted.includes(index);
        console.log("Inside chapter"+ chapter);
        return (
          <div key={index} className="mb-2">

            {/* Chapter Header */}
            <button
              onClick={() => {
                toggleChapter(index);
                setSelectedChapterIndex(index);
              }}
              className={`w-full text-left p-2 rounded transition flex justify-between items-center     bg-gray-800 hover:bg-gray-700`             

                }
            >
              <span>
                {chapter?.chapterName || `Chapter ${index + 1}`}
              </span>

            
            </button>

            {/* Topics Dropdown */}
            {openIndex === index && (
              <div className="ml-4 mt-2 space-y-1">
                {chapter?.topics?.map((t, i) => (
                  <div
                    key={i}
                    className={`text-sm p-1 rounded transition
                      ${isCompleted
                        ? "bg-green-800 text-green-100"
                        : "bg-gray-700 text-gray-200"
                      }`}
                  >
                    {t.topic || `Topic ${i + 1}`}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default ChapterSideBar;