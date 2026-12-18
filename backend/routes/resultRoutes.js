const express = require("express");
const router = express.Router();

const {
  saveResult,
  getUserResults,
  leaderboard,
} = require("../controllers/resultController")

router.post("/", saveResult);

router.get("/leaderboard", leaderboard);

router.get("/user/:name", getUserResults);

module.exports = router;