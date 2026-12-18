import { motion } from "framer-motion";
import QuizCard from "../QuizCard";

function QuizGrid({ quizzes, resultsMap = {} }) {
  return (
    <motion.div
      className="quiz-grid"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {quizzes.map((quiz) => (
        <QuizCard
          key={quiz._id}
          quiz={quiz}
          bestResult={resultsMap[quiz._id]}
        />
      ))}
    </motion.div>
  );
}

export default QuizGrid;
