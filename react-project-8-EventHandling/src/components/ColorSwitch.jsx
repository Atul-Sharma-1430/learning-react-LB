import React, { useState } from "react";

const ColorSwitch = (props) => {
  const [btnColor, setBtnColor] = useState();

  const changeBtnColor = () => {
    // yaha pe onChangeColor kuch return nhi kr rha tha isliye color me koi value nhi aa rhi thi toh isliye handleChangeColor function me jaake humey color ko return krwana pda
    const color = props.onChangeColor();
    setBtnColor(color);
  };

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        changeBtnColor();
      }}
      style={{
        backgroundColor: btnColor,
        padding: "5px",
        borderRadius: "5px",
        border: "2px solid black",
      }}
    >
      Change the Color
    </button>
  );
};

export default ColorSwitch;
