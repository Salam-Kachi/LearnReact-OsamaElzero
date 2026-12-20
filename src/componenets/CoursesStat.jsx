import "../App.css";
function Stat({ courses }) {
  const totalCourses = courses.length;
  const freeCourses = courses.filter((course) => {
    return course.price === 0;
  }).length;
  const specialCourses = courses.filter((course) => {
    return course.isSpecial;
  }).length;

  return (
    <div className="courses-stat">
      <div className="stat">
        <p className="count">{totalCourses}</p>
        <span>Total Courses</span>
      </div>
      <div className="stat">
        <p className="count">{freeCourses}</p>
        <span>Free Courses</span>
      </div>
      <div className="stat">
        <p className="count">{specialCourses}</p>
        <span>Special Courses</span>
      </div>
    </div>
  );
}

export default Stat;
