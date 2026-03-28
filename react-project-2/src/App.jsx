import React from "react";
import UserCard from "./components/UserCard";
import "./App.css";
import atul1 from "./assets/atul1.jpg";
import hero from "./assets/hero.png";
import react from "./assets/react.svg";

function App() {
  return (
    <div className="container">
      <UserCard name="Atul Sharma" proff="Software Engineer" img = {atul1} style = {{"border-radius" : "10px"}}></UserCard>
      <UserCard name="Aditya Sharma" proff="Data Engineer" img = {hero} style = {{"border-radius" : "20px"}}></UserCard>
      <UserCard name="Anshu Sharma" proff="Editor" img = {react} style = {{"border-radius" : "30px"}}></UserCard>
    </div>
  );
}
  
export default App;
