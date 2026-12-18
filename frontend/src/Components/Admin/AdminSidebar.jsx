import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiGrid,
  FiPlusSquare,
  FiHelpCircle,
  FiBarChart2,
  FiLogOut,
  FiMenu,
  FiX,
  FiZap,
} from "react-icons/fi";

function AdminSidebar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const links = [
    { to: "/admin", label: "Dashboard", icon: <FiGrid />, end: true },
    { to: "/admin/create-quiz", label: "Create Quiz", icon: <FiPlusSquare /> },
    { to: "/admin/create-question", label: "Add Question", icon: <FiHelpCircle /> },
    { to: "/admin/analytics", label: "Analytics", icon: <FiBarChart2 /> },
  ];

  const SidebarInner = (
    <>
      <div className="sidebar-logo">
        <FiZap />
        <h2>MERN Quiz</h2>
      </div>
      <p className="sidebar-tag">Admin Panel</p>

      <nav>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
            onClick={() => setOpen(false)}
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>

      <button className="sidebar-logout" onClick={logout}>
        <FiLogOut />
        Logout
      </button>
    </>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="admin-topbar">
        <Link to="/admin" style={{ display: "flex", alignItems: "center", gap: 8, color: "white" }}>
          <FiZap />
          <h2 style={{ margin: 0 }}>MERN Quiz</h2>
        </Link>

        <div className="admin-menu-btn" onClick={() => setOpen(true)}>
          <FiMenu />
        </div>
      </div>

      {/* Overlay + drawer for mobile */}
      <div
        className={open ? "admin-overlay open" : "admin-overlay"}
        onClick={() => setOpen(false)}
      />

      <div className={open ? "admin-sidebar open" : "admin-sidebar"}>
        <div
          className="admin-menu-btn"
          style={{
            display: open ? "flex" : "none",
            justifyContent: "flex-end",
            marginBottom: 10,
          }}
          onClick={() => setOpen(false)}
        >
          <FiX />
        </div>
        {SidebarInner}
      </div>
    </>
  );
}

export default AdminSidebar;
