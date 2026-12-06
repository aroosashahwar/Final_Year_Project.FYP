const express = require('express');
const isAutthenticated = require("../routers/auth");
const profileController = require('../controller/profileController');
//const authenticateToken = require('../middleware/authenticateToken');
const router = express.Router();

//router.route('/profile').get(authenticateToken, profileController.getProfile);
//router.route('/updatename').put(authenticateToken, profileController.updateUsername);
//router.route('/updatemail').put(profileController.updateEmail);

//To get the data for password update
router.route('/user/:id').get( profileController.getUserById);
//To update the password of specific user
router.route('/updatepassword/:id').patch( profileController.updatePasswordById);

module.exports = router;