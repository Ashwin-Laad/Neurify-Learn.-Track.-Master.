import CourseList from "./components/courseList";
import EnrollCourseList from "./components/enrollCourseList";
import WelcomeBanner from "./components/welcome";


//add the baner and course content to the page

export default function Page() {
  return (
    <div className="p-6 space-y-6">
      <WelcomeBanner />
      <EnrollCourseList />
      <CourseList />
    </div>
  );
}