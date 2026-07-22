import React from "react";

// Agar App component ChildComp ko koi custom function prop ke through pass kare,
// to App ke har re-render par woh function dobara create hota hai.
//
// useCallback us function ko memoize karta hai.
// Agar dependencies same hain, to React wahi purana function reuse karta hai
// aur naya function create nahi karta.
//
// React.memo ke saath useCallback unnecessary ChildComp re-renders
// ko avoid karne me help karta hai.
const ChildComp1 = (props) => {
  console.log("Child 1 rerendered again");
  return (
    <div>
      <button
        onClick={() => {
          props.handleClick1();
        }}
      >
        {props.ButtonName}
      </button>
    </div>
  );
};

export default ChildComp1;
