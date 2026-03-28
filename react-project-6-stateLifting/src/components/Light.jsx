import React from "react";

function Light({ color, activeColor, setActiveColor }) {
  return (
    <div
      onClick={() => setActiveColor(color)}
      style={{
        height: "50px",
        width: "50px",
        borderRadius: "50%",
        margin: "10px",
        border: "3px solid black",
        backgroundColor: activeColor === color ? color : "white",
      }}
    ></div>
  );
}

export default Light;
