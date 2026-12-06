const express = require("express");
const cors = require('cors');
const path = require("path");

const { isAutthenticated, role } = require('./routers/auth');

const app = express();
app.use(cors());

app.use(express.json());
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: false }));

// Main Change: Serve static files from the React app in the user_registration/build directory
app.use(
    express.static(path.join(__dirname, "..", "user_registration", "build"))
  );

//User login and Registration Routes
const router = require('./routers/formRoutes');
app.use(router);
app.use('/signup', router);
app.use('/login', router);

//dashboard authentication according to role
app.use('/student-dashboard', isAutthenticated, role(['student']), (req, res) => {
    res.send('Welcome to student dashboard');
});
app.use('/teacher-dashboard', isAutthenticated, role(['teacher']), (req, res) => {
    res.send('Welcome to teacher dashboard');
});
app.use('/admin-dashboard', isAutthenticated, role(['admin']), (req, res) => {
    res.send('Welcome to admin dashboard');
});


app.use('/resetPassword', router);
app.use('/resetPassword/:id/:token', router);

//Admin Routes
const adminRoutes = require('./routers/adminRoutes');
const profileRoutes = require('./routers/profileRoutes');
app.use('/api/auth', adminRoutes);
app.use('/api/admin' , adminRoutes);
app.use('/api/userprofile', profileRoutes);

//setup Quiz create and token access module Routes
const quizRoutes = require("./routers/quizRoutes");
app.use("/api", quizRoutes);
app.use("/quizzes/:quizId/:token", quizRoutes)

const {startExam, submitExamRecord, fetchQuizzesForDashboard} = require("./controller/exam");
app.get('/quiz/:quizId/:token', startExam);
app.post('/exam',  submitExamRecord);

// Route to fetch quizzes for the student dashboard
app.get('/quizzes/:quizId', fetchQuizzesForDashboard);

//setup report module
const getUserQuizzes = require("./controller/report");
app.get('/user/:userId/quizzes', getUserQuizzes);


//dashboards Setting Route
const userRoutes = require("./routers/userRoutes");
app.use("/api", userRoutes);
 
//Teacher Dashboard (create quiz functionality)
const categoryRoutes = require("./routers/categoryRoutes");
app.use("/api", categoryRoutes);


//Student dashboard (get Quiz functionality)
const { getLatestQuiz } = require('./controller/getQuiz');
app.use('/api/latest-quiz', getLatestQuiz);


//card Quizzes for exisiting user
// Endpoint to get random questions based on category
const Question = require("./models/existingUserQuiz"); 

app.get('/api/questions', async (req, res) => {
  const { category } = req.query;
  try {

    console.log('Fetching questions for category:', category);
    
    // Fetch 10 random questions from the specified category
    const questions = await Question.aggregate([
      { $match: { category } },
      { $sample: { size: 10 } },
     // { $project: { answer: 0 } } // Exclude the 'answer' field
    ]);

    console.log('Fetched Questions:', questions); 
    res.json(questions);
  } catch (error) {
    console.error('Error fetching questions:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});



// Main Change: Catch-all handler to return the React app for unknown routes
app.get("*", (req, res) => {
    res.sendFile(
      path.join(__dirname, "..", "user_registration", "build", "index.html")
    );
  });



app.listen(PORT, () => {
    console.log(`server is running at port no ${PORT}`);
});


