import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { initMotion } from "./motion/init";
import App from "./App";

initMotion();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
