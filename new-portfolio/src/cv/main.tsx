import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/space-grotesk/latin-400.css";
import "@fontsource/space-grotesk/latin-600.css";
import "@fontsource/space-grotesk/latin-700.css";
import "./cv.css";
import { CvPage } from "./CvPage";

createRoot(document.getElementById("cv-root")!).render(
  <StrictMode>
    <CvPage />
  </StrictMode>,
);
