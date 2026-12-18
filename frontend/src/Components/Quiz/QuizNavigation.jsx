function QuizNavigation({
  currentQuestion,
  totalQuestions,
  previousQuestion,
  nextQuestion,
  submitQuiz,
}) {
  return (
    <div className="quiz-buttons">

      <button
        disabled={currentQuestion === 0}
        onClick={previousQuestion}
      >
        Previous
      </button>

      {currentQuestion ===
      totalQuestions - 1 ? (
        <button
          className="submit-btn"
          onClick={submitQuiz}
        >
          Submit Quiz
        </button>
      ) : (
        <button onClick={nextQuestion}>
          Next
        </button>
      )}

    </div>
  );
}

export default QuizNavigation;