import OptionButton from "./OptionButton";

function QuestionCard({
  question,
  answers,
  handleAnswer,
}) {
  return (
    <div className="question-card">

      <h2>{question.question}</h2>

      <div className="options">

        {question.options.map((option, index) => (

          <OptionButton
            key={index}
            option={option}
            selected={
              answers[question._id] === option
            }
            onClick={() =>
              handleAnswer(option)
            }
          />

        ))}

      </div>

    </div>
  );
}

export default QuestionCard;