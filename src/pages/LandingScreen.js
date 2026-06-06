import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingScreen.css";

function LandingScreen() {
  const navigate = useNavigate();

  return (
    <div className="screen landing-screen">
      <div className="landing-content">
        <h1 className="screen-title">Welcome to PopX</h1>
        <p className="screen-subtitle">
          Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
        </p>
      </div>

      <div className="landing-actions">
        <button
          className="btn-primary"
          onClick={() => navigate("/create-account")}
        >
          Create your PopX account
        </button>
        <button
          className="btn-secondary landing-login-btn"
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default LandingScreen;
