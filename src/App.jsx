import "./App.css";
import CourseCard from "./componenets/layout/CourseCard";
import Header from "./componenets/layout/Header";
import Footer from "./componenets/layout/Footer";
import courses from "./data/courses";

function App() {
  const isSpecialCourse = courses.filter((course) => course.isSpecial);
  const freeCourses = courses.filter((course) => course.price === 0);
  const notFreeCourses = courses.filter((course) => course.price > 0);
  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          {notFreeCourses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
export default App;
