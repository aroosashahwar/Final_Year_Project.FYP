const express = require("express");
const router = express.Router();
const Exam = require("../models/quizAppQuestion");
const QuizAttempt = require("../models/quizResult");
const Category = require("../models/category");
const crypto = require("crypto");

// Function to generate a unique token
const generateUniqueToken = () => {
  return crypto.randomBytes(16).toString("hex");
};

// Route to create a new quiz for Teachers
router.post("/quizzes", async (req, res) => {
  try {
    const { category, title, description, questions } = req.body;

    // Check if the category exists
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      console.log('Categories doesnt exist', categoryExists);
      return res.status(400).json({ error: "Category does not exist" });
    }

    // Generate access token
    const access_token = generateUniqueToken();

    // Create the quiz
    const quiz = new Exam({
      category,
      title,
      description,
      question_list: questions.map((question, index) => ({
        question_number: index + 1,
        question: question.questionText,
        options: question.options,
        answer: question.answer,
      })),
      access_token, // Add the access token to the quiz
    });

    // Save the quiz to the database
    await quiz.save();

    // Send the URL with the access token to the frontend
    const quizURL = `${req.protocol}://${req.get("host")}/quizzes/${quiz._id
      }/${access_token}`;
    res.status(201).json({ message: "Quiz created successfully", quizURL });

  } catch (error) {
    console.error("Error creating quiz:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Middleware to validate access token
const validateAccessToken = async (req, res, next) => {
  const { quizId, token } = req.params;
  console.log('Received quizId:', quizId, 'Received token:', token); // Log received parameters

  const quiz = await Exam.findById(quizId);

  if (!quiz) {
    return res.status(404).json({ message: "Quiz not found" });
  }

  if (quiz.access_token === token) {
    return next();
  } else {
    return res.status(403).json({ message: "Access denied" });
  }
};

// Route to access a quiz with a token
router.get("/quizzes/:quizId/:token", validateAccessToken, async (req, res) => {
  try {
    const quiz = await Exam.findById(req.params.quizId);
    res.json(quiz);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});



// Route to get all quizzes with students results and display results to teacher Dashboard
router.get("/quizzes", async (req, res) => {
  try {

    const userId = req.userId; // Assuming auth middleware sets req.user

    const quizzes = await Exam.find({ created_by: userId }).populate("category");
    
    const quizzesWithResults = await Promise.all(
      quizzes.map(async (quiz) => {
        const quizAttempts = await QuizAttempt.find({
          quiz: quiz._id,
        }).populate("user");
        const students = quizAttempts.map((attempt) => ({
          username: attempt.user.username,
          score: attempt.score,
          totalQuizzes: attempt.total,
          timestamp: attempt.timestamp,
        }));
        return {
          _id: quiz._id,
          title: quiz.title,
          description: quiz.description,
          students,
        };
      })
    );
    res.status(200).json(quizzesWithResults);
  } catch (error) {
    console.error("Error fetching quizzes:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});



module.exports = router;
