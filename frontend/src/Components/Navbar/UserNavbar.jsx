import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FiMenu, FiX, FiLogOut } from "react-icons/fi";

function UserNavbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user")) || {};
  const initial = (user.name || "U").charAt(0).toUpperCase();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>Quiz</h2>
      </div>

      <div className="nav-links">
        <NavLink
          to="/dashboard"
          className={({ isActive }) => (isActive ? "active" : undefined)}
        >
          Home
        </NavLink>
        <NavLink
          to="/leaderboard"
          className={({ isActive }) => (isActive ? "active" : undefined)}
        >
          Leaderboard
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) => (isActive ? "active" : undefined)}
        >
          Profile
        </NavLink>
      </div>

      <div className="profile">
        <div className="avatar">{initial}</div>
        <span>{user.name}</span>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="menu" onClick={() => setOpen((prev) => !prev)}>
        {open ? <FiX /> : <FiMenu />}
      </div>

      {open && (
        <div className="mobile-nav">
          <div className="mobile-user-row">
            <div className="avatar">{initial}</div>
            <span>{user.name}</span>
          </div>

          <NavLink
            to="/dashboard"
            className={({ isActive }) => (isActive ? "active" : undefined)}
            onClick={() => setOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/leaderboard"
            className={({ isActive }) => (isActive ? "active" : undefined)}
            onClick={() => setOpen(false)}
          >
            Leaderboard
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) => (isActive ? "active" : undefined)}
            onClick={() => setOpen(false)}
          >
            Profile
          </NavLink>

          <button className="logout-btn" onClick={logout}>
            <FiLogOut style={{ marginRight: 6 }} />
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

export default UserNavbar;
