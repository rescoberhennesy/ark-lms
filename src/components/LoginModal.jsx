import { useState } from "react";

function LoginModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className="login-overlay">
      <div className="login-card">
        <button className="login-close" onClick={onClose}> × </button>
        <div className="login-header">
          <img src="/arklogo-removebg-preview.png" alt="ARK Logo" className="login-logo" />
          <h2> Welcome Arkadian! </h2>
          <p> Enter your credentials to access your dashboard. </p>
        </div>

        <div className="login-form">
          <label> User ID </label>
          <input type="text" placeholder="" />
          <label> Password </label>
          <input type="password" placeholder="" />
          <div className="login-forgot">
            <a href="#"> Forgot password? </a>
          </div>
          
          <button className="login-btn"> Log in </button>
        </div>
      </div>
    </div>
  );
}
export default LoginModal;