import React, { useEffect, useState } from 'react';
import { Box, TextField, Button } from '@mui/material';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import axiosInstance from '../../axiosinterceptor';

const EditMovie = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState({
    title: '',
    genr: '',
    language: '',
    year: '',
    rating: '',
    description: '',
    image: ''
  });

  useEffect(() => {
    axios.get(`http://localhost:3000/movie/${id}`)
      .then(res => setMovie(res.data))
      .catch(err => console.log(err));
  }, [id]);

  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axiosInstance.put(`http://localhost:3000/movie/update/${id}`, movie)
      .then(() => {
        alert("Movie Updated Successfully");
        navigate('/home');
      })
      .catch(err => console.log(err));
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 40 }}>

      <Box component="form" sx={{ width: 350, p: 3, boxShadow: 3 }}>

        <h2>Edit Movie</h2>

        <TextField fullWidth label="Title" name="title" value={movie.title} onChange={handleChange} sx={{ mb: 2 }} />
        <TextField fullWidth label="Genre" name="genr" value={movie.genr} onChange={handleChange} sx={{ mb: 2 }} />
        <TextField fullWidth label="Language" name="language" value={movie.language} onChange={handleChange} sx={{ mb: 2 }} />
        <TextField fullWidth label="Year" name="year" value={movie.year} onChange={handleChange} sx={{ mb: 2 }} />
        <TextField fullWidth label="Rating" name="rating" value={movie.rating} onChange={handleChange} sx={{ mb: 2 }} />
        <TextField fullWidth label="Image URL" name="image" value={movie.image} onChange={handleChange} sx={{ mb: 2 }} />
        <TextField fullWidth label="Description" name="description" multiline rows={3} value={movie.description} onChange={handleChange} sx={{ mb: 2 }} />

        <Button fullWidth variant="contained" onClick={handleSubmit}>
          Update Movie
        </Button>

      </Box>

    </div>
  );
};

export default EditMovie;
