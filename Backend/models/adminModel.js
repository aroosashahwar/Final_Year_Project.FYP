const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        require: true,
        unique: true
    },
    email: {
        type: String,
        require: true,
        unique: true,
    },
    password: {
        type: String,
        require: true,
    },
    university: {
        type: String,
        require: true,
    },
    role: {
        type: String,
        enum: ['student', 'teacher','admin'],
        required: true
    },

});

//Jwt verification
userSchema.methods.generateToken = async function () {
    try {
        return jwt.sign({
            userId: this._id.toString(),
            email: this.email,
            role: this.role,
            // isAdmin: this.isAdmin,
        },
        process.env.JWT_SECRET,{
        expiresIn: "30d",
        }
    );
    } catch (error) {
        console.error(error);
    }
};

//define model or collection name
const adminData = new mongoose.model("Admindata", userSchema);
module.exports = adminData;