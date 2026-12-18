import { Link } from "react-router-dom";

function DashboardButtons({ role }) {
  if (role !== "admin") return null;

  return (
    <div className="dashboard-buttons">
      <Link to="/admin">
        <button className="start-btn">
          Admin Panel
        </button>
      </Link>
    </div>
  );
}

export default DashboardButtons;