import React from "react";
import "./Green.css";

const Green = (props) => {
  return (
    <div
      className="green"
      style={{
        backgroundColor: props.isActive ? "green" : "white",
      }}
      onClick={() => {
        props.handleActive("green");
      }}
    ></div>
  );
};

export default Green;
