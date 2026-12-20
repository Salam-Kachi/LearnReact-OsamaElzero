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
        {totalCourses}
        <span>Total Courses</span>
      </div>
      <div className="stat">
        {freeCourses}
        <span>Free Courses</span>
      </div>
      <div className="stat">
        {specialCourses}
        <span>Special Courses</span>
      </div>
    </div>
  );
}

export default Stat;
