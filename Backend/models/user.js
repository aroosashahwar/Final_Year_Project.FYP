const mongoose = require('mongoose');

// Schema for the users collection
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  role: {
    type: String, 
    enum: ['student', 'teacher', 'admin'], 
    required: true
  },
    
  university: {
    type: String,
    required: true
    
  },
  
  //oldPassword: String,
 // newPassword: String,
 // confirmNewPassword: String,
  userImage: String,
  
});

// Model for the users collection
const User = mongoose.model('User', userSchema);

module.exports = User;