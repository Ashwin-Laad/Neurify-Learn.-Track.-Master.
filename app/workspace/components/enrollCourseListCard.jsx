
import  Link from "next/link";
export default function EnrollCourseListCard({ course, enrollment }) {


  const totalChapters = course?.chapters || 0; //chapters is of integer type 
  const completed = enrollment?.completedChapters?.length || 0; //completedChapters is of type json

  const progress =
    totalChapters > 0 ? (completed / totalChapters) * 100 : 0;

  return (
    <div className="flex gap-4 items-start">

      {/* Image */}
      <img
        src={course?.imageURL || "https://via.placeholder.com/120"}
        alt={course?.title}
        className="w-24 h-24 rounded-lg object-cover border"
      />

      {/* Content */}
      <div className="flex-1 space-y-2">

        <h3 className="text-base font-semibold line-clamp-1">
          {course?.title}
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-2">
          {course?.description}
        </p>

        {/* Meta */}
        <div className="flex gap-3 text-xs text-muted-foreground">
          <span>📚 {totalChapters} chapters</span>
          <span>🔥 {course?.difficulty || "Beginner"}</span>
        </div>


        {/* Button */}

        <Link href={"/workspace/view-course/"+course.cid}>
        <button
       
          className="mt-1 px-3 py-1.5 text-sm rounded-md bg-primary text-primary-foreground hover:opacity-90 transition disabled:opacity-50"
        >
          Continue Learning
        </button>
        </Link>

      </div>
    </div>
  );
}