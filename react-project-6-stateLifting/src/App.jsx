import React from "react";
import Card from "./components/Card.jsx";
import { useState } from "react";
import Red from "./components/Red.jsx";
import Yellow from "./components/Yellow.jsx";
import Green from "./components/Green.jsx";
import "./App.css";
import Light from "./components/Light.jsx";

function App() {
  // creating state
  // manage state
  // change state
  // Passing state to every child for sync

  const [name, setName] = useState("");

  const [activeColor, setActiveColor] = useState(null);
  const handleActive = (color) => {
    setActiveColor(color.toLowerCase());
  };
  return (
    // <div>
    //   <Card title="Card1" name={name} setName={setName}></Card>
    //   <Card title="Card2" name={name} setName={setName}></Card>
    //   <p>This is from App.jsx : {name}</p>
    // </div>

    <div className="container">
      {/* <Red isActive={activeColor === "red"} handleActive={handleActive} />
      <Yellow isActive={activeColor === "yellow"} handleActive={handleActive} />
      <Green isActive={activeColor === "green"} handleActive={handleActive} /> */}
      <Light
        color="red"
        activeColor={activeColor}
        setActiveColor={setActiveColor}
      />
      <Light
        color="yellow"
        activeColor={activeColor}
        setActiveColor={setActiveColor}
      />
      <Light
        color="green"
        activeColor={activeColor}
        setActiveColor={setActiveColor}
      />
    </div>
  );
}

export default App;
