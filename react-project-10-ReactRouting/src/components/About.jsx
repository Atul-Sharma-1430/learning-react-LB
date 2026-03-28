import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigateToDashBoard = useNavigate();
  return (
    <div>
      <h1 style={{ padding: "20px" }}>About page</h1>
      
      {/* Go to DashBoard Button */}
      <button
        onClick={() => {
          navigateToDashBoard("/dashboard");
        }}
      >
        Go to DashBoard page
      </button>
    </div>
  );
};

export default About;
