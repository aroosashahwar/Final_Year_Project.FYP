const User = require ('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
//Admin-to get all users
const getALLUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Admin-to get all students
const getALLStudents = async (req, res) => {
    try {
        const users = await User.find({role: 'student'}, {password: 0});
        console.log(users);
        if (!users || users.length === 0) {
            return res.status(404).json({message: "User Not Found"});
        } 
        return res.status(200).json(users);
    } catch (error) {
        next(error);
    }

};

//Admin-to get all teachers
const getALLTeachers = async (req,res) => {
    try {
        const users = await User.find({role: 'teacher'}, {password: 0});
        console.log(users);
        if (!users || users.length === 0) {
            return res.status(404).json({message: "User Not Found"});
        } 
        return res.status(200).json(users);
    } catch (error) {
        next(error);
    }

};

//fetch the data of specific user and delete that user
const deleteUserbyId = async (req,res, next) => {
    try {
        const{ id} = req.params;
  
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
    return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json({message: "User deleted Successfully"});
    } catch (error) {
        next(error);
    }
};

const addUser = async (req, res) => {
    try {
        // Accept or extract the data from frontend
        const { username, email, password, role, university } = req.body;
        // Create a new user object
        const hashedPassword = await bcrypt.hash(password, 10);
        // const newUser = new User({
            const user_register = new User({
            username,
            email,
            password: hashedPassword,
            role,
            university
        });
        const registered = await user_register.save();
        res.status(201).json({ message: "User registered successfully", role: registered.role });
    } catch (error) {
        console.error('Error adding user:', error);
        res.status(500).json({ message: 'Failed to add user' });
    }
};

//Used in authStore to generate the jwt token for all the users
const user = async (req, res) => {
    try {
        const userData = req.user;//req.user is made in authStore
        console.log(userData);
        return res.status(200).json({userData});
    } catch (error) {
        console.log(`Error from user login route ${error}`);
    }
};


//To display all the data of specific user(used in EditUser)
const getUserById = async (req,res, next) => {
    try {
        const id = req.params.id;
    const data = await User.findOne({_id: id},{password: 0});
    
    return res.status(200).json(data);
    } catch (error) {
        next(error);
    }
};

//To store the updated data of specific user(used in EditUser)
const updateUserById = async (req, res, next) => {
    try {
      const id = req.params.id;
      const updatedUserData = req.body;
  
      const updatedUser = await User.findByIdAndUpdate(id, updatedUserData, {
        new: true, // Return the updated document
        runValidators: true, // Run schema validators on the updated data
      });
  
      if (!updatedUser) {
        return res.status(404).json({ message: 'User not found' });
      }
  
      return res.status(200).json(updatedUser);
    } catch (error) {
      next(error);
    }
  };


module.exports = {getALLUsers, deleteUserbyId, getALLStudents, getALLTeachers, addUser, user, getUserById, updateUserById};