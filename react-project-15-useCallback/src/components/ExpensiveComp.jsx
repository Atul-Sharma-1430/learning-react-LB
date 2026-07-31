import React, { useState } from "react";

const ExpensiveComp = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState();

  const expensiveCal = () => {
    console.log("Running Expensive Calculation");

    let result = 0;
    for (let i = 0; i <= 10000; i++) {
      result += i;
    }

    return result;
  };

  return (
    <>
      <div>
        <div>
          <input
            type="text"
            value={text}
            onChange={(event) => {
              setText(event.target.value);
            }}
            placeholder="Type Something"
          />
        </div>

        <p>Expensive Calculationn result: {expensiveCal()}</p>

        <div>
          <button
            onClick={() => {
              setCount(count + 1);
            }}
          >
            Increment
          </button>
          <p>Count : {count}</p>
        </div>
      </div>
    </>
  );
};

export default ExpensiveComp;
