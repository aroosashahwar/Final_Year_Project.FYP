const express = require("express");
const router = express.Router();
const QuizAttempt = require("../models/quizResult");

// Route to get quiz attempts by quiz ID
router.get("/quizzes/:quizId/attempts", async (req, res) => {
  try {
    const { quizId } = req.params;
    const quizAttempts = await QuizAttempt.find({ quiz: quizId }).populate(
      "user"
    );
    res.status(200).json(quizAttempts);
  } catch (error) {
    console.error("Error fetching quiz attempts:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
