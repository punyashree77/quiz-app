const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import Database Connection
const connectDB = require("./config/db");

// Connect to MongoDB
connectDB();

// Import Routes
const authRoutes = require("./routes/authRoutes");
const quizRoutes = require("./routes/QuizRoutes");
const questionRoutes = require("./routes/QuestionRoutes");
const resultRoutes = require("./routes/resultRoutes");
const adminRoutes = require("./routes/adminRoutes");

// Initialize Express App
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("🚀 MERN Quiz API is Running...");
});

// ===============================
// API Routes
// ===============================

// Authentication Routes
app.use("/api/auth", authRoutes);

// Quiz Routes
app.use("/api/quizzes", quizRoutes);

// Question Routes
app.use("/api/questions", questionRoutes);

// Result Routes
app.use("/api/results", resultRoutes);

// Admin Routes
app.use("/api/admin", adminRoutes);

// ===============================
// Start Server
// ===============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});