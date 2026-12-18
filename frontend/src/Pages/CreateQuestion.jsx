import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import api from "../services/api";
import AdminLayout from "../Components/Admin/AdminLayout";

function CreateQuestion() {
  const navigate = useNavigate();

  const [quizzes, setQuizzes] = useState([]);

  const [question, setQuestion] = useState({
    quiz: "",
    question: "",
    option1: "",
    option2: "",
    option3: "",
    option4: "",
    correctAnswer: "",
  });

  useEffect(() => {
    const loadQuizzes = async () => {
      try {
        const res = await api.get("/quizzes");

        if (res.data.success) {
          setQuizzes(res.data.quizzes);
        }
      } catch (err) {
        console.log(err);
      }
    };

    loadQuizzes();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setQuestion((prev) => {
      const updated = { ...prev, [name]: value };

      // if the edited option was the current correct answer, keep it in sync
      const options = ["option1", "option2", "option3", "option4"];
      if (options.includes(name) && prev.correctAnswer === prev[name]) {
        updated.correctAnswer = value;
      }

      return updated;
    });
  };

  const optionValues = [
    question.option1,
    question.option2,
    question.option3,
    question.option4,
  ].filter((opt) => opt.trim() !== "");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/questions", {
        quiz: question.quiz,
        question: question.question,
        options: [
          question.option1,
          question.option2,
          question.option3,
          question.option4,
        ],
        correctAnswer: question.correctAnswer,
      });

      alert("Question Added Successfully");

      navigate("/admin");
    } catch (err) {
      console.log(err);
      alert("Failed to add question");
    }
  };

  return (
    <AdminLayout>
      <Link to="/admin" className="admin-back-link">
        <FiArrowLeft /> Back to Dashboard
      </Link>

      <div className="admin-form-wrap">
      <form className="form-card" onSubmit={handleSubmit}>

        <h2>Add Question</h2>

        <div className="form-group">
          <label>Quiz</label>
          <select
            className="form-control"
            name="quiz"
            value={question.quiz}
            onChange={handleChange}
            required
          >
            <option value="">Select Quiz</option>

            {quizzes.map((quiz) => (
              <option key={quiz._id} value={quiz._id}>
                {quiz.title}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Question</label>
          <input
            className="form-control"
            type="text"
            name="question"
            placeholder="Enter the question"
            value={question.question}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Option 1</label>
            <input
              className="form-control"
              type="text"
              name="option1"
              placeholder="Option 1"
              value={question.option1}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Option 2</label>
            <input
              className="form-control"
              type="text"
              name="option2"
              placeholder="Option 2"
              value={question.option2}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Option 3</label>
            <input
              className="form-control"
              type="text"
              name="option3"
              placeholder="Option 3"
              value={question.option3}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Option 4</label>
            <input
              className="form-control"
              type="text"
              name="option4"
              placeholder="Option 4"
              value={question.option4}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Correct Answer</label>
          <select
            className="form-control"
            name="correctAnswer"
            value={question.correctAnswer}
            onChange={handleChange}
            required
          >
            <option value="">
              {optionValues.length === 0
                ? "Fill in options first"
                : "Select the correct option"}
            </option>

            {optionValues.map((opt, idx) => (
              <option key={idx} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <button className="form-btn" type="submit">
          Add Question
        </button>

      </form>
      </div>
    </AdminLayout>
  );
}

export default CreateQuestion;
