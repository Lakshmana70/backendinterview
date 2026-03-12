const express =require('express');
const app=express();
const cors=require('cors');
const mongoose=require('mongoose');
const Users=require("./model/scheme")
app.use(express.json());
app.use(cors());
mongoose.connect('mongodb+srv://lakshman:ramu123@cluster0.mmeuw.mongodb.net/lakprat?retryWrites=true&w=majority&appName=Cluster0')
.then(()=>{
    console.log('connected to database')
})
.catch((err)=>{
    console.log(err)
    
})
app.post("/sign",async(req,res)=>{
    console.log(req.body)
    const {name,password}=req.body
    if(!name || !password){
        return res.status(400).json({msg:"name and password required"})
    }
   try{
    const user=new Users({name,password})
    await user.save()
    res.status(200).json({msg:"user created successful"})
   }
   catch(err){
    return res.status(500).json({msg:"server error",err})
   }
 
})
app.post("/login",async(req,res)=>{
    const {name,password}=req.body
    if(!name || !password){
        return res.status(400).json({msg:"name and password required"})
    }
     console.log(name,password)
    try{
         const user=await Users.findOne({name,password})
         console.log(user)
         if(user){
            res.status(200).json({msg:"login successful"})
         }
            else{   
                res.status(400).json({msg:"invalid credentials"})
            }
    }
    catch(err){
        return res.status(500).json({msg: "server error",err})
    }
   
})


app.listen(5000,()=>{
    console.log('server is running 5000')
})

