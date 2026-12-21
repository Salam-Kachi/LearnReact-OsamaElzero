import "./course-card.css";

function CourseCard({
  id,
  title,
  lessons,
  price = 0,
  challanges,
  isSpecial = false,
  children,
}) {
  function showEventInfo(event) {
    console.log(typeof event);
    console.log(event.type);
    console.log(event.currentTarget);
    console.log(event.currentTarget.textContent);
    console.log(event.currentTarget.className);
  }

  function cardClicked() {
    console.log("Card Clicked");
  }

  function btnClicked(e) {
    e.stopPropagation();
    console.log("Button Clicked");
  }

  return (
    <>
      <div className="course-card" id={`card-${id}`} onClick={cardClicked}>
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
        <div>
          <button type="button" onClick={btnClicked} className="show">
            Click
          </button>
        </div>
        {children}
      </div>
    </>
  );
}
export default CourseCard;
