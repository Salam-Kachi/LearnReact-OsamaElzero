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
          <CourseCard {...courses[0]} />
          <CourseCard {...courses[1]} />
          <CourseCard {...courses[2]} />
          <CourseCard {...courses[3]} />
        </div>
      </main>
      <Footer />
    </>
  );
}
export default App;
