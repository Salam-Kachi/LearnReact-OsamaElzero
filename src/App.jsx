import "./App.css";
import CourseCard from "./componenets/layout/CourseCard";
import Header from "./componenets/layout/Header";
import Footer from "./componenets/layout/Footer";
import courses from "./data/courses";

function App() {
  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          {courses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
export default App;
