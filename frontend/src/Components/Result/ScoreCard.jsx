function ScoreCard({ score, totalQuestions }) {
  const percentage = ((score / totalQuestions) * 100).toFixed(0);
  const incorrect = totalQuestions - score;

  let message = "Keep practicing — you'll get there!";
  let performanceClass = "poor";

  if (percentage >= 90) {
    message = "Outstanding work! 🎉";
    performanceClass = "excellent";
  } else if (percentage >= 70) {
    message = "Great job! Well done.";
    performanceClass = "good";
  } else if (percentage >= 50) {
    message = "Good effort — a bit more practice!";
    performanceClass = "average";
  }

  return (
    <>
      <div className="result-title">
        <h1>Quiz Completed 🎉</h1>
        <p>Here's how you performed</p>
      </div>

      <div className="score-circle">
        <h2>{percentage}%</h2>
        <span>
          {score} / {totalQuestions}
        </span>
      </div>

      <p className="result-message">{message}</p>

      <span className={`performance ${performanceClass}`}>
        {performanceClass.charAt(0).toUpperCase() + performanceClass.slice(1)}{" "}
        Performance
      </span>

      <div className="result-stats">
        <div className="result-stat">
          <h3>{score}</h3>
          <p>Correct Answers</p>
        </div>

        <div className="result-stat">
          <h3>{incorrect}</h3>
          <p>Incorrect Answers</p>
        </div>

        <div className="result-stat">
          <h3>{totalQuestions}</h3>
          <p>Total Questions</p>
        </div>
      </div>

      <div className="result-progress">
        <div className="result-progress-bar">
          <div
            className="result-progress-fill"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    </>
  );
}

export default ScoreCard;
