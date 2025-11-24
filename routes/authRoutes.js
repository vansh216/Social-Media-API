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

        const user=await User.findOne({username});

        if(!user){
            return res.status(404).send("User not found.");
        }

        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.status(400).send("Wrong password");
        }

        const payload={
            user:{
                id:user.id
            }
        };

        jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:'1h'},(err,token)=>{
            if(err) throw err;
            res.json({token});
        });

    } catch(err){
        res.status(500).send("Server Error");
    }
});

module.exports=router;