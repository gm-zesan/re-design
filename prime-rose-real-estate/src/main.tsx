import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { initMotion } from "./motion/init";
import "./index.css";
import App from "./App";

initMotion();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
