import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#22c55e", "#ef4444"];

function PerformanceChart({ results }) {
  if (results.length === 0) {
    return (
      <div className="performance-section">
        <h3>Performance Overview</h3>
        <p className="table-empty" style={{ background: "white", borderRadius: 16 }}>
          Take a quiz to see your performance charts here.
        </p>
      </div>
    );
  }

  // Oldest -> newest, one bar per attempt
  const barData = [...results]
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
    .map((r, index) => ({
      name: r.quiz?.title
        ? `${r.quiz.title.slice(0, 12)}${r.quiz.title.length > 12 ? "…" : ""}`
        : `Attempt ${index + 1}`,
      percentage: Math.round((r.score / r.totalQuestions) * 100),
    }));

  const totalCorrect = results.reduce((sum, r) => sum + r.score, 0);
  const totalQuestions = results.reduce((sum, r) => sum + r.totalQuestions, 0);
  const totalIncorrect = totalQuestions - totalCorrect;

  const pieData = [
    { name: "Correct", value: totalCorrect },
    { name: "Incorrect", value: totalIncorrect },
  ];

  return (
    <div className="performance-section">
      <h3>Performance Overview</h3>

      <div className="performance-grid">
        <div className="chart-card">
          <h4>Score Trend</h4>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef0f5" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis
                tick={{ fontSize: 11 }}
                domain={[0, 100]}
                unit="%"
              />
              <Tooltip formatter={(value) => [`${value}%`, "Score"]} />
              <Bar dataKey="percentage" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h4>Correct vs Incorrect</h4>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
              >
                {pieData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          <div className="pie-legend">
            <span>
              <i style={{ background: COLORS[0] }} /> Correct ({totalCorrect})
            </span>
            <span>
              <i style={{ background: COLORS[1] }} /> Incorrect ({totalIncorrect})
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PerformanceChart;
