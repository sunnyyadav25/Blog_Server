
const express = require('express');
const router = express.Router();
const Users = require("../models/userModels");

const { getAllusers, registerUser, updatedUser, deletedUser, loginUser, verifyToken } = require('../controllers/userController');
const validator=require("../Middlewares/validator")

router.get('/', getAllusers);

router.get('/verify',verifyToken)

router.post('/register', validator,registerUser);

router.post('/login', loginUser);

router.put('/update', updatedUser);

router.delete('/delete', deletedUser);

module.exports = router;


// function firstMiddleware(req, res, next) {
//     let age= req.query.age;
//     if(age>=18){
//         next();
//     } else {
//         res.send('Age must be 18 or above');
//     }
// }




