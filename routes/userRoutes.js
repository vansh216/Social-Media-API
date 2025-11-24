const express = require('express');
const router = express.Router();
const User = require('../models/User'); 

const authMiddleware = require('../middleware/auth');

router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).send('Server error');
  }
});




router.put('/users/:id', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).send('User not found');
    }
    const userId = req.userId;

    if(userId == user._id){
    return  res.json(user); 

    }else{
      return res.json({
        error: "You are not authorized to access this profile...."
      })
    }


  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});




module.exports = router;