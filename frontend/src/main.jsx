import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/index.css";
import "./styles/utilities.css";
import "./styles/buttons.css";
import "./styles/form.css";
import "./styles/cards.css";
import "./styles/navbar.css";
import "./styles/dashboard.css";
import "./styles/quiz.css";
import "./styles/result.css";
import "./styles/profile.css";
import "./styles/leaderboard.css";
import "./styles/admin.css";
import "./styles/tables.css";
import "./styles/animations.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);