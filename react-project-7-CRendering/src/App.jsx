import React from "react";
import LoginButton from "./components/LoginButton.jsx";
import LogoutButton from "./components/LogoutButton.jsx";
import { useState } from "react";

const App = () => {
  const [isLoggedin, setLoggedIn] = useState(true);

  // Method 3 logical operator
  return (
    <div>
      <h1>Welcome</h1>
      <div>
        {(isLoggedin && <LogoutButton />) || <LoginButton />}
        {/* matlab agar logged in hai toh show kro means dono true ho jaayega and component ka true hone ka matlab ki use show kr do else or wala chalega */}
      </div>
    </div>
  );

  // Method 2 conditional operator
  // return <div>{isLoggedin ? <LogoutButton /> : <LoginButton />}</div>;

  // Method 1 if-else
  //   if (isLoggedin) {
  //     return <Logout />;
  //   } else {
  //     return <Login />;
  //   }
};

export default App;
