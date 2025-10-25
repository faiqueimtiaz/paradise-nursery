import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux"; // This line is already correct, no change needed for the module import.
import { store } from "./store";
import App from "./App";
import "./App.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
