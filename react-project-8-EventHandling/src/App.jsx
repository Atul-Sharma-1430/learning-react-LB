import React, { useState } from "react";
import ColorChanger from "./ColorChanger.jsx";

const App = () => {
  const handleClick = () => {
    alert("I am Clicked");
  };

  const handleMouseOver = () => {
    alert("Hovered on Para");
  };

  const handleInputChange = (e) => {
    console.log(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault(); //prevents default behavious like reloading and sending req to server

    alert("Form Submitted");
  };

  // Color Changer

  return (
    <>
      {/* <p onMouseOver={handleMouseOver} style={{ border: "1px solid black" }}>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
      </p>
      <button onClick={handleClick}>Click me</button> */}

      {/* <form onSubmit={handleSubmit}>
        <input type="text" onChange={(e) => handleInputChange(e)} />
        <button type="submit">Submit</button>
      </form> */}

      {/* Tricky Question */}
      {/* Aise likhenge toh ye immediate invoke ho jaayega bina button click kiye */}
      {/* <button onClick={alert("Immediate Invokation")}>Click me</button> */}

      {/* Isliye aise Likhenge ek function ke form me taaki function ka reference pass ho warna imeediate invoke ho jaayega*/}
      {/* <button onClick={() => alert("Button Clicked")}>Click me</button> */}

      <ColorChanger></ColorChanger>
    </>
  );
};

export default App;
