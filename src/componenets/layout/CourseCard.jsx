import { useState } from "react";
import "./course-card.css";

function CourseCard({
  id,
  title,
  lessons,
  price = 0,
  challanges,
  description,
  isSpecial = false,
  children,
}) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <>
      <div className="course-card" id={`card-${id}`}>
        <h3>{title}</h3>
        <p className="lessons-count">
          {lessons === undefined ? "No Lessons" : `Lessons Count : ${lessons}`}
        </p>
        <div className="info">
          <span>
            {challanges === "Yes" ? "Has Challanges" : "No Challanges"}
          </span>
          {price === 0 ? (
            <span className="free">Free</span>
          ) : (
            <span>{price} EGP</span>
          )}
        </div>
        {isSpecial && <span className="special">Special</span>}

        {description && (
          <button
            className="btn-description"
            type="button"
            onClick={() => setIsVisible(!isVisible)}
          >
            {isVisible ? "Hide Description" : "Show Description"}
          </button>
        )}
        {isVisible && <p>{description}</p>}
        {children}
      </div>
    </>
  );
}
export default CourseCard;
