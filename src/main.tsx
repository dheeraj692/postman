import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "../file.css"; // Tailwind or global styles

// Find the root element in index.html
const rootElement = document.getElementById("root") as HTMLElement;

// Create the React root and render the app
ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
