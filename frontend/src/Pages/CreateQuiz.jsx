import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import api from "../services/api";
import AdminLayout from "../Components/Admin/AdminLayout";

function CreateQuiz() {
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState({
    title: "",
    category: "",
    description: "",
    difficulty: "Easy",
    timeLimit: 10,
  });

  const handleChange = (e) => {
    setQuiz({
      ...quiz,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/quizzes", quiz);

      alert("Quiz Created Successfully");

      navigate("/admin");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <AdminLayout>
      <Link to="/admin" className="admin-back-link">
        <FiArrowLeft /> Back to Dashboard
      </Link>

      <div className="admin-form-wrap">
        <form className="form-card" onSubmit={handleSubmit}>
          <h2>Create Quiz</h2>

          <div className="form-group">
            <label>Quiz Title</label>
            <input
              className="form-control"
              name="title"
              placeholder="e.g. JavaScript Basics"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <input
              className="form-control"
              name="category"
              placeholder="e.g. Programming"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <input
              className="form-control"
              name="description"
              placeholder="Short description (optional)"
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Difficulty</label>
            <select
              className="form-control"
              name="difficulty"
              onChange={handleChange}
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>

          <div className="form-group">
            <label>Time Limit (minutes)</label>
            <input
              className="form-control"
              type="number"
              name="timeLimit"
              placeholder="10"
              onChange={handleChange}
            />
          </div>

          <p style={{ fontSize: 13, color: "var(--gray-600)", marginBottom: 18 }}>
            Total question count is calculated automatically from the
            questions you add to this quiz — no need to enter it manually.
          </p>

          <button className="form-btn">Create Quiz</button>
        </form>
      </div>
    </AdminLayout>
  );
}

export default CreateQuiz;
