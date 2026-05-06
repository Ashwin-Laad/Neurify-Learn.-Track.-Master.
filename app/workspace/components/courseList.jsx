"use client";

import { useEffect } from "react";
import axios from "axios";
import { useUser } from "@clerk/nextjs";
import { useState } from "react";
import CourseModal from "./course-modal";
import CourseCard from "./courseCard";

export default function CourseList() {
  const [courses, setCourses] = useState([]);
  const [open, setOpen] = useState(false);
  const {user} =useUser();

  //get the courses belonging to the user
  useEffect(()=>{
    getCourse();
  },[user])

  async function getCourse(){
    const result= await axios.get("/api/course");
  
    setCourses(result.data);
  }

  return (
    <div className="w-full space-y-4">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">My Courses</h2>

        <button
          onClick={() => setOpen(true)}
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm hover:opacity-90 transition"
        >
          Create Course
        </button>
      </div>

      {/* Empty state */}
      {courses.length === 0 ? (
        <div className="p-6 border border-border rounded-xl bg-card text-muted-foreground text-sm">
          No courses available.
        </div>
      ) : (
        <div className="grid gap-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="p-4 rounded-xl border border-border bg-card"
            >
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {open && <CourseModal onClose={() => setOpen(false)} />}
    </div>
  );
}