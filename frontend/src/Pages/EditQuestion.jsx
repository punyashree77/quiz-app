import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import api from "../services/api";
import AdminLayout from "../Components/Admin/AdminLayout";

function EditQuestion() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [question, setQuestion] = useState({
    question: "",
    options: ["", "", "", ""],
    correctAnswer: "",
  });

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const res = await api.get(`/questions/${id}`);

        if (res.data.success) {
          setQuestion(res.data.question);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchQuestion();
  }, [id]);

  const handleOption = (index, value) => {
    const oldValue = question.options[index];
    const updated = [...question.options];
    updated[index] = value;

    setQuestion((prev) => ({
      ...prev,
      options: updated,
      // keep correctAnswer in sync if it was pointing at the edited option
      correctAnswer:
        prev.correctAnswer === oldValue ? value : prev.correctAnswer,
    }));
  };

  const updateQuestion = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/questions/${id}`, question);

      alert("Question Updated");

      navigate(-1);
    } catch (err) {
      console.log(err);
    }
  };

  const filledOptions = question.options.filter((opt) => opt.trim() !== "");

  return (
    <AdminLayout>
      <button
        className="admin-back-link"
        style={{ background: "none", border: "none", cursor: "pointer" }}
        onClick={() => navigate(-1)}
      >
        <FiArrowLeft /> Back
      </button>

      <div className="admin-form-wrap">
      <form
        className="form-card"
        onSubmit={updateQuestion}
      >

        <h2>Edit Question</h2>

        <div className="form-group">
          <label>Question</label>
          <input
            className="form-control"
            value={question.question}
            onChange={(e) =>
              setQuestion({
                ...question,
                question: e.target.value,
              })
            }
          />
        </div>

        <div className="form-row">
          {question.options.map((op, i) => (
            <div className="form-group" key={i}>
              <label>Option {i + 1}</label>
              <input
                className="form-control"
                value={op}
                onChange={(e) =>
                  handleOption(i, e.target.value)
                }
              />
            </div>
          ))}
        </div>

        <div className="form-group">
          <label>Correct Answer</label>
          <select
            className="form-control"
            value={question.correctAnswer}
            onChange={(e) =>
              setQuestion({
                ...question,
                correctAnswer: e.target.value,
              })
            }
          >
            <option value="">Select the correct option</option>

            {filledOptions.map((opt, idx) => (
              <option key={idx} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <button className="form-btn">
          Update Question
        </button>

      </form>

      </div>
    </AdminLayout>
  );
}

export default EditQuestion;
