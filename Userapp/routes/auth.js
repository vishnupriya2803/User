const express=require('express')
const User=require("../models/User")
const router=express.Router()

const jwt=require('jsonwebtoken')

router.post('/login',async(req,res)=>{
    const {email,password}=req.body;

    const user=await User.findOne({email});
    if(!user) return res.status(400).json({message:"User not found"});

    const valid=await user.checkPassword(password);
    if(!valid) return res.status(400).json({message:"wrong password"});


    const token=jwt.sign(
    {
        id:user._id,
        email:user.email
    },
    process.env.JWT_SECRET
);
res.json({token})
});



router.post('/register',async(req,res)=>{
    const {email,password}=req.body
    const users=new User({email,password})
    await users.save();
    res.json({message:"User Registered!"})
})

module.exports=router;