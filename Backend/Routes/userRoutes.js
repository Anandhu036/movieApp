const express=require('express');
const router=express.Router();
const userModel = require('../Models/userModel');
const jwt=require('jsonwebtoken')

router.post('/userregister', async (req, res) => {
  try {

    const { name, email, password } = req.body;

    // simple validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // check if user already exists
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new userModel({
      name,
      email: email.toLowerCase().trim(),
      password
    });

    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });

  } catch (error) {
    console.log("REGISTER ERROR:", error.message);
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
});

router.post('/login', async (req, res) => {
    try {
        const { name, password } = req.body; // Getting 'name' from the frontend

        // Search the database for the 'name' field
        const user = await userModel.findOne({ name: name });

        // Check if user exists and password matches
        if (!user || user.password !== password) {
            return res.status(401).json({ message: "Invalid name or password" });
        }

        // Generate Token
        const payload = { uname: user.name, id: user._id };
        const token = jwt.sign(payload, "secretkey");

        res.status(200).send({ 
            message: "Login successful", 
            usertoken: token 
        });

    } catch (error) {
        console.error("LOGIN ERROR:", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});
module.exports=router;