import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import api from "../services/api";
import AdminLayout from "../Components/Admin/AdminLayout";

function EditQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState({
    title: "",
    category: "",
    description: "",
    difficulty: "",
    timeLimit: "",
  });

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await api.get(`/quizzes/${id}`);

        if (res.data.success) {
  const data = res.data.quiz;

  setQuiz({
    title: data.title || "",
    category: data.category || "",
    description: data.description || "",
    difficulty: data.difficulty || "Easy",
    timeLimit: data.timeLimit || 10,
  });
}
      } catch (err) {
        console.log(err);
      }
    };

    fetchQuiz();
  }, [id]);

  const handleChange = (e) => {
    setQuiz({
      ...quiz,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/quizzes/${id}`, quiz);

      alert("Quiz Updated Successfully");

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

        <h2>Edit Quiz</h2>

        <div className="form-group">
          <label>Quiz Title</label>
          <input
            className="form-control"
            type="text"
            name="title"
            value={quiz.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <input
            className="form-control"
            type="text"
            name="category"
            value={quiz.category}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <input
            className="form-control"
            type="text"
            name="description"
            value={quiz.description || ""}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Difficulty</label>
          <select
            className="form-control"
            name="difficulty"
            value={quiz.difficulty}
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
            value={quiz.timeLimit}
            onChange={handleChange}
          />
        </div>

        <p style={{ fontSize: 13, color: "var(--gray-600)", marginBottom: 18 }}>
          Total question count updates automatically based on the questions
          linked to this quiz.
        </p>

        <button className="form-btn" type="submit">
          Update Quiz
        </button>

      </form>
      </div>
    </AdminLayout>
  );
}

export default EditQuiz;