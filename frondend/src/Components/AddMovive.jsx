import axios from 'axios';
import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axiosInstance from '../../axiosinterceptor';
import { useNavigate } from 'react-router-dom';

const AddMovive = () => {
  const navigate = useNavigate();
   const [Movie,setMovie]= useState({
  title:'',
  genre:'',
  language:'',
  year:'',
  rating:'',
  description:'',
  image:''
});


    const handlechange=(e)=>{
        setMovie({...Movie,[e.target.name]:e.target.value});
    }
    const validate = () => {
  if (!Movie.title.trim()) return "Title is required";
  if (Movie.title.length < 1) return "Title must be at least 1 characters";

  if (!Movie.genre.trim()) return "Genre is required";
  if (!Movie.language.trim()) return "Language is required";

  if (!Movie.year) return "Release year is required";

  if (!Movie.rating) return "Rating is required";
  if (Movie.rating < 0 || Movie.rating > 5)
    return "Rating must be between 0 and 5";

  if (!Movie.description.trim()) return "Description is required";
  if (Movie.description.length < 10)
    return "Description must be at least 10 characters";

  return null;
};


    const handlesubmit=(e)=>{
        e.preventDefault();
        const error = validate();
          if (error) {
             alert(error);
             return;
            }
        
     axiosInstance.post('http://localhost:3000/movie/add', Movie)
           .then((response) => {
        alert(response.data.message);

        if (response.data.usertoken) {
          localStorage.setItem("secretkey", response.data.usertoken); // store JWT token
        }
          navigate("/home"); // redirect to home
      })
    .catch ((error)=> {
       console.log(error) 
     alert("Movie adding failed");
        })
    }
  return (
   <div style={{display : 'flex',justifyContent:'center',marginTop:'50px'}}>
        <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
      style={{'textAlign':'center','border': '1px solid black','borderRadius':'1px','padding':'20px'}}
    >
        <h2 style={{'textAlign':'center'}}>Movie-Register</h2>
      <TextField id="outlined-basic" label="Title" name="title" variant="outlined" value={Movie.title} onChange={handlechange}/><br/>
      <TextField id="outlined-basic" label="Genre" name="genre" variant="outlined" value={Movie.genre} onChange={handlechange}/><br/>
      <TextField id="outlined-basic" label="Language" name="language" variant="outlined" value={Movie.language} onChange={handlechange}/><br/>
      <TextField id="outlined-basic" label="ReleaseYear" name="year" variant="outlined" value={Movie.year} onChange={handlechange}/><br/>
      <TextField id="outlined-basic" label="Rating"  name="rating" variant="outlined"  value={Movie.rating} onChange={handlechange}/><br/>
      <TextField label="Image URL" name="image" variant='outlined' value={Movie.image} onChange={handlechange}/><br/>
      <TextField id="outlined-basic" label="Description" name="description" variant="outlined" value={Movie.description} onChange={handlechange}/><br/>
      <Button variant="contained"onClick={handlesubmit}>Submit</Button>
    </Box>

    </div>
  )
}

export default AddMovive