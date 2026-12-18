const express = require("express");
const router = express.Router();

const {
  addQuestion,
  getQuestionsByQuiz,
  getQuestionById,
  updateQuestion,
  deleteQuestion,
} = require("../controllers/QuestionController");

// Add Question
router.post("/", addQuestion);

// Get Questions By Quiz ID
router.get("/quiz/:quizId", getQuestionsByQuiz);

// Update Question
router.put("/:id", updateQuestion);

// Delete Question
router.delete("/:id", deleteQuestion);

router.get("/:id", getQuestionById);

module.exports = router;