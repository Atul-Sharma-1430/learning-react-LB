import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  let normalVar = 0; // Aise normal variable create krenge toh jab bhi rerender hoga vo pichli waali value ko bhool jaayega...

  let useRefVar = useRef(0); // useRef variable // useRef does not cause re-render

  const handleIncrement = () => {
    normalVar = normalVar + 1;
    console.log("Normal variable: ", normalVar); // ...Hence after every re-render the value gets lost and default value gets stored in it again hence it prints 1 everytime

    useRefVar.current = useRefVar.current + 1;
    console.log("UseRef variable: ", useRefVar.current); // Here For every render the last value will not get lost hence it will print like 1 2 3 4 ...

    setCount(count + 1);
  };

  // Case 2 Starts
  let btnRef = useRef(); // Created a reference of button 1 so that we can change its color using the 2nd button. In Normal js we would have used getElementById but here we can simply create its reference and using that we can change it

  // Jab bhi 2nd button pe click hoga tab vo changeColor function ke paas aayega and then btnRef jo hai vo 1st button ko point krega and then uski value change kr dega
  const changeColor = () => {
    const color = getRGB();
    btnRef.current.style.backgroundColor = `rgb(${color.red}, ${color.green}, ${color.blue})`;
  };

  const getRGB = () => {
    let red = Math.round(Math.random() * 255);
    let green = Math.round(Math.random() * 255);
    let blue = Math.round(Math.random() * 255);

    return { red, green, blue };
  };

  // Runs on every render when count changes
  useEffect(() => {
    console.log("re-rendered again");
  });

  return (
    <>
      {/* UseCase 1 : Persisting the value of a variable across re-render */}
      <div>
        {/* /Linked the button with btnRef using ref */}
        <button onClick={() => handleIncrement()} ref={btnRef}>
          Increment
        </button>
        <div>Count: {count}</div>
      </div>

      {/* UseCase 2 : Manupulating or accessing the other DOM elements using a any other element*/}
      <button onClick={changeColor}>
        Click To Change Color of First Button
      </button>
    </>
  );
}

export default App;
