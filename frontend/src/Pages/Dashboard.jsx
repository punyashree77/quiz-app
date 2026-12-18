import { useEffect, useMemo, useState } from "react";
import { FaBook, FaUserGraduate, FaTrophy } from "react-icons/fa";

import api from "../services/api";

import UserNavbar from "../Components/Navbar/UserNavbar";

import WelcomeCard from "../Components/Dashboard/WelcomeCard";
import StatsCard from "../Components/Dashboard/StatsCard";
import DashboardButtons from "../Components/Dashboard/DashboardButtons";
import QuizGrid from "../Components/Dashboard/QuizGrid";

function Dashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const [results, setResults] = useState([]);
  const [leaderboardRank, setLeaderboardRank] = useState(null);
  const [loading, setLoading] = useState(true);

  const user =
    JSON.parse(localStorage.getItem("user")) || {
      name: "User",
      role: "user",
    };

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [quizzesRes, resultsRes, leaderboardRes] = await Promise.all([
          api.get("/quizzes"),
          api.get(`/results/user/${user.name}`),
          api.get("/results/leaderboard"),
        ]);

        if (quizzesRes.data.success) {
          setQuizzes(quizzesRes.data.quizzes);
        }

        if (resultsRes.data.success) {
          setResults(resultsRes.data.results);
        }

        if (leaderboardRes.data.success) {
          const position = leaderboardRes.data.results.findIndex(
            (r) => r.userName === user.name
          );
          setLeaderboardRank(position === -1 ? null : position + 1);
        }
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [user.name]);

  // Best attempt per quiz, keyed by quiz id — used to mark a quiz as
  // completed and show the user's best score on its card.
  const resultsMap = useMemo(() => {
    const map = {};

    results.forEach((r) => {
      const quizId = r.quiz?._id;
      if (!quizId) return;

      const existing = map[quizId];
      const percentage = r.score / r.totalQuestions;
      const existingPercentage = existing
        ? existing.score / existing.totalQuestions
        : -1;

      if (!existing || percentage > existingPercentage) {
        map[quizId] = r;
      }
    });

    return map;
  }, [results]);

  const completedQuizzes = quizzes.filter((q) => resultsMap[q._id]);
  const availableQuizzes = quizzes.filter((q) => !resultsMap[q._id]);

  return (
    <>
      <UserNavbar />

      <div className="dashboard">

        <WelcomeCard user={user} />

        <div className="stats-grid">

          <StatsCard
            icon={<FaBook size={35} />}
            value={availableQuizzes.length}
            title="Available Quizzes"
          />

          <StatsCard
            icon={<FaUserGraduate size={35} />}
            value={completedQuizzes.length}
            title="Completed"
          />

          <StatsCard
            icon={<FaTrophy size={35} />}
            value={leaderboardRank ? `#${leaderboardRank}` : "--"}
            title="Leaderboard Rank"
          />

        </div>

        <DashboardButtons role={user.role} />

        {loading ? (
          <h2>Loading...</h2>
        ) : quizzes.length === 0 ? (
          <h2>No Quizzes Available</h2>
        ) : (
          <>
            <h2>Available Quizzes ({availableQuizzes.length})</h2>

            {availableQuizzes.length === 0 ? (
              <p style={{ color: "var(--gray-600)", marginBottom: 30 }}>
                You've completed every quiz — nice work! Check back later for new ones.
              </p>
            ) : (
              <QuizGrid quizzes={availableQuizzes} resultsMap={resultsMap} />
            )}

            {completedQuizzes.length > 0 && (
              <>
                <h2 style={{ marginTop: 40 }}>
                  Completed Quizzes ({completedQuizzes.length})
                </h2>
                <QuizGrid quizzes={completedQuizzes} resultsMap={resultsMap} />
              </>
            )}
          </>
        )}

      </div>
    </>
  );
}

export default Dashboard;
