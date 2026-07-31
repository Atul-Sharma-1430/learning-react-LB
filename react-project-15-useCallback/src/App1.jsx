import React from "react";
import ExpensiveComp from "./components/ExpensiveComp";

// This is to understand how we can handle the Expensive Operations using useCallback
const App1 = () => {
  return (
    <div>
      <ExpensiveComp></ExpensiveComp>
    </div>
  );
};

export default App1;
