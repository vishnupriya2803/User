const express=require('express');
const mongoose=require('mongoose');
require('dotenv').config();
const cors=require('cors')

const authRoutes=require('./routes/auth');
const dashRoutes=require('./routes/dashboard');

const app=express();
app.use(express.json());
app.use(cors())

app.use('/auth',authRoutes);
app.use('/dash',dashRoutes)
mongoose.connect("mongodb://127.0.0.1:27017/User")
.then(()=>{
    console.log("DB connected");
    
})

app.listen(3000,()=>{
    console.log("server running in port 3000");
    
})