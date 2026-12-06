const express = require ('express');

const isAutthenticated = require("../routers/auth");
const adminController = require('../controller/adminController');
//const adminMiddleware = require('../controller/adminMiddleware');
//const authMiddleware = require('../controller/authMiddleware');
//const {signupSchema} = require("../middleware/authValidator");
//const validate = require("../middleware/validateMiddleware");

const router = express.Router();

//For Admin purposes
router.route('/allusers').get( adminController.getALLUsers);
router.route('/students').get( adminController.getALLStudents);
router.route('/teachers').get( adminController.getALLTeachers);
router.route('/user/delete/:id').delete (adminController.deleteUserbyId);
router.route('/adduser').post(adminController.addUser);

//Used in authStore to generate the jwt token for all the users
//router.route('/user').get(adminController.user);
//router.route('/user').get(authMiddleware,adminMiddleware, adminController.user);


//To display all the data of specific user(used in EditUser)
router.route('/user/:id').get(adminController.getUserById);
//To store the updated data of specific user(used in EditUser)
router.route('/user/update/:id').patch( adminController.updateUserById);


module.exports = router;