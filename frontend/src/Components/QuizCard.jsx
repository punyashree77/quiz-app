import { useNavigate } from "react-router-dom";
import { FiClock, FiHelpCircle, FiCheckCircle } from "react-icons/fi";

const difficultyClass = {
  Easy: "badge-easy",
  Medium: "badge-medium",
  Hard: "badge-hard",
};

function QuizCard({ quiz, bestResult }) {
  const navigate = useNavigate();
  const isCompleted = Boolean(bestResult);

  return (
    <div className={isCompleted ? "quiz-card quiz-card-completed" : "quiz-card"}>
      <div className="quiz-card-body">
        <span className={`quiz-badge ${difficultyClass[quiz.difficulty] || "badge-easy"}`}>
          {quiz.difficulty || "Easy"}
        </span>

        {isCompleted && (
          <span className="quiz-completed-badge">
            <FiCheckCircle /> Completed — {bestResult.score}/{bestResult.totalQuestions}
          </span>
        )}

        <h3>{quiz.title}</h3>
        <p>{quiz.description || `Sharpen your skills in ${quiz.category}.`}</p>

        <div className="quiz-meta">
          <span>
            <FiHelpCircle /> {quiz.totalQuestions} Questions
          </span>
          <span>
            <FiClock /> {quiz.timeLimit} min
          </span>
        </div>
      </div>

      <div className="quiz-card-footer">
        <span className="quiz-category">{quiz.category}</span>
        <button
          className="quiz-btn"
          onClick={() => navigate(`/quiz/${quiz._id}`)}
        >
          {isCompleted ? "Retake Quiz" : "Start Quiz"}
        </button>
      </div>
    </div>
  );
}

export default QuizCard;
