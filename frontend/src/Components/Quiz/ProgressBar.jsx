function ProgressBar({
  currentQuestion,
  totalQuestions,
}) {
  return (
    <div className="progress">

      <div
        className="progress-fill"
        style={{
          width: `${
            ((currentQuestion + 1) /
              totalQuestions) *
            100
          }%`,
        }}
      ></div>

    </div>
  );
}

export default ProgressBar;