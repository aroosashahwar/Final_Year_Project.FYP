const mongoose = require("mongoose");
const quizSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        unique: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category', required: true
    },
    created_by: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required: false
    },
    question_list: [
        {
            question_number: Number,
            question: String,
            options: {},
            answer: {}
        }
    ],

    is_published: {
        type: Boolean,
        default: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    },

    access_token: {
        type: String,
        unique: true
    }
},);
const Exam = new mongoose.model("exam", quizSchema);
module.exports = Exam;