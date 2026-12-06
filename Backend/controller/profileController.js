const User = require ('../models/user');

//To get the data for password update
const getUserById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const data = await User.findOne({_id: id},{password: 0});
    
    return res.status(200).json(data);
    } catch (error) {
        next(error);
    }
};


//To update the password of specific user
const updatePasswordById = async (req, res, next) => {
  try {
    const id = req.params.id;
    //Accept two password from frontend
    const {oldPassword, newPassword } = req.body;
     
    //find the user by id
    //const user = await User.findById(id);

    const user = await User.findByIdAndUpdate(id, oldPassword, {
      new: true, // Return the updated document
      runValidators: true, // Run schema validators on the updated data
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    //if the user found, them match the password
    if (user.password !== oldPassword) {
      return res.status(401).json({ message: 'Invalid old password' });
    }
    //if matching done then okay
    user.password = newPassword;
    await user.save();

    res.status(200).json({ message: 'Password updated successfully' });
    //otherwise error
  } catch (error) {
    console.error('Error updating password:', error);
    next(error);
  }
};




//extra
const getProfile = async (req, res) => {
  try {
      // Get user ID from the authenticated user (assuming it's stored in req.user)
      const userId = req.user.id;    
      // Retrieve user profile from the database based on the user ID
      const userProfile = await User.findById(userId);    
      // Send user profile data as response    
      res.status(200).json(userProfile);
  } catch (error) {
      console.error('Error fetching profile:', error);
      res.status(500).json({ message: 'Failed to fetch profile' });
  }
};
//extra
const updateUsername = async (req, res) => {
    try {
      const { userId, newUsername } = req.body;     
      // Update username in the database
      const updatedUsername = await User.findByIdAndUpdate(userId, { username: newUsername }, { new: true }); 
      // Send updated user data as response
      res.status(200).json(updatedUsername);
    } catch (error) {
      console.error('Error updating username:', error);
      res.status(500).json({ message: 'Failed to update username' });
    }
  };
//extra
const updateEmail = async (req, res) => {
    try {
      const { userId, newEmail } = req.body;    
      // Update email in the database
      const updatedUseremail = await User.findByIdAndUpdate(userId, { email: newEmail }, { new: true }); 
      // Send updated user data as response
      res.status(200).json(updatedUseremail);
    } catch (error) {
      console.error('Error updating email:', error);
      res.status(500).json({ message: 'Failed to update email' });
    }
};


module.exports = {updateUsername, updateEmail, getUserById, updatePasswordById, getProfile};