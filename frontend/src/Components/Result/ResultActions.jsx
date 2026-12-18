import { Link } from "react-router-dom";

function ResultActions({ quizId }) {
  return (
    <div className="result-buttons">
      {quizId && (
        <Link to={`/quiz/${quizId}`}>
          <button className="result-btn retry">Retry Quiz</button>
        </Link>
      )}

      <Link to="/leaderboard">
        <button className="result-btn leaderboard">Leaderboard</button>
      </Link>

      <Link to="/dashboard">
        <button className="result-btn home">Dashboard</button>
      </Link>
    </div>
  );
}

export default ResultActions;
