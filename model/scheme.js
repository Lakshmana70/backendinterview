const  mongoose = require("mongoose");

const userSchema=mongoose.Schema(
    
    {
       name:String,
       password:String

},{timestamps:true})
const User=mongoose.model("user",userSchema)
module.exports=User