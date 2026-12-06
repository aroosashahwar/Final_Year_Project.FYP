const mongoose = require("mongoose");
const QuizAttempt = require('../models/quizResult');
const Exam = require("../models/quizAppQuestion");
const User = require("../models/user");

// Get all quiz results for a specific user
const getUserQuizzes = async (req, res) => {
  const userId = req.params.userId;

  try {
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: 'Invalid user ID' });
    }

    const quizzes = await QuizAttempt.find({ user: userId })
      .populate('user', 'username') // Populate user and select username
    

    if (!quizzes.length) {
      return res.status(404).json({ message: 'No exams found for this user' });
    }

    // Send the response with the category names
    res.status(200).json({ quizzes });
  } catch (error) {
    console.error('Error fetching user quizzes:', error); // Log the error for debugging
    res.status(500).json({ message: 'Server error', error });
  }
};
module.exports = getUserQuizzes;