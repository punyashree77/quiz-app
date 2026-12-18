function ProfileStats({ results }) {

  const total = results.length;

  const attempted = results.reduce(
    (sum, item) => sum + item.score,
    0
  );

  const questions = results.reduce(
    (sum, item) => sum + item.totalQuestions,
    0
  );

  return (

    <div className="stats-grid">

      <div className="stat-card">
        <h2>{total}</h2>
        <p>Quizzes Taken</p>
      </div>

      <div className="stat-card">
        <h2>{attempted}</h2>
        <p>Total Correct</p>
      </div>

      <div className="stat-card">
        <h2>{questions}</h2>
        <p>Total Questions</p>
      </div>

    </div>

  );
}

export default ProfileStats;