const User = require('../models/user');
const Exam = require('../models/quizAppQuestion');
const QuizAttempt = require("../models/quizResult");
const crypto = require("crypto");

const startExam = async (req, res) => {
  try {
     const { quizId, token } = req.params; // Token is validated by middleware
     console.log('Starting exam for quizId:', quizId);
     
     // Fetch the quiz questions based on the quizId
    const exam = await Exam.findById(quizId).populate({
       path: 'question_list',
       select: 'question options answer -_id'
      });

    if (!exam) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    // Validate the access token
    if (exam.access_token !== token) {
      return res.status(403).json({ error: "Access denied. Invalid token." });
    }
    
      // Return the exam data with populated question_list
      res.status(200).json({ success: true, exam });
  } catch (error) {
      // Return error response if any error occurs
      console.error('Error starting exam:', error);
      res.status(500).json({ success: false, error: error.message });
  }
};

const submitExamRecord = async (req, res) => {
  try {
      const { userId, examId, score, total } = req.body;
      console.log('Request Body:', req.body);

      // Create a new quiz attempt record
      const quizAttempt = new QuizAttempt({
          user: userId,
          quiz: examId,
          score: score,
          total: total
      });

      // Save the new quiz attempt record
      await quizAttempt.save();

      // Return success response
      return res.status(200).json({ message: 'Exam record submitted successfully', quizAttempt });
  } catch (error) {
      console.error('Error submitting exam record:', error);
      return res.status(500).json({ error: 'Internal server error' });
  }
};

const fetchQuizzesForDashboard = async (req, res) => {
  try {
     const { quizId } = req.params; // Token is validated by middleware
     console.log('Starting exam for quizId:', quizId);
     
     // Fetch the quiz questions based on the quizId
    const exam = await Exam.findById(quizId).populate({
       path: 'question_list',
       select: 'question options answer -_id'
      });

    if (!exam) {
      return res.status(404).json({ error: 'Quiz not found' });
    }
    
      // Return the exam data with populated question_list
      res.status(200).json({ success: true, exam });
  } catch (error) {
      // Return error response if any error occurs
      console.error('Error starting exam:', error);
      res.status(500).json({ success: false, error: error.message });
  }
};



module.exports = {startExam, submitExamRecord, fetchQuizzesForDashboard };