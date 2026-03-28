import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import DashBoard from "./components/DashBoard.jsx";
import Navbar from "./components/Navbar.jsx";
import ParamComp from "./components/ParamComp.jsx";
import Courses from "./components/Courses.jsx";
import Report from "./components/Report.jsx";
import Test from "./components/Test.jsx";
import "./App.css";

// Router banaye ki kaunse path pe kausan page pe jaana hai vo
const myRouter = createBrowserRouter([
  // Home Page
  {
    path: "/", // This is for Home Page
    element: (
      <div>
        <Navbar />
        <Home />
      </div>
    ),
  },

  // About Page
  {
    path: "/about",
    element: (
      <div>
        <Navbar />
        <About />
      </div>
    ),
  },

  // DashBoard Page
  {
    path: "/dashboard",
    element: (
      <div>
        <Navbar />
        <DashBoard />
      </div>
    ),
    // NestedRouting
    children: [
      {
        path: "courses",
        element: <Courses />,
      },
      {
        path: "tests",
        element: <Test />,
      },
      {
        path: "reports",
        element: <Report />,
      },
    ],
  },

  // Nested Routing and useParams()
  {
    // isme jab apne url me student ke baad jo bhi data aayega vo as id consider hoga jo hum is case me useParams se leke aa rhe hain toh jab hum uper url me lets suppose http://localhost:5173/student/836910  ye likhe toh id me 836910 aa jaayega which is called as route parameter
    path: "/student/:studId",
    element: (
      <div>
        <Navbar />
        <ParamComp />
      </div>
    ),
  },

  // Handling Error not found pages
  {
    // "*" ek wildcard route hai jo tab match hota hai jab koi bhi defined route match nahi hota
    // Iska use 404 (Page Not Found) handle karne ke liye hota hai
    // Agar user invalid URL dale, toh ye route render hoga instead of default error
    path: "*",
    element: <h1>404 Page Not Found</h1>,
  },
]);

// App Component
const App = () => {
  return (
    <div className="container">
      {/* Ye humey RouterProvider ke andar batana padhta hai ki jab route hoga toh kya run krna hai actual me  */}
      <RouterProvider router={myRouter} />
    </div>
  );
};

export default App;
