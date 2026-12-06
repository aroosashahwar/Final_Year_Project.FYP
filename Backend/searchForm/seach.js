const express = require("express");
const router = express.Router();
const Exam = require("../models/quizAppQuestion");

// Route to validate access token and fetch quiz
router.get("/quiz/access/:token", async (req, res) => {
  try {
    const { token } = req.params;
    const quiz = await Exam.findOne({ access_token: token });

    if (!quiz) {
      return res.status(404).json({ error: "Invalid access token" });
    }

    res.status(200).json(quiz);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
