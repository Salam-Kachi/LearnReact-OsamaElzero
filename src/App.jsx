import "./App.css";
import CourseCard from "./componenets/layout/CourseCard";
import Header from "./componenets/layout/Header";
import Footer from "./componenets/layout/Footer";
import courses from "./data/courses";
import Stat from "./componenets/CoursesStat";
import Counter from "./componenets/Counter";

function App() {
  // const isSpecialCourse = courses.filter((course) => course.isSpecial);
  // const freeCourses = courses.filter((course) => course.price === 0);
  // const notFreeCourses = courses.filter((course) => course.price > 0);
  // const bigCourses = courses.filter((course) => course.lessons > 100);
  return (
    <>
      <Header />
      <main>
        <Stat courses={courses} />
        <div className="courses" id="courses">
          {courses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
          <Counter />
        </div>
      </main>
      <Footer />
    </>
  );
}
export default App;
