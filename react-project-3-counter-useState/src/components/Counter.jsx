import React, { useState } from "react";
import "./Counter.css";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <p id="para">
        Your have Clicket <span id="count">{count}</span> times
      </p>
      <button
        id="btn"
        onClick={(e) => {
          setCount(count + 1);
          // e.target.style.backgroundColor = "blue";
        }}
      >
        Click me
      </button>
    </div>
  );
};

export default Counter;
