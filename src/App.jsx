import "./App.css";
import CourseCard from "./componenets/layout/CourseCard";
import Header from "./componenets/layout/Header";
import Footer from "./componenets/layout/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <div className="courses" id="courses">
          <CourseCard
            title="HTML"
            lessons={30}
            price={100}
            challanges="Yes"
            isSpecial={true}
          />
          <CourseCard
            title="CSS"
            lessons={44}
            price={200}
            challanges="No"
            isSpecial={true}
          />
          <CourseCard title="JS" lessons={50} price={300} challanges="Yes" />
          <CourseCard title="Reactjs" lessons={60} price={400} />
        </div>
      </main>
      <Footer />
    </>
  );
}
export default App;
