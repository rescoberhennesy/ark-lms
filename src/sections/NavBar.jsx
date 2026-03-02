import { useState } from "react";
import LoginModal from "../components/LoginModal";

function NavBar() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <header className="nav-wrap">
        <div className="nav-inner">

          <div className="nav-left">
            <img
              src="/arklogo-removebg-preview.png"
              alt=""
              className="nav-logo"
            />
            <div className="nav-title">
              ARK Technological Institute Education System Inc.
            </div>
          </div>

          <div className="nav-right">
            <a href="#" className="nav-link"><strong>Helpdesk</strong></a>
            <a href="#" className="nav-link"><strong>FAQ</strong></a>
            <button 
              className="nav-login-btn"
              onClick={() => setShowLogin(true)}
            >
              Log in
            </button>
          </div>

        </div>
      </header>

      <LoginModal 
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
      />
    </>
  );
}

export default NavBar;