const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define the schema for a quiz question
const questionSchema = new Schema({
  category: {
    type: String,
    required: true,
  },
  question: {
    type: String,
    required: true,
  },
  options: {
    type: [String],
    required: true,
  },
  answer: {
    type: String,
    required: true,
  },
});

// Create the model from the schema
const Question = mongoose.model('CardQuestion', questionSchema);

module.exports = Question;
