const Result = require("../models/Result");

// Save Result
const saveResult = async (req, res) => {
  try {
    const result = await Result.create(req.body);

    res.status(201).json({
      success: true,
      result,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get User Results (full attempt history, every attempt included)
const getUserResults = async (req, res) => {
  try {
    const results = await Result.find({
      userName: req.params.name,
    })
      .populate("quiz")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      results,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Leaderboard — shows each user's BEST attempt per quiz only, so a user
// who retried a quiz several times doesn't take up multiple rows.
const leaderboard = async (req, res) => {
  try {
    const results = await Result.find().populate("quiz");

    const bestByUserAndQuiz = new Map();

    for (const result of results) {
      if (!result.quiz) continue; // skip results for a deleted quiz

      const key = `${result.userName}__${result.quiz._id}`;
      const percentage = result.score / result.totalQuestions;

      const existing = bestByUserAndQuiz.get(key);
      const existingPercentage = existing
        ? existing.score / existing.totalQuestions
        : -1;

      if (!existing || percentage > existingPercentage) {
        bestByUserAndQuiz.set(key, result);
      }
    }

    const deduped = Array.from(bestByUserAndQuiz.values()).sort((a, b) => {
      const percentageA = a.score / a.totalQuestions;
      const percentageB = b.score / b.totalQuestions;
      return percentageB - percentageA;
    });

    res.json({
      success: true,
      results: deduped,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  saveResult,
  getUserResults,
  leaderboard,
};
