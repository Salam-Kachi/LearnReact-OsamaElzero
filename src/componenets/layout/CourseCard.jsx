import "./course-card.css";

function CourseCard({
  title,
  lessons,
  price = 0,
  challanges,
  isSpecial = false,
}) {
  return (
    <>
      <div className="course-card">
        <h1>Course Name is: {title}</h1>
        <h3>
          {" "}
          {lessons === undefined
            ? "This Course Has No Lessons"
            : `Course Lessons Number is : ${lessons}`}
        </h3>
        <p className="price">{price === 0 ? "Free" : `${price} EGP`}</p>
        <p>{challanges === "Yes" ? "Has Challanges" : "No Challanges"}</p>
        {isSpecial && <span className="special">Special</span>}
      </div>
    </>
  );
}
export default CourseCard;
