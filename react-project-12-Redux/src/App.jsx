import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import {
  decrement,
  increment,
  reset,
  incrementByAmount,
  decrementByAmount,
} from "./features/counter/counterSlice";
import { useState } from "react";

function App() {
  // to get the data from slice we use useSelector hook
  const count = useSelector((state) => state.counter.value);

  // Jab bhi kuch dispatch karwana hota hai us time is hook ka use krte hain
  const disPatch = useDispatch();

  function handleIncrementCLick() {
    disPatch(increment());
  }

  function handleDecrementClick() {
    disPatch(decrement());
  }

  function handleResetClick() {
    disPatch(reset());
  }

  const [amount, setAmount] = useState();
  function handleIncrementByAmount() {
    disPatch(incrementByAmount(parseInt(amount)));
  }

  function handleDecrementByAmount() {
    disPatch(decrementByAmount(parseInt(amount)));
  }
  // Jab bhi + ya - ya reset Button click hoga toh onClick event trigger hoga and vo handleIncrementClick ke paas jaayega and vo ek event dispatch krega jisme vo increment function ko call karega jo ki store me rakha hai and vo jaake count ki value increment kr dega and then hum uper count variable se vo value ko acces kr lenge
  return (
    <div>
      <p className="count">Count: {count}</p>
      <div className="btnContainer">
        <button onClick={handleIncrementCLick}>+</button>
        <button onClick={handleResetClick}>Reset</button>
        <button onClick={handleDecrementClick}>-</button>
      </div>
      <br />
      <div className="inputContainer">
        <input
          type="number"
          value={amount}
          placeholder="Enter Amount"
          onChange={(event) => setAmount(event.target.value)}
        />
        <div className="btnContainer" style={{ border: "none", padding: "0" }}>
          <button onClick={handleIncrementByAmount} style={{ width: "80px" }}>
            Increment
          </button>
          <button onClick={handleDecrementByAmount} style={{ width: "80px" }}>
            Decrement
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
