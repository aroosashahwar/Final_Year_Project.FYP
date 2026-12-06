const jwt = require('jsonwebtoken');
const User = require('../models/user');

const authMiddleware = async (req, res, next) =>{ 
   
    const token = req.header("Authorization");
    if(!token){
        return res.status(401).json({message: "Unanthorized....Token not provided"})
    }
   
   const  jwtToken = token.replace("Bearer", "").trim();
   console.log("Token from auth middleware", jwtToken);
   try {
    const isVerified = jwt.verify(jwtToken, process.env.JWT_SECRET);
    

const userData = await User.findOne({email: isVerified.email}).
select({password: 0});

console.log(userData);

req.user = userData;
req.token = token;
req.userID = userData._id;

    next();
   } catch (error) {
    console.error("Authentication error:", error.message);
    return res.status(401).json({message:"Unauthorized. Invalid Token"});
    
   }
}
module.exports = authMiddleware;


