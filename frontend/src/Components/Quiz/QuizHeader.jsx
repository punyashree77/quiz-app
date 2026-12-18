function QuizHeader({
  currentQuestion,
  totalQuestions,
  minutes,
  seconds,
}) {
  return (
    <div className="quiz-header">

      <h2>
        Question {currentQuestion + 1} of {totalQuestions}
      </h2>

      <div className="timer">
        ⏰ {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
      </div>

    </div>
  );
}

export default QuizHeader;