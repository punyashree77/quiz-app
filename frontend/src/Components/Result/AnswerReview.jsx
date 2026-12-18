import { FiCheckCircle, FiXCircle } from "react-icons/fi";

function AnswerReview({ questions, answers }) {
  const mistakes = questions.filter(
    (q) => answers[q._id] !== q.correctAnswer
  );

  if (mistakes.length === 0) {
    return (
      <div className="answer-review">
        <h3>Review</h3>
        <p className="review-perfect">
          <FiCheckCircle /> Perfect score — you got every question right!
        </p>
      </div>
    );
  }

  return (
    <div className="answer-review">
      <h3>
        Review Your Mistakes ({mistakes.length}/{questions.length})
      </h3>

      {mistakes.map((q) => (
        <div className="review-item" key={q._id}>
          <p className="review-question">{q.question}</p>

          <div className="review-answer wrong">
            <FiXCircle />
            <span>
              Your answer: {answers[q._id] || "No answer selected"}
            </span>
          </div>

          <div className="review-answer correct">
            <FiCheckCircle />
            <span>Correct answer: {q.correctAnswer}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AnswerReview;
