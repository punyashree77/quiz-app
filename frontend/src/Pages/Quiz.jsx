import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import api from "../services/api";
import { playCorrectSound, playIncorrectSound } from "../utils/sound";

import UserNavbar from "../Components/Navbar/UserNavbar";
import QuizHeader from "../Components/Quiz/QuizHeader";
import ProgressBar from "../Components/Quiz/ProgressBar";
import QuestionCard from "../Components/Quiz/QuestionCard";
import QuizNavigation from "../Components/Quiz/QuizNavigation";

function Quiz() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await api.get(`/quizzes/${id}`);

        if (res.data.success) {
          setQuiz(res.data.quiz);
          setTimeLeft(res.data.quiz.timeLimit * 60);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchQuiz();
  }, [id]);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await api.get(`/questions/quiz/${id}`);

        if (res.data.success) {
          setQuestions(res.data.questions);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchQuestions();
  }, [id]);

  const handleAnswer = (option) => {
    setAnswers((prev) => ({
      ...prev,
      [questions[currentQuestion]._id]: option,
    }));

    if (option === questions[currentQuestion].correctAnswer) {
      playCorrectSound();
    } else {
      playIncorrectSound();
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const submitQuiz = useCallback(() => {
    navigate("/result", {
      state: {
        questions,
        answers,
      },
    });
  }, [navigate, questions, answers]);

  useEffect(() => {
    if (questions.length === 0 || !quiz) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          submitQuiz();
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [questions, quiz, submitQuiz]);

  if (questions.length === 0 || !quiz) {
    return (
      <>
        <UserNavbar />

        <div className="quiz-container">
          <h2>Loading Questions...</h2>
        </div>
      </>
    );
  }

  const question = questions[currentQuestion];

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <>
      <UserNavbar />

      <div className="quiz-container">
        <motion.div
          className="quiz-box"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <QuizHeader
            currentQuestion={currentQuestion}
            totalQuestions={questions.length}
            minutes={minutes}
            seconds={seconds}
          />

          <ProgressBar
            currentQuestion={currentQuestion}
            totalQuestions={questions.length}
          />

          <QuestionCard
            question={question}
            answers={answers}
            handleAnswer={handleAnswer}
          />

          <QuizNavigation
            currentQuestion={currentQuestion}
            totalQuestions={questions.length}
            previousQuestion={previousQuestion}
            nextQuestion={nextQuestion}
            submitQuiz={submitQuiz}
          />
        </motion.div>
      </div>
    </>
  );
}

export default Quiz;