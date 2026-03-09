const mongoose=require('mongoose');
const { type } = require('node:os');
const movieSchema=new mongoose.Schema({
    title:{
        type:String,
        required: [true, "Title is required"],
        minlength: 1
    },
    genre:{
       type:String,
         required: [true, "Genre is required"]
    },
    language:{
        type:String,
       required: [true, "Language is required"]
    },
    year:{
         type: Number,
         required: true,
    },
    rating:{
          type: Number,
          min: 0,
          max: 5,
          required: true
    },
    image: {
    type: String   
    },
    description:{
        type: String,
        minlength: 10,
        required: true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});

module.exports=mongoose.model("movieapps",movieSchema)