import React from "react";
import { useNavigate, Outlet } from "react-router-dom";

const DashBoard = () => {
  const navigateToHome = useNavigate();

  return (
    <div>
      <h1 style={{ padding: "20px" }}>DashBoard page</h1>

      {/* Go to Home Button */}
      <button
        onClick={() => {
          navigateToHome("/");
        }}
      >
        Go to Home Page
      </button>

      {/* Outlet ek placeholder hai jaha nested routes render hote hain
          jaise /dashboard/courses, /dashboard/tests, etc.
          Parent route ke andar child components yahi show honge */}
      <Outlet />
    </div>
  );
};

export default DashBoard;
