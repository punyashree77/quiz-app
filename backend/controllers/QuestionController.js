const Question = require("../models/Question");
const Quiz = require("../models/Quiz");

// ==========================================
// Add Question
// ==========================================
const addQuestion = async (req, res) => {
  try {
    const { quiz, question, options, correctAnswer } = req.body;

    if (!quiz || !question || !options || !correctAnswer) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    const quizExists = await Quiz.findById(quiz);

    if (!quizExists) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    // Prevent duplicate questions
    const existingQuestion = await Question.findOne({
      quiz,
      question,
    });

    if (existingQuestion) {
      return res.status(400).json({
        success: false,
        message: "This question already exists.",
      });
    }

    const newQuestion = await Question.create({
      quiz,
      question,
      options,
      correctAnswer,
    });

    res.status(201).json({
      success: true,
      message: "Question Added Successfully",
      question: newQuestion,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Get Questions By Quiz
// ==========================================
const getQuestionsByQuiz = async (req, res) => {
  try {

    const questions = await Question.find({
      quiz: req.params.quizId,
    });

    res.status(200).json({
      success: true,
      count: questions.length,
      questions,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Get Single Question
// ==========================================
const getQuestionById = async (req, res) => {
  try {

    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    res.status(200).json({
      success: true,
      question,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Update Question
// ==========================================
const updateQuestion = async (req, res) => {
  try {

    const question = await Question.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Question Updated Successfully",
      question,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// Delete Question
// ==========================================
const deleteQuestion = async (req, res) => {
  try {

    const question = await Question.findByIdAndDelete(req.params.id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Question Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  addQuestion,
  getQuestionsByQuiz,
  getQuestionById,
  updateQuestion,
  deleteQuestion,
};