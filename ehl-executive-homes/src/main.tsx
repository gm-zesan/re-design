import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { initMotion } from "./motion/init";
import App from "./App";
import "./index.css";

initMotion();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
