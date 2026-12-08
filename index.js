const express = require('express')
const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


const userModel = require("./Schema/userSchema")
const recipesModel = require("./Schema/recipesSchema")

const app = express()

app.use(express.json())

app.post("/register",async (req,res)=>{
    let UserCred = req.body
    try{
        bcrypt.hash(UserCred.password,10,async(err,hashP)=>{
            if(hashP){
                // can use hashP or !err both are accepted
                UserCred.password = hashP;
                // create  -- UserModel instead of UserCred -- a big error
                let data = await userModel.create(UserCred);
                res.status(201).send({"message":"User Created Successfully"})
            }
            else{
                //console.log(err)
                res.status(500).send({"message": "Password Hashing Failed"});
            }
        })
    }
    catch(err){
        console.log(err)
    }
})

app.post("/login",async(req,res)=>{
    let userCred = req.body
    try{
        let data = await userModel.findOne({email:userCred.email})
        if(data){
            //console.log(userCred)
                bcrypt.compare(userCred.password,data.password,(err,success)=>{
                    //!err is working but success is not working
                    if(success){
                        jwt.sign(userCred.email,"kavya",(err,token)=>{
                            if(token){
                                res.send({"message":"User Logged in Successfully",
                                           "token":token
                                })
                            }
                            else{
                                res.send({"message":"Token Is Not Generated"})
                            }
                        })
                    }
                    else{
                        // console.log(err)
                        res.send("Incorrect password")
                    }
                })
            }
        else{
            res.send("User Not Found with This email")
        }
    }
    catch(err){
        console.log(err)
    }
})

app.get("/recipes",async (req,res)=>{
    try{
        let data = await recipesModel.find()
        res.send(data)
    }
    catch(err){
        console.log(err)
    }
})


mongoose.connect("mongodb://localhost:27017/RecipesSharingCommmunity")
.then(()=>{
    console.log("MongoDB is Connected Successfully")
})
.catch((err)=>{
    console.log(err)
})

app.listen(3001,()=>{
    console.log("Server is Running on Port 3001")
})