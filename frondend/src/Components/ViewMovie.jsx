import React, { useEffect, useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import { Grid, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import axiosInstance from '../../axiosinterceptor';

const ViewMovie = () => {
  let token=localStorage.getItem('secretkey');
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:3000/movie')
      .then(res => setMovies(res.data))
      .catch(err => console.log(err));
  }, []);

  const deleteMovie = (id) => {
  axiosInstance.delete(`http://localhost:3000/movie/delete/${id}`)
    .then(() => {
      alert("Movie Deleted");
      setMovies(movies.filter(movie => movie._id !== id));
    })
    .catch(err => console.log(err));
};


  return (
    <>

<Grid container spacing={4} justifyContent="flex-start">
  {movies.map((movie) => (

    <Grid  item
            xs={12}
            sm={6}
            md={4}
            lg={3}
            key={movie._id}
            display="flex"
            justifyContent="center" >

      <Card 
        sx={{ 
          width: "100%",
          maxWidth: 320,
          height: "100%", 
          display: "flex", 
          flexDirection: "column",
          borderRadius: 4,
          boxShadow: 4
        }}
      >

        <CardMedia
          component="img"
          height="200"
          image={movie.image || "https://via.placeholder.com/300x200?text=No+Image"}
          alt={movie.title}
          sx={{ objectFit: "cover" }}
        />

        <CardContent sx={{ flexGrow: 1 }}>

          <Typography gutterBottom variant="h6" fontWeight="bold">
            {movie.title}
          </Typography>

          <Typography variant="body2">
            Genre: {movie.genr}<br />
            Language: {movie.language}<br />
            Year: {movie.year}<br />
            Rating: {movie.rating}
          </Typography>

          <Typography 
            variant="body2" 
            sx={{ color: 'text.secondary', mt: 1 }}
            noWrap
          >
            {movie.description}
          </Typography>

        </CardContent>

        <CardActions sx={{  px: 2 }}>
          {token &&(
            <>
          <Button 
            variant="contained" 
            size="small"
            onClick={() => navigate(`/edit/${movie._id}`)}
          >
            Edit
          </Button>

          <Button 
            variant="contained" 
            color="error" 
            size="small"
            onClick={() => deleteMovie(movie._id)}
          >
            Delete
          </Button>
         </>
          )}
        </CardActions>

      </Card>

    </Grid>

  ))}

</Grid>

    </>
  );
};

export default ViewMovie;
