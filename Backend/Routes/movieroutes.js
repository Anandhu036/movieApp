const express=require('express');
const router=express.Router();
const movimodel=require('../Models/moviemodel');
const jwt=require('jsonwebtoken');


function verifytoken(req,res,next){
    let logintoken=req.headers.token;
    try {
        if(!logintoken)throw 'Unauthorised Access'
        const payload=jwt.verify(logintoken,"secretkey")
        if(!payload)throw 'Unauthorised Access'
        next()
    } catch (error) {
        res.json({message:error})
    }
}


router.get('/',async(req,res)=>{
    try{
    const movie=await movimodel.find();
    res.json(movie);
    }
    catch(error){
       res.status(500).json({message:"Error fetching Movie",error}); 
    }
});

router.post('/add',verifytoken,async(req,res)=>{
    try {
        const newmovie= new movimodel(req.body);
        await newmovie.save();
        res.status(201).json({message:"Movie added successfully",newmovie});
    } catch (error) {
       res.status(500).json({message:"Error creating Movie", error});
    }
});

router.put('/update/:id',verifytoken,async(req,res)=>{
    try {
        const {id}=req.params;
        const updatemovie=await movimodel.findByIdAndUpdate(id,req.body,{new:true});
        res.status(201).json({message:"Movie Updated Successfully",updatemovie});
    } catch (error) {
        res.status(500).json({message:"Error occured",error})
    }
});

router.get('/:id',async(req,res)=>{
    try {
        const{id}=req.params;
        const movie = await movimodel.findById(id);
       res.status(201).json(movie)
    } catch (error) {
        res.status(500).json({message:"Movie id cant find",error})
    }
})
router.delete('/delete/:id',verifytoken,async(req,res)=>{
    try {
        const {id}=req.params;
        await movimodel.findByIdAndDelete(id);
        res.json({message:"Movie deleted successfully",movimodel})
    } catch (error) {
       res.status(500).json({message:"Error deleting Employee",error}) 
    }
})
module.exports=router;