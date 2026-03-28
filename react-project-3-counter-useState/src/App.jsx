import { useState } from "react";
import "./App.css";
import Counter from "./components/Counter";
import ColorChange from "./components/ColorChange";

function App() {
  return (
    <>
      <Counter></Counter>
      <ColorChange></ColorChange>
    </>
  );
}

export default App;
