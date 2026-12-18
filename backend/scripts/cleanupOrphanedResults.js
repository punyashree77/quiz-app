// One-off maintenance script.
//
// Deletes "Result" documents left over in the database from quizzes that
// were removed BEFORE the delete-cascade fix was added to QuizController.
// These orphaned attempts were inflating "Total Attempts" / "Average Score"
// on the Admin Analytics page even after the related quiz no longer existed.
//
// Safe to run any time — it only removes Result docs whose `quiz` field
// no longer points to a real Quiz document. It does NOT touch Users,
// Quizzes, or Questions.
//
// Usage (from the backend/ folder):
//   node scripts/cleanupOrphanedResults.js

require("dotenv").config();
const mongoose = require("mongoose");
const Quiz = require("../models/Quiz");
const Result = require("../models/Result");

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    const results = await Result.find().select("_id quiz");
    const quizIds = new Set(
      (await Quiz.find().select("_id")).map((q) => q._id.toString())
    );

    const orphanedIds = results
      .filter((r) => !r.quiz || !quizIds.has(r.quiz.toString()))
      .map((r) => r._id);

    if (orphanedIds.length === 0) {
      console.log("No orphaned results found. Nothing to clean up.");
    } else {
      const { deletedCount } = await Result.deleteMany({
        _id: { $in: orphanedIds },
      });
      console.log(`Deleted ${deletedCount} orphaned result(s).`);
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("Cleanup failed:", err.message);
    process.exit(1);
  }
};

run();
