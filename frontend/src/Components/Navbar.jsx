import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>Quiz</h2>
      </div>

      <div className="nav-links">
        <Link to="/login">Login</Link>
        <Link to="/register">
          <button className="btn btn-primary btn-sm">Get Started</button>
        </Link>
      </div>

      <div className="menu" onClick={() => setOpen((prev) => !prev)}>
        {open ? <FiX /> : <FiMenu />}
      </div>

      {open && (
        <div className="mobile-nav">
          <Link to="/login" onClick={() => setOpen(false)}>
            Login
          </Link>
          <Link
            to="/register"
            className="mobile-cta"
            onClick={() => setOpen(false)}
          >
            <button className="btn btn-primary" style={{ width: "100%" }}>
              Get Started
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
