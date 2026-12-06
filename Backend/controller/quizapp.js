//const Quiz = require('../models/new_quizapp');
const Exam = require('../models/quiZ_app');
const Category = require('../models/catogery');
const createQuiz = async (req, res) => {
    try {
        const { title, category, created_by, question_list} = req.body;
       // const { userId } = req;

        const newQuiz = new Exam({ title, category, created_by, question_list});
        await newQuiz.save();
        res.status(201).json({ message: "Quiz created successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const getQuiz = async (req, res) => {
    try {
        const userId = req.userId;
        const quizId = req.params.quizId;
        const quiz = await Exam.findById(quizId)
           .populate('category', 'name')
            .populate('question_list');
        if (!quiz) {
            return res.status(404).json({ error: "Quiz not found" });
        }
        if (userId !== quiz.created_by.toString()) {
            return res.status(403).json({ error: "You are not authorized to access this quiz" });
        }
        res.status(200).json(quiz);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const updateQuiz = async (req, res) => {
    try {
        const userId = req.userId;
        const quizId = req.params.quizId;
        
        const { title, category, question_list } = req.body;

        const quiz = await Exam.findById(quizId);
        if (!quiz) {
            return res.status(404).json({ error: "Quiz not found" });
        }
        if (userId !== quiz.created_by.toString()) {
            return res.status(403).json({ error: "You are not authorized to update this quiz" });
        }

        quiz.title = title;
        quiz.category = category;
        quiz.question_list = question_list;
        await quiz.save();
        
        res.status(200).json({ message: "Quiz updated successfully", quiz });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const deleteQuiz = async (req, res) => {
    try {
        const userId = req.userId;
        const quizId = req.params.quizId;

        const quiz = await Exam.findById(quizId);
        if (!quiz) {
            return res.status(404).json({ error: "Quiz not found" });
        }
        if (userId !== quiz.created_by.toString()) {
            return res.status(403).json({ error: "You are not authorized to delete this quiz" });
        }

        await Exam.findByIdAndDelete(quizId);
        res.status(200).json({ message: "Quiz deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const publishQuiz = async (req, res) => {
    try {
        const userId = req.userId;
        const quizId = req.body.quizId;

        const quiz = await Exam.findById(quizId);
        if (!quiz) {
            return res.status(404).json({ error: "Quiz not found" });
        }
        if (userId !== quiz.created_by.toString()) {
            return res.status(403).json({ error: "You are not authorized to publish this quiz" });
        }

        quiz.is_published = true;
        await quiz.save();
        res.status(200).json({ message: "Quiz published successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

module.exports = { createQuiz, getQuiz, updateQuiz, deleteQuiz, publishQuiz };

