const User = require("../models/User");
const Quiz = require("../models/Quiz");
const Question = require("../models/Question");
const Result = require("../models/Result");

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalQuizzes = await Quiz.countDocuments();
    const totalQuestions = await Question.countDocuments();

    // Only count attempts whose quiz still exists — otherwise a deleted
    // quiz's old attempts (orphaned Result docs) keep inflating the
    // "Total Attempts" / "Average Score" numbers forever.
    const allResults = await Result.find().populate("quiz");
    const validResults = allResults.filter((item) => item.quiz);

    const totalAttempts = validResults.length;

    let averageScore = 0;

    if (validResults.length > 0) {
      let total = 0;

      validResults.forEach((item) => {
        total += (item.score / item.totalQuestions) * 100;
      });

      averageScore = (total / validResults.length).toFixed(1);
    }

    res.json({
      success: true,
      totalUsers,
      totalQuizzes,
      totalQuestions,
      totalAttempts,
      averageScore,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};