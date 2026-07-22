import React, { createContext, useState } from "react";
import ChildA from "./components/ChildA";
import "./App.css";

const ThemeContext = createContext();

const Theme = () => {
  const [theme, setTheme] = useState("light");
  return (
    <div>
      {/*Passing multiple values using 2 brackets that is passing as object*/}
      <ThemeContext.Provider value={{ theme: theme, setTheme: setTheme }}>
        <div
          className="container"
          style={{ backgroundColor: theme === "light" ? "beige" : "black" }}
        >
          <ChildA></ChildA>
        </div>
      </ThemeContext.Provider>
    </div>
  );
};

export { ThemeContext };
export default Theme;
