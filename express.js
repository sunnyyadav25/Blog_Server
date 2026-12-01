const express = require('express');
const mongoose = require('mongoose');

const app = express();

const userRouter = require('./routers/userRouter');
const blogRouter = require('./routers/blogRouter');
const cors = require("cors")

app.use(express.json());
app.use(cors());

app.use('/user', userRouter);
app.use('/blog', blogRouter);

app.get("/", (req, res) => {
    res.send("server is running")
})

mongoose.connect('mongodb+srv://sy190735_db_user:0jMTWxF1Wwy0UQEW@cluster0.gs6erlw.mongodb.net/')
    .then(() => console.log('Connected to db'))
    .catch((err) => console.log(err));

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});





// app.use('/product',




// app.get('/new.css', (req, res) => {
//     const newCss = fs.readFileSync('new.css', 'utf8');
//     res.send(newCss);
// });




// middleware is a function that has access to the request object (req), the response object (res), and the next middleware function in the application’s request-response cycle. The next middleware function is commonly denoted by a variable named next.
// middleware functions can perform the following tasks:
// - Execute any code.
// - Make changes to the request and the response objects.
// - End the request-response

// write a code for middleware funtions like user and product .
//  In user middleware function we will check if the user is logged in or not.
//  If the user is logged in then we will call the next middleware function otherwise we will send a response to the client that user is not logged in.
//

// In product middleware function we will check if the product is available or not.
//  If the product is available then we will call the next middleware function otherwise we will send a response to the client that product is not available.

// code


// sy190735_db_user
// 0jMTWxF1Wwy0UQEW