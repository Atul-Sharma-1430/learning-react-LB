import React, { useState } from "react";
import Card from "./components/Card.jsx";
import Button from "./components/Button.jsx";

const App = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };
  return (
    // <div>
    //   <Card name="Atul Sharma">
    //     {/* Childrens */}
    //     <p>Hello From me</p>
    //     <p>
    //       Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi,
    //       deleniti.
    //     </p>
    //     <p>Lorem ipsum dolor sit amet.</p>
    //   </Card>

    //   <Card children="I am a Children but i will be overriden by the inner children tags if there is any other children tag inside me">
    //     <p>
    //       Hello mai inner children hu jo prop ke children ko override kr rha hu
    //     </p>
    //   </Card>
    // </div>
    <div>
      <Button manageClick = {handleClick} count = {count} text = "Click on me"></Button>
    </div>
  );
};

export default App;
