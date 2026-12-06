const jwt = require('jsonwebtoken');
const express = require("express");

const isAutthenticated = (req, res, next) =>{
    
    //to get token from header
    const authHeader = req.get("Authorization");
    if(!authHeader){
        console.log('Authorization header is missing');
        return res.status(401).json({ error: 'Authorization header is missing' });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
        console.log('Token is missing');
        return res.status(401).json({ error: 'Token is missing' });
    }

    //decoded token
    let decodedToken;
    try {
        decodedToken = jwt.verify(token, "mysecretkey");
        
    } catch (error) {
        console.log('Invalid token', error);
        return res.status(401).json({ error: 'Invalid token' });
    }

    if (!decodedToken){
        return res.status(401).json({ error: 'Not authenticated' });
    }
    
    const userId = getUserIdFromToken(req.headers.authorization);
    if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      
    req.userId = decodedToken.userId;
    console.log('User ID accessing protected route:', req.userId);
        next();
};

const role = (roles) => {
    return (req, res, next) => {
        User.findById(req.userId).then(user => {
            if (!roles.includes(user.role)) {
                return res.status(403).json({ error: 'Access denied.' });
            }
            next();
        }).catch(error => {
            return res.status(500).json({ error: 'Internal server error.' });
        });
    };
};

module.exports = {isAutthenticated, role}; 


