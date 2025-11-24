const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

const app=express();
const PORT=3000;

app.use(express.json()); //Allows app to accept json

mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("Successfully connect to MongoDB");
}).catch((err)=>{
    console.log("Failed to connect",err);
});

app.get('/',(req,res)=>{
    res.send('Social App is running!');
});

app.use('/api', authRoutes);
app.use('/api', userRoutes);

app.listen(PORT,()=>{
    console.log("Server is listening on PORT 3000");
})