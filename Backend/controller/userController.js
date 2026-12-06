const User = require("../models/user");
const bcrypt = require('bcrypt');

// Controller function to fetch user data
const getUserData = async (req, res) => {
  try {

    //const userId = req.userId;
    const userId = req.params.userId;
    const userData = await User.findById(userId);

    if (userData) {
      res.json(userData);
    } else {
      console.error("User data not found");
      res.status(404).json({ message: "User data not found" });
    }

  } catch (error) {
    console.error("Error fetching user data:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Controller function to update user data
const updateUserData = async (req, res) => {
  try {
    const userId = req.params.userId;
    const updatedUserData = req.body;

    await User.findByIdAndUpdate(userId, updatedUserData);

    res.status(204).send(); // No content - success response
  } catch (error) {
    console.error("Error updating user data:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { getUserData, updateUserData };
