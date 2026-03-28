import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div className="link-container">
      <ul>
        {/* Yaha agar hum a tag use krenge toh jab page pe click krenge toh poora page reload hota hai jo humaey nhi chhaiye isliye hum link tag use krenge */}
        {/* <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/dashboard">DashBoard</a>
        </li> */}

        {/* Using Link here to avoid Reload */}
        {/* <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/dashboard">DashBoard</Link>
        </li> */}

        {/* NavLink automatically detects whether the current URL matches its "to" path.
            If it matches, the link becomes active and you can apply styling using the isActive flag. */}

        {/* isActive is an inbuilt boolean provided by NavLink.
            It becomes true when the current route matches the NavLink path,
            allowing us to apply conditional styling (like active class). */}
        <li>
          <NavLink
            to="/"
            // className={(isActive) => (isActive ? "active" : "")}  This will not work cz navlink does not pass class directly it passes the object hence we write in {}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            About
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/dashboard"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            DashBoard
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
