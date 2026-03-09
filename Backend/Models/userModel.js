const mongoose=require('mongoose');
const { type } = require('node:os');
const userSchema=new mongoose.Schema({
    userId:{
        type:String,
        require:true
    },
    userName:{
        type:String,
        require:true
    },
    email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
    name:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true
    }

    });
    
    module.exports=mongoose.model("user",userSchema)