import React from "react";
import "./Yellow.css";

export default function Yellow(props) {
  return (
    <div
      className="yellow"
      style={{
        backgroundColor: props.isActive ? "yellow" : "White",
      }}
      onClick={() => {
        props.handleActive("Yellow");
      }}
    ></div>
  );
}
