function StatsCard({ icon, value, title }) {
  return (
    <div className="stat-card">
      {icon}
      <h2>{value}</h2>
      <p>{title}</p>
    </div>
  );
}

export default StatsCard;