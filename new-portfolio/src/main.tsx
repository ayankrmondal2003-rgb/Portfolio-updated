import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource/space-grotesk/latin-400.css";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-600.css";
import "@fontsource/space-grotesk/latin-700.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./styles/index.css";
import "./styles/hero.css";
import "./styles/projects.css";
import "./styles/profile.css";
import "./styles/editorial.css";
import "./styles/particles.css";
import "./styles/portraits.css";
import "./styles/redesign.css";
import "./styles/rishi-doors-theme.css";
import "./styles/features.css";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
