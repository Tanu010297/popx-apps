import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginScreen.css";

function LoginScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    if (formData.email && formData.password) {
      navigate("/account-settings");
    }
  };

  const isDisabled = !formData.email || !formData.password;

  return (
    <div className="screen login-screen">
      <h1 className="screen-title">
        Signin to your<br />PopX account
      </h1>
      <p className="screen-subtitle">
        Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
      </p>

      <div className="login-form">
        <div className="field-group">
          <label className="field-label" htmlFor="email">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="field-input"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className="field-input"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <button
          className="btn-primary login-btn"
          onClick={handleLogin}
          disabled={isDisabled}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default LoginScreen;
