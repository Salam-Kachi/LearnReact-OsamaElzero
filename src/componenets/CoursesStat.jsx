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
      <div>Total Courses: {totalCourses}</div>
      <div>Free Courses: {freeCourses}</div>
      <div>Special Courses: {specialCourses}</div>
    </div>
  );
}

export default Stat;
