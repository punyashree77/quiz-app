const express = require("express");
const router = express.Router();

const {
  createQuiz,
  getQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz,
} = require("../controllers/QuizController");

// Create Quiz
router.post("/", createQuiz);

// Get All Quizzes
router.get("/", getQuizzes);

// Get Quiz By Id
router.get("/:id", getQuizById);

// Update Quiz
router.put("/:id", updateQuiz);

// Delete Quiz
router.delete("/:id", deleteQuiz);

module.exports = router;