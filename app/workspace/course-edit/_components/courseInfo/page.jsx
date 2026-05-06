
import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";

function CourseInfo({ course ,viewCourse}) {

  const router=useRouter();
  const [loading, setLoading] = useState(false);

  if (!course) {
    return <div className="text-center mt-10">No course data</div>;
  }
 
  const courseLayout = course?.courseJson?.course;

  const generateCourseContent = async () => {
    try {
      setLoading(true);

      const result = await axios.post("/api/generate-course-content", {

        //send these as parameters
        courseJson: courseLayout,
        courseTitle: course?.title, 
        courseId: course?.cid
      });

      console.log(result.data);
      router.replace("/workspace")

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white shadow-xl rounded-2xl overflow-hidden border">

      {/* Image */}
      <img
        src={course.imageURL}
        alt={course.title}
        className="w-full h-64 object-cover"
      />

      {/* Content */}
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          {course.title}
        </h1>

        <p className="text-gray-600 mb-4">
          {course.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-3 py-1 bg-blue-100 text-blue-600 text-sm rounded-full">
            {course.difficulty}
          </span>

          <span className="px-3 py-1 bg-green-100 text-green-600 text-sm rounded-full">
            {course.categories}
          </span>

          {course.includeVideo && (
            <span className="px-3 py-1 bg-purple-100 text-purple-600 text-sm rounded-full">
              Video Included
            </span>
          )}
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4 text-sm text-gray-700 mb-4">
          <p><strong>Chapters:</strong> {course.chapters}</p>
          <p><strong>Level:</strong> {course.difficulty}</p>
          <p><strong>Created:</strong> {new Date(course.createdAt).toLocaleDateString()}</p>
        </div>

        {/* CTA */}
      
        {viewCourse ?    <Link href={"/course/"+course.cid} ><button
           className={`mt-4 w-full py-2 rounded-lg transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-black text-white hover:bg-gray-800"
          }`}
        >
         Continue Learning
        </button></Link>:  <button
          onClick={generateCourseContent}
          disabled={loading}
          className={`mt-4 w-full py-2 rounded-lg transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-black text-white hover:bg-gray-800"
          }`}
        >
          {loading ? "Generating..." : "Generate Content"}
        </button>}
        
   
      </div>
    </div>
  );
}

export default CourseInfo;