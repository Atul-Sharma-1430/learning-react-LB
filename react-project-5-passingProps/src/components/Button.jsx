import React from "react";

function Button({ manageClick, count, text }) {
  return (
    <>
      <h1>Count is {count}</h1>
      <button onClick={manageClick}>{text}</button>
    </>
  );
}

export default Button;
