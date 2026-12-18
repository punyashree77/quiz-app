import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import api from "../services/api";

import UserNavbar from "../Components/Navbar/UserNavbar";
import ScoreCard from "../Components/Result/ScoreCard";
import ResultActions from "../Components/Result/ResultActions";
import AnswerReview from "../Components/Result/AnswerReview";

function Result() {
  const location = useLocation();

  const { questions, answers } =
    location.state || {};

  let score = 0;

  if (questions && answers) {
    questions.forEach((question) => {
      if (
        answers[question._id] ===
        question.correctAnswer
      ) {
        score++;
      }
    });
  }

  const savedRef = useRef(false);

  useEffect(() => {
    if (!questions || !answers) return;
    if (savedRef.current) return; // prevent double-save (e.g. StrictMode remount)
    savedRef.current = true;

    const saveResult = async () => {
      try {
        await api.post("/results", {
          userName:
            JSON.parse(
              localStorage.getItem("user")
            )?.name || "Guest",

          quiz: questions[0].quiz,

          score,

          totalQuestions:
            questions.length,
        });
      } catch (err) {
        console.log(err);
      }
    };

    saveResult();
  }, [questions, answers, score]);

  if (!questions || !answers) {
    return (
      <>
        <UserNavbar />

        <div className="result-page">
          <div className="result-card">
            <div className="result-title">
              <h1>No Result Found</h1>
              <p>Looks like you haven't completed a quiz yet.</p>
            </div>

            <ResultActions />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <UserNavbar />

      <div className="result-page">
        <div className="result-card">
          <ScoreCard
            score={score}
            totalQuestions={
              questions.length
            }
          />

          <AnswerReview questions={questions} answers={answers} />

          <ResultActions quizId={questions[0]?.quiz} />
        </div>
      </div>
    </>
  );
}

export default Result;