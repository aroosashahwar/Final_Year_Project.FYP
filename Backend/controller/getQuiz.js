const Exam = require('../models/quizAppQuestion'); 
const User = require('../models/user'); 

const getLatestQuiz = async (req, res) => {
    try {

      console.log("Fetching latest quiz details"); // Log for debugging

      // Calculate the date one week ago from now
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  
      // Fetch the latest quiz created within the last week
      const latestQuiz = await Exam.findOne({ 
        createdAt: { $gte: oneWeekAgo }, // Filter to include quizzes created within the last week 
      
      })
        .sort({ createdAt: -1 }) // Sort by createdAt in descending order to get the latest quiz
        .populate('category', 'category');

      if (!latestQuiz) {
        console.log("No quiz found");
        return res.status(404).json({ error: "No quiz found" });
      }
  
      console.log("Fetched Quiz:", latestQuiz);
  
      res.status(200).json({
        _id: latestQuiz._id,
        title: latestQuiz.title,
        category: latestQuiz.category.category,
        createdAt: latestQuiz.createdAt
      });
} catch (error) {
  console.error("Error fetching latest quiz:", error);
  res.status(500).json({ error: "Internal server error" });
}
  };
  
  module.exports = { getLatestQuiz };