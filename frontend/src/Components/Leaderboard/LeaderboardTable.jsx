function LeaderboardTable({ results }) {
  const currentUser = JSON.parse(localStorage.getItem("user"))?.name;

  const rankClass = (position) => {
    if (position === 1) return "rank gold";
    if (position === 2) return "rank silver";
    if (position === 3) return "rank bronze";
    return "rank default";
  };

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>User</th>
            <th>Quiz</th>
            <th>Score</th>
          </tr>
        </thead>

        <tbody>
          {results.length > 0 ? (
            results.map((result, index) => {
              const position = index + 1;
              const isCurrentUser = result.userName === currentUser;

              return (
                <tr
                  key={result._id}
                  className={isCurrentUser ? "current-user-row" : ""}
                >
                  <td>
                    <span className={rankClass(position)}>{position}</span>
                  </td>
                  <td>
                    {result.userName}
                    {isCurrentUser && " (You)"}
                  </td>
                  <td>{result.quiz?.title}</td>
                  <td>
                    {result.score}/{result.totalQuestions}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="4" className="table-empty">
                No Results Available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default LeaderboardTable;
