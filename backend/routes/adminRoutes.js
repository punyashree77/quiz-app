const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { getDashboardStats } = require("../controllers/adminController");

// Admin Home
router.get("/", protect, (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access Denied",
    });
  }

  res.status(200).json({
    success: true,
    message: "Welcome Admin",
  });
});

// Dashboard Statistics
router.get("/stats", protect, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access Denied",
    });
  }

  getDashboardStats(req, res);
});

module.exports = router;