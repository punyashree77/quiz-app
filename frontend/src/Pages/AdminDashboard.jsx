import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiEdit2, FiEye, FiTrash2 } from "react-icons/fi";
import api from "../services/api";
import AdminLayout from "../Components/Admin/AdminLayout";

function AdminDashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadQuizzes = async () => {
    try {
      const res = await api.get("/quizzes");

      if (res.data.success) {
        setQuizzes(res.data.quizzes);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  const deleteQuiz = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this quiz?"
    );

    if (!confirmDelete) return;

    try {
      const res = await api.delete(`/quizzes/${id}`);

      if (res.data.success) {
        loadQuizzes();
      }
    } catch (err) {
      console.log(err);
      alert("Unable to delete quiz.");
    }
  };

  return (
    <AdminLayout
      title="Admin Dashboard"
      subtitle="Create, manage and monitor every quiz in one place."
    >
      {loading ? (
        <h3>Loading...</h3>
      ) : quizzes.length === 0 ? (
        <div className="table-container">
          <table>
            <tbody>
              <tr>
                <td className="table-empty">
                  No quizzes yet — create your first one to get started.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Difficulty</th>
                <th>Time</th>
                <th>Questions</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {quizzes.map((quiz) => (
                <tr key={quiz._id}>
                  <td>{quiz.title}</td>
                  <td>{quiz.category}</td>
                  <td>{quiz.difficulty}</td>
                  <td>{quiz.timeLimit} min</td>
                  <td>{quiz.totalQuestions}</td>

                  <td>
                    <div className="action-buttons">
                      <Link to={`/admin/edit-quiz/${quiz._id}`}>
                        <button className="action-btn edit-btn" title="Edit Quiz">
                          <FiEdit2 />
                        </button>
                      </Link>

                      <Link to={`/admin/questions/${quiz._id}`}>
                        <button className="action-btn view-btn" title="View Questions">
                          <FiEye />
                        </button>
                      </Link>

                      <button
                        className="action-btn delete-btn"
                        title="Delete Quiz"
                        onClick={() => deleteQuiz(quiz._id)}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
}

export default AdminDashboard;
