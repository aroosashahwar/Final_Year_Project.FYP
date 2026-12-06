const express = require("express");
const router = express.Router();
const userController = require("../controller/userController");

// Route to fetch user data
router.get("/user/:userId", userController.getUserData);

// Route to update user data
router.put("/user/:userId", userController.updateUserData);

module.exports = router;
