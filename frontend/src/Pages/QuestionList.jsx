import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiEdit2, FiTrash2, FiArrowLeft, FiPlusCircle } from "react-icons/fi";
import api from "../services/api";
import AdminLayout from "../Components/Admin/AdminLayout";

function QuestionList() {
  const { quizId } = useParams();
  const [questions, setQuestions] = useState([]);

  const loadQuestions = async () => {
    try {
      const res = await api.get(`/questions/quiz/${quizId}`);

      if (res.data.success) {
        setQuestions(res.data.questions);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, [quizId]);

  const deleteQuestion = async (questionId) => {
    if (!window.confirm("Delete this question?")) return;

    try {
      await api.delete(`/questions/${questionId}`);
      loadQuestions();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <AdminLayout title="Quiz Questions" subtitle="All questions belonging to this quiz.">
      <div className="admin-top" style={{ justifyContent: "space-between" }}>
        <Link to="/admin" className="admin-back-link">
          <FiArrowLeft /> Back to Dashboard
        </Link>

        <Link to="/admin/create-question">
          <button className="admin-btn">
            <FiPlusCircle style={{ marginRight: 8 }} />
            Add Question
          </button>
        </Link>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Question</th>
              <th>Correct Answer</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {questions.length === 0 ? (
              <tr>
                <td colSpan={3} className="table-empty">
                  No questions added yet for this quiz.
                </td>
              </tr>
            ) : (
              questions.map((q) => (
                <tr key={q._id}>
                  <td>{q.question}</td>
                  <td>{q.correctAnswer}</td>

                  <td>
                    <div className="action-buttons">
                      <Link to={`/admin/edit-question/${q._id}`}>
                        <button className="action-btn edit-btn" title="Edit">
                          <FiEdit2 />
                        </button>
                      </Link>

                      <button
                        className="action-btn delete-btn"
                        title="Delete"
                        onClick={() => deleteQuestion(q._id)}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default QuestionList;
