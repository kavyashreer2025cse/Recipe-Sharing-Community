const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    name:{
        type : String,
        required : [true,"Please Enter your Name"],
        minlength : [3,"Name Should be atleast 3 characters"]
    },
    email : {
        type:String,
        required : [true,"Please Enter your Email"],
        unique : [true,"Email Already Exist , Try again with another email"]
    },
    password:{
        type : String,
        required : [true,"Please Enter your password"],
        minlength : [8,"password length should be minimum 8 Characters"]
    },
    role:{
        type: String,
        required : [true,"please Mention your Role"],
        enum : ["user","admin"]
    }
})

const userModel = mongoose.model("users",userSchema)

module.exports = userModel