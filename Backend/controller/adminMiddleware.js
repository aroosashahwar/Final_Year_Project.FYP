const express = require('express');


//to check the conectivity
console.log("Im admin");


const authorizeAdmin = (req, res, next) =>{
  try {
    //to get the data od logged in user in console
    console.log(req.user);
    //pick the role from the displayed data
    const userRole = req.user.role;
    //id user's role is student or teacher, then Access denied.
    if (userRole !== 'admin') {
      return res.status(403).json({message: "Forbidden-Access denied-user is not a Admin"});
    }
    //if the role is 'admin' then move to the next middleware
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authorizeAdmin;
