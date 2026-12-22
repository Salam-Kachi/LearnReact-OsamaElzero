import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div>
      {/* {isVisible ? <p>Counter : {count}</p> : null} */}
      {isVisible && <p>Counter : {count}</p>}
      <button type="button" onClick={() => setCount(count + 1)}>
        Increase
      </button>
      <button type="button" onClick={() => setCount(count - 1)}>
        Decrease
      </button>

      {/* <button type="button" onClick={() => setIsVisible(true)}>
        Show
      </button>
      <button type="button" onClick={() => setIsVisible(false)}>
        Hide
      </button> */}
      <button type="button" onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Hide" : "Show"}
      </button>
    </div>
  );
}
export default Counter;
