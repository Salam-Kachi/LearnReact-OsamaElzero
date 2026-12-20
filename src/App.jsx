import "./App.css";
import CourseCard from "./componenets/layout/CourseCard";
import Header from "./componenets/layout/Header";
import Footer from "./componenets/layout/Footer";
import courses from "./data/courses";

function App() {
  const isSpecialCourse = courses.filter((course) => course.isSpecial);
  const freeCourses = courses.filter((course) => course.price === 0);
  const notFreeCourses = courses.filter((course) => course.price > 0);
  const bigCourses = courses.filter((course) => course.lessons > 100);
  console.log(bigCourses);
  return (
    <>
      <Header />
      <main>
        {bigCourses.length > 0 ? (
          <div className="courses" id="courses">
            {bigCourses.map((course) => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>
        ) : (
          <p>No big courses available.</p>
        )}
      </main>
      <Footer />
    </>
  );
}
export default App;
