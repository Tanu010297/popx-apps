import React from "react";
import "./AccountSettingsScreen.css";

function AccountSettingsScreen() {
  return (
    <div className="settings-screen">

      {/* ── Top header bar ── */}
      <div className="settings-header">
        <h2 className="settings-heading">Account Settings</h2>
      </div>

      {/* ── Profile row ── */}
      <div className="profile-section">
        <div className="avatar-wrapper">
          <img
            src="https://i.pravatar.cc/80?img=47"
            alt="User Avatar"
            className="avatar-img"
          />
          <button className="camera-btn" aria-label="Change profile photo">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <path
                d="M23 19C23 19.53 22.79 20.04 22.41 20.41C22.04 20.79 21.53 21
                   21 21H3C2.47 21 1.96 20.79 1.59 20.41C1.21 20.04 1 19.53 1
                   19V8C1 7.47 1.21 6.96 1.59 6.59C1.96 6.21 2.47 6 3 6H7L9
                   3H15L17 6H21C21.53 6 22.04 6.21 22.41 6.59C22.79 6.96 23
                   7.47 23 8V19Z"
                stroke="white" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"
              />
              <circle cx="12" cy="13" r="4"
                stroke="white" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className="profile-info">
          <p className="profile-name">Marry Doe</p>
          <p className="profile-email">Marry@Gmail.Com</p>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="divider" />

      {/* ── Bio ── */}
      <div className="bio-section">
        <p className="bio-text">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>
      </div>

    </div>
  );
}

export default AccountSettingsScreen;
