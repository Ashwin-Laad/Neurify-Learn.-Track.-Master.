"use client";

import { useState } from "react";
import axios from "axios";
import {useRouter} from "next/navigation"
export default function CourseModal({ onClose }) {

  //hook alwyas called isnide main component
    const router=useRouter();
  //i predefine fields so on chnage handles it via key and value
  const [form, setForm] = useState({
    name: "",
    description: "",
    chapters: 1,
    includeVideo: false,
    difficulty: "beginner",
    categories: "",
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {

    const result= await axios.post("/api/generate-course", form);
   
    //axios stores data object inside result.data rest all are header, status etc
//could use id as well
    router.push("/workspace/course-edit/"+ result.data.cid);

  };



return (
  <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
    
    <div className="w-full max-w-xl 
      bg-white 
      border border-gray-200 
      rounded-2xl 
      p-6 space-y-5 
      shadow-2xl
    ">
      
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-gray-900">
          Make a course using AI
        </h2>
        <p className="text-sm text-gray-500">
          Describe your course and let AI generate it.
        </p>
      </div>

      {/* Inputs */}
      <input
        placeholder="Course name"
        className="w-full p-3 rounded-xl 
        bg-gray-50 
        border border-gray-200 
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400"
        onChange={(e) => handleChange("name", e.target.value)}
      />

      <textarea
        placeholder="Course description"
        className="w-full p-3 rounded-xl 
        bg-gray-50 
        border border-gray-200 
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400"
        onChange={(e) => handleChange("description", e.target.value)}
      />

      <input
        type="number"
        min={1}
        placeholder="Number of chapters"
        className="w-full p-3 rounded-xl 
        bg-gray-50 
        border border-gray-200 
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400"
        onChange={(e) => handleChange("chapters", e.target.value)}
      />

      <select
        className="w-full p-3 rounded-xl 
        bg-gray-50 
        border border-gray-200 
        text-gray-900
        focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400"
        onChange={(e) => handleChange("difficulty", e.target.value)}
      >
        <option value="beginner">Beginner</option>
        <option value="intermediate">Intermediate</option>
        <option value="advanced">Advanced</option>
      </select>

      <input
        placeholder="Categories (comma separated)"
        className="w-full p-3 rounded-xl 
        bg-gray-50 
        border border-gray-200 
        text-gray-900 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400"
        onChange={(e) => handleChange("categories", e.target.value)}
      />

      {/* Buttons */}
      <div className="flex justify-end gap-3 pt-2">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-xl 
          border border-gray-200 
          text-gray-600 
          hover:bg-gray-100 
          transition"
        >
          Cancel
        </button>

        <button
          onClick={handleSubmit}
          className="px-5 py-2 rounded-xl 
          bg-blue-600 
          text-white 
          font-medium
          hover:bg-blue-700 
          transition 
          shadow-md"
        >
          Generate Course
        </button>
      </div>

    </div>
  </div>
);


}