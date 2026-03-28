import React from "react";
import "./Red.css";

function Red(props) {
  return (
    <div
      className="red"
      style={{
        backgroundColor: props.isActive ? "red" : "white",
      }}
      onClick={() => props.handleActive("red")}
    ></div>
  );
}

export default Red;
