const express = require('express');
const bcrypt = require('bcryptjs');
const jwt =require('jsonwebtoken');
const User = require('../models/User');

const router=express.Router();

router.post('/register',async(req,res)=>{
    try{
        const {username,password}=req.body;
        let user=await User.findOne({username});
        if(user){
            return res.status(400).send('User already exists.');
        }

        user=new User({username,password});

        await user.save();
        res.status(201).send("User registered successfully!");

    }catch(err){
        res.send(500).send("Server Error");
    }
});


router.post('/login',async(req,res)=>{
    try{
        const {username,password}=req.body;


        
        if(!username || !password){
            res.status(400).json({
                message: "All fields are required"

            })
            return;
        }

        const user=await User.findOne({username});

        if(!user){
            return res.status(404).send("User not found.");
        }

        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.status(401).send("Incorrect password");
        }

        
            const token = jwt.sign({
                userId: user._id
            }, process.env.JWT_SECRET, {expiresIn: '1h'})


        return res.status(200).json({
            message: "User registered successfully",
            Token: token
        })
      

    } catch(err){
        res.status(401).send("Invalid username or password");
    }
});

module.exports=router;