import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CreateAccountScreen.css";

function CreateAccountScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    password: "",
    companyName: "",
    isAgency: "yes",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (formData.fullName && formData.phoneNumber && formData.email && formData.password) {
      navigate("/account-settings");
    }
  };

  const isDisabled =
    !formData.fullName || !formData.phoneNumber || !formData.email || !formData.password;

  return (
    <div className="screen create-screen">
      <h1 className="screen-title">
        Create your<br />PopX account
      </h1>

      <div className="create-form">
        <div className="field-group">
          <label className="field-label" htmlFor="fullName">
            Full Name<span className="required">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            className="field-input"
            placeholder="Marry Doe"
            value={formData.fullName}
            onChange={handleChange}
          />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="phoneNumber">
            Phone number<span className="required">*</span>
          </label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            className="field-input"
            placeholder="Marry Doe"
            value={formData.phoneNumber}
            onChange={handleChange}
          />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="email">
            Email address<span className="required">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="field-input"
            placeholder="Marry Doe"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="password">
            Password <span className="required">*</span>
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className="field-input"
            placeholder="Marry Doe"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="companyName">
            Company name
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            className="field-input"
            placeholder="Marry Doe"
            value={formData.companyName}
            onChange={handleChange}
          />
        </div>

        <div className="field-group">
          <label className="field-label">
            Are you an Agency?<span className="required">*</span>
          </label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="isAgency"
                value="yes"
                checked={formData.isAgency === "yes"}
                onChange={handleChange}
              />
              Yes
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="isAgency"
                value="no"
                checked={formData.isAgency === "no"}
                onChange={handleChange}
              />
              No
            </label>
          </div>
        </div>

        <div className="create-btn-wrapper">
          <button
            className="btn-primary"
            onClick={handleSubmit}
            disabled={isDisabled}
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateAccountScreen;
