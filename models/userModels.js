const mongoose =require("mongoose");

let userSchema= new mongoose.Schema({
    name:{
        type:String,
        minLength:3,
        required: true
    },
    email:{
        type:String,
        required: true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        minLength:4
    },
    age:{
        type:String,
    }
})

let Users= mongoose.model("users",userSchema)

module.exports=Users;