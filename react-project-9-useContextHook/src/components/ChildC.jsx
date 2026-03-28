import React, { useContext } from "react";
import { myUserContext } from "../App.jsx";
import Theme, { ThemeContext } from "../Theme.jsx";

const ChildC = () => {
  // const user = useContext(myUserContext);
  // return <div>{user.name}</div>;

  // isko use krke hi hum ThemeContext ko Destructure kr skte hain
  // Toh humne useContext ka use krke ThemeContext ko destructure kiya and usme se theme and setTheme nikal liye
  const { theme, setTheme } = useContext(ThemeContext);

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("Dark");
    } else {
      setTheme("light");
    } 
  };
  return (
    <div>
      <button onClick={toggleTheme}>Change Theme</button>
    </div>
  );
};

export default ChildC;
