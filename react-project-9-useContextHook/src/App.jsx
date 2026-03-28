import ChildA from "./components/ChildA.jsx";
import React, { createContext, useState } from "react";
import Theme from "./Theme.jsx";

// Step 1: Creating Context Assuming Child C is Consumer
const myUserContext = createContext();
// Step 2: Wrap All the child inside a provider means jis bhi child ko hum chahte hai ki ye consumer ban skta hai jab chahe use provider ke andar wrap krna padega using ((<UserContext className="provider"> </UserContext>))
// Step 3: Pass Value
// Step 4: Consumer me jaake value consume krna
const App = () => {
  const [user, setUser] = useState({ name: "Atul" });
  return (
    <>
      {/* Is provider ke andar teeno components aa rhe hain cs sab nested hain toh teeno jab chahe koi bhi use kr skte hain */}
      {/* <myUserContext.Provider className="provider" value={user}>
        <ChildA></ChildA>
      </myUserContext.Provider> */}
      <Theme></Theme>
    </>
  );
};

export default App;
export { myUserContext };

//Prop Drilling = unnecessary props passing through multiple layers
//useContext is one of the main solutions to prop drilling
// isme Parent context bna ke provide kr dega and jisko bhi use (consume) krna hoga bas wahi use krega jisko nhi krna hoga uske pass unnecessary nhi jaayega
// We can use multiple provider also either seperately or nestes
