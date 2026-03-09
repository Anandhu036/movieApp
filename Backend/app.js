const express=require('express');
const app=express();
const movierouter=require('./Routes/movieroutes')
const connectDB=require('./db');
require('dotenv').config();
const cors=require('cors');
const useRouter=require('./Routes/userRoutes');
connectDB();
const PORT=process.env.PORT||3000;

app.use(express.json());
app.use(cors());
app.use('/movie',movierouter)
app.use('/user',useRouter)
app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`);
});