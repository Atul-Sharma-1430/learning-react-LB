import React, { useState } from "react";
import ColorSwitch from "./components/ColorSwitch.jsx";

const ColorChanger = () => {
  const [clicks, setClicks] = useState(0);
  const [currRGB, setRGB] = useState({ r: 0, g: 0, b: 0 });

  const handleClickOutside = () => {
    setClicks(clicks + 1);
  };

  const getRandomColor = () => {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    setRGB({ r, g, b });
    return `rgb(${r}, ${g}, ${b})`;
  };

  const handleChangeColor = () => {
    const color = getRandomColor();
    let bodyStyle = document.body.style;
    bodyStyle.backgroundColor = color;
    return color;
  };
  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        border: "2px solid black",
        padding: "10px",
        borderRadius: "5px",
        display: "flex",
        justifyContent: "center",
        alighItem: "center",
        flexDirection: "column",
      }}
      onClick={handleClickOutside}
    >
      <ColorSwitch
        onChangeColor={handleChangeColor}
        onClick={handleClickOutside}
      ></ColorSwitch>
      <br />
      <h2>Clicks On page: {clicks}</h2>
      <br />
      <h2>
        RGB: {currRGB.r}, {currRGB.g}, {currRGB.b}
      </h2>
      {/* <h2>RGB: {`(${r}, ${g}, ${b})`}</h2> */}
    </div>
  );
};

export default ColorChanger;
