import React from "react";
import "./UserCard.css";

const UserCard = (props) => {
  return (
    <div className="user-container" style={props.style}>
      <p id="user-name">{props.name}</p>
      <img src={props.img} alt={props.name} id="user-img" />
      <p id="user-desc">{props.proff}</p>
    </div>
  );
};

export default UserCard;
