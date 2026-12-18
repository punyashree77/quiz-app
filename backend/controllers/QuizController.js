const Quiz = require("../models/Quiz");
const Question = require("../models/Question");
const Result = require("../models/Result");

// ======================================
// Helper: attach the REAL question count
// to a quiz (rather than trusting the
// admin-entered totalQuestions field,
// which can drift out of sync with the
// actual number of questions added).
// ======================================
const withRealQuestionCount = async (quiz) => {
  const count = await Question.countDocuments({ quiz: quiz._id });

  const plain = quiz.toObject ? quiz.toObject() : quiz;

  return {
    ...plain,
    totalQuestions: count,
  };
};

// ======================================
// Create Quiz
// ======================================
const createQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.create(req.body);

    res.status(201).json({
      success: true,
      quiz,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

// ======================================
// Get All Quizzes
// ======================================
const getQuizzes = async (req, res) => {

  try {

    const quizzes = await Quiz.find();

    const withCounts = await Promise.all(
      quizzes.map(withRealQuestionCount)
    );

    res.json({
      success: true,
      quizzes: withCounts,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

// ======================================
// Get Single Quiz
// ======================================
const getQuizById = async (req, res) => {

  try {

    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    const withCount = await withRealQuestionCount(quiz);

    res.json({
      success: true,
      quiz: withCount,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

// ======================================
// Update Quiz
// ======================================
const updateQuiz = async (req, res) => {

  try {

    // totalQuestions is derived automatically — never let a manual edit
    // overwrite it with a stale number.
    const { totalQuestions, ...safeBody } = req.body;

    const quiz = await Quiz.findByIdAndUpdate(
      req.params.id,
      safeBody,
      {
        new: true,
      }
    );

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    const withCount = await withRealQuestionCount(quiz);

    res.json({
      success: true,
      message: "Quiz Updated",
      quiz: withCount,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

// ======================================
// Delete Quiz
// ======================================
const deleteQuiz = async (req, res) => {

  try {

    const quiz = await Quiz.findByIdAndDelete(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    // Clean up any questions that belonged to this quiz so they don't
    // become orphaned records.
    await Question.deleteMany({ quiz: req.params.id });

    // Clean up any quiz-attempt results tied to this quiz too, otherwise
    // deleted quizzes keep inflating "Total Attempts" / "Average Score"
    // in Admin Analytics.
    await Result.deleteMany({ quiz: req.params.id });

    res.json({
      success: true,
      message: "Quiz Deleted",
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

module.exports = {
  createQuiz,
  getQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz,
};
