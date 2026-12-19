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
        <h3>{title}</h3>
        <p className="lessons-count">
          {lessons === undefined ? "No Lessons" : `Lessons Count : ${lessons}`}
        </p>
        <div className="info">
          {price === 0 ? (
            <span className="free">Free</span>
          ) : (
            <span>{price} EGP</span>
          )}
          <span>
            {challanges === "Yes" ? "Has Challanges" : "No Challanges"}
          </span>
        </div>
        {isSpecial && <span className="special">Special</span>}
      </div>
    </>
  );
}
export default CourseCard;
