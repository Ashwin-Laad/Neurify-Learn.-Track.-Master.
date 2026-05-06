import { useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function CourseCard({ course }) {
  const [loading, setLoading] = useState(false);

  const enrollToCourse = async () => {
    try {
      setLoading(true);

      const result = await axios.post("/api/enroll-course", {
        courseId: course.cid,
      });

      console.log(result.data);
    } catch (err) {
      console.error("Enroll failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-4 items-start">
      
      {/* Image */}
      <img
        src={course?.imageURL || "https://via.placeholder.com/120"}
        alt={course?.title}
        className="w-24 h-24 rounded-lg object-cover border"
      />

      {/* Content */}
      <div className="flex-1 space-y-1">
        
        <h3 className="text-base font-semibold line-clamp-1">
          {course?.title}
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-2">
          {course?.description}
        </p>

        {/* Meta info */}
        <div className="flex gap-3 text-xs text-muted-foreground mt-1">
          <span>📚 {course?.chapters || 0} chapters</span>
          <span>🔥 {course?.difficulty || "Beginner"}</span>
        </div>

        {/* Button */}
        {!course?.courseContent ? (
          <Link href={"/workspace/course-edit/" + course?.cid}>
            <button className="mt-2 px-3 py-1.5 text-sm rounded-md bg-primary text-primary-foreground hover:opacity-90 transition">
              Generate Course Content
            </button>
          </Link>
        ) : (
          <button
            onClick={enrollToCourse}
            disabled={loading}
            className="mt-2 px-3 py-1.5 text-sm rounded-md bg-primary text-primary-foreground hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Enrolling..." : "Enroll to course"}
          </button>
        )}
      </div>
    </div>
  );
}