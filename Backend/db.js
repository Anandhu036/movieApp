const mongoose=require('mongoose');
require('dotenv').config();
const MONGO_URI= process.env.mongoURL;
    
const connectDB = async () => {
    try{
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected successfully");
    }catch(error) {
        console.log("MongoDB connection failed:",error);
    }
};
module.exports = connectDB;