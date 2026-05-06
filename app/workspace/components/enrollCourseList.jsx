"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import EnrollCourseListCard from "./enrollCourseListCard";

export default function EnrollCourseList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getEnrolledCourses() {
    try {
      setLoading(true);
      const result = await axios.get("/api/enroll-course");
      setData(result.data);
    } catch (err) {
      console.error("Error fetching enrolled courses:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getEnrolledCourses();
  }, []);

  if (loading) {
    return (
      <div className="text-sm text-muted-foreground p-4">
        Loading your courses...
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="p-6 border rounded-xl bg-card text-sm text-muted-foreground">
        No enrolled courses found.
      </div>
    );
  }

  return (
    <div className="space-y-4">

      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-xl font-semibold">
          Continue Learning
        </h2>
        <p className="text-sm text-muted-foreground">
          Pick up where you left off in your enrolled courses
        </p>
      </div>

      {/* List */}
      <div className="grid gap-3">
        {data.map((item, index) => (
          <div
            key={index}
            className="p-4 border rounded-xl bg-card hover:shadow-sm transition"
          >
            <EnrollCourseListCard course={item.courses} />
          </div>
        ))}
      </div>

    </div>
  );
}