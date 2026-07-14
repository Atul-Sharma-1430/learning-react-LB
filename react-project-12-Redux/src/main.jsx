import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

import { Provider } from "react-redux";
import { store } from "./redux/store.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Isko Provider me isliye daale taaki app ke andr jo bhi components store ki cheezo ko acces kr paaye ie. store is accessible over entire application */}
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
