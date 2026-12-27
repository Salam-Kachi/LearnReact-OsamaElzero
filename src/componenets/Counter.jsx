import { useState } from "react";
import "./counter.css";

function Counter() {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="counter-main">
      <div className="counter">
        {isVisible && <div className="counter-label">Counter : {count}</div>}
        <div className="btn-counter">
          <button className="counterIncrease" type="button" onClick={() => setCount(count + 1)}>
            Increase
          </button>
          <button className="counterDecrease" type="button" onClick={() => setCount(count - 1)}>
            Decrease
          </button>
          <button className="btnShow" type="button" onClick={() => setIsVisible(!isVisible)}>
            {isVisible ? "Hide" : "Show"}
          </button>
        </div>
      </div>
    </div>
  );
}
export default Counter;
