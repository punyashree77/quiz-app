function QuizHistory({ results }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Quiz</th>
            <th>Score</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {results.length > 0 ? (
            results.map((r) => (
              <tr key={r._id}>
                <td>{r.quiz?.title}</td>
                <td>
                  {r.score}/{r.totalQuestions}
                </td>
                <td>{new Date(r.createdAt).toLocaleDateString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="table-empty">
                No Quiz Attempts Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default QuizHistory;
