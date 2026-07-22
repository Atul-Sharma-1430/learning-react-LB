import { useMemo, useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState("");

  // We made loop run 1000000 times to make this task expensive just to understand
  function expensiveTask(num) {
    for (let i = 0; i <= 80000; i++) {
      console.log(i);
    }

    return Number(num) * 10;
  }

  // Normally
  //  let newVal = expensiveTask(input);

  // Syntax
  // first representc the function which does the task
  // second if the dependency or input on which the function will work
  // useMemo(() => first, [second]);

  // Jab bhi input (dependency) change hoga tabhi expensiveTask() dobara call hoga.
  // Agar component kisi aur reason se re-render hua (jaise count change hua)
  // aur input same raha, to expensiveTask() dobara nahi chalega.
  // React cached value return kar dega, isliye time bachega.
  let newVal = useMemo(() => expensiveTask(input), [input]);

  // Agar dependency me count rakhenge to har button click par count change hoga.
  // Isliye expensiveTask() har click par dobara chalega.
  // Is wajah se re-render slow lagega kyunki loop har baar execute hoga.
  // Lekin agar dependency input hai aur input change nahi hua,
  // to count update hote hi component re-render hoga,
  // lekin expensiveTask() nahi chalega.
  // Isliye UI jaldi update hogi.
  // let newVal2 = useMemo(() => expensiveTask(count), [count]);

  return (
    <>
      <div>Counter: {count}</div>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Increment
      </button>
      <br />

      <input
        type="number"
        placeholder="Enter the number"
        value={input} // Value input variable me de rhe hain
        onChange={(event) => {
          setInput(event.target.value); // Jab bhi value change hogi tab vo value hum setInput me de denge.
        }}
      />

      {/* Abhi jab bhi increment button pe click hoga tab hamesha count badhne se poora comp rerender hoga and expensiveFuntion bhi baar baar call hoga jis wajah se count ki new value re render hone me hamesha thoda time lagega cz loop poora firse run hoga and jaisehi loop khtm hoga turant uske baad new value screen pe rerender hogi*/}
      <h1>newVal : {newVal}</h1>
    </>
  );
}

export default App;
