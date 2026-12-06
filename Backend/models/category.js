const mongoose = require('mongoose');

// Schema for the categories collection
const categorySchema = new mongoose.Schema({
  category: {
     type: String,
      required: true 
    },

  description: { 
    type: String 
}
});

// Model for the categories collection
const Category = mongoose.model('Category', categorySchema);

module.exports = Category;