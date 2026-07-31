import { useCallback, useMemo, useState } from "react";
import ChildComp1 from "./components/ChildComp1";
import ChildComp2 from "./components/ChildComp2";
import "./index.css";
import App1 from "./App1";

function App() {
  const [count, setCount] = useState(0);

  // <======================================================================>
  // handleClick1 is a normal function.
  // Whenever App re-renders, a new reference of handleClick1 is created.
  // Even though the function definition is the same, its reference changes on every render.
  // When this function is passed as a prop to ChildComp1,
  // React.memo compares the previous and current function references.
  // Since the references are different, React.memo thinks the prop has changed
  // and re-renders ChildComp1.
  const handleClick1 = () => {
    setCount(count - 1);
  };
  // <======================================================================>

  // <======================================================================>
  // handleClick2 is wrapped inside useCallback.
  // When App re-renders, useCallback checks its dependency array.
  // If the dependencies have not changed, it returns the same function reference
  // instead of creating a new one.
  //
  // When this function is passed as a prop to ChildComp2,
  // React.memo compares the previous and current function references.
  // Since the reference remains the same, React.memo sees that the prop
  // has not changed and skips the unnecessary re-render of ChildComp2.
  //
  // A new function reference is created only when the dependencies change.

  // useCallback(
  //   () => {
  //     first
  //   },
  //   [second],
  // )

  const handleClick2 = useCallback(() => {
    console.log("Call Back Function");

    // If we write setCount(count - 1) with an empty dependency array ([]),
    // useCallback stores the initial value of count (stale closure).
    // So after the first update, it keeps using that old value and
    // the count won't decrease correctly on subsequent clicks.

    // Using the functional update always gives the latest state value.
    // Therefore, the count decreases correctly on every click even
    // though the dependency array is empty.
    setCount((prev) => prev - 1);
  }, []);
  // <======================================================================>

  return (
    <>
      {/* Jab bhi count change hoga, App component re-render hoga.
    By default ChildComp bhi re-render hoga kyunki woh App ka child hai.

    Agar ChildComp ko function prop pass kar rahe hain, to har re-render
    par naya function create hota hai. useCallback us function ko memoize
    karta hai taaki same dependencies hone par wahi function reuse ho.

    React.memo ke saath useCallback unnecessary ChildComp re-renders
    ko avoid karne me help karta hai. */}
      <div>Counter: {count}</div>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <br />
      <br />
      <ChildComp1
        ButtonName={"Decrement using Comp 1 Btn"}
        count={count}
        handleClick1={handleClick1}
      ></ChildComp1>
      <br />
      <br />
      {/* In this case we have just passed the name so until the name is same the child 2 comp will not re render again n again just render for the first time */}
      <ChildComp2
        ButtonName={"Decrement using Comp 2 Btn"}
        // count={count} cause count baar baar change h0ga and comp2 baar baar rerender hoga isliye isey comment just to test callBack
        handleClick2={handleClick2}
      ></ChildComp2>
    </>
  );

//   return (
//     <div>
//       <App1></App1>
//     </div>
//   );
}

export default App;
