import { useEffect, useState } from "react";
import { FiUsers, FiBookOpen, FiHelpCircle, FiActivity, FiTrendingUp } from "react-icons/fi";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import api from "../services/api";
import AdminLayout from "../Components/Admin/AdminLayout";

function AdminAnalytics() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await api.get("/admin/stats");

        if (res.data.success) {
          setStats(res.data);
        }
      } catch (err) {
        console.log(err);
      }
    };

    loadStats();
  }, []);

  const cards = [
    { icon: <FiUsers />, value: stats.totalUsers ?? 0, label: "Total Users" },
    { icon: <FiBookOpen />, value: stats.totalQuizzes ?? 0, label: "Total Quizzes" },
    { icon: <FiHelpCircle />, value: stats.totalQuestions ?? 0, label: "Total Questions" },
    { icon: <FiActivity />, value: stats.totalAttempts ?? 0, label: "Total Attempts" },
    { icon: <FiTrendingUp />, value: `${stats.averageScore ?? 0}%`, label: "Average Score" },
  ];

  const chartData = [
    { name: "Users", value: stats.totalUsers ?? 0 },
    { name: "Quizzes", value: stats.totalQuizzes ?? 0 },
    { name: "Questions", value: stats.totalQuestions ?? 0 },
    { name: "Attempts", value: stats.totalAttempts ?? 0 },
  ];

  return (
    <AdminLayout
      title="Admin Analytics"
      subtitle="A quick snapshot of how your quiz platform is performing."
    >
      <div className="stats-grid">
        {cards.map((card, i) => (
          <div className="stat-card" key={i}>
            <div
              style={{
                fontSize: 28,
                color: "var(--primary)",
                marginBottom: 12,
              }}
            >
              {card.icon}
            </div>
            <h2>{card.value}</h2>
            <p>{card.label}</p>
          </div>
        ))}
      </div>

      <div className="chart-card" style={{ marginTop: 30 }}>
        <h4>Platform Overview</h4>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eef0f5" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </AdminLayout>
  );
}

export default AdminAnalytics;
