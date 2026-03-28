import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  // useNavigate ek React Router hook hai jo navigation function deta hai
  // Iska use karke hum programmatically route change kar sakte hain
  // Example: navigate("/about") se user About page pe redirect ho jaayega
  const navigateToAbout = useNavigate();

  return (
    <div>
      <h1 style={{ padding: "20px" }}>Home Page</h1>

      {/* UseNavigation for redriecting to some other page without reloading */}
      {/* Go to About Page Button */}
      <button
        onClick={() => {
          navigateToAbout("/about");
        }}
      >
        Go to About Page
      </button>
    </div>
  );
};

export default Home;
