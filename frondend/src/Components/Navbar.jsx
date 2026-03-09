import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';


const Navbar = () => {
   let token =localStorage.getItem('secretkey')
  const navigate = useNavigate();
  const handleLogin=()=>{
    localStorage.removeItem('secretkey')
    navigate('/home')
  }
  
  return (
    <div>
        <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Movie App
          </Typography>
          {!token&&(<>
         <Link to="/home"> <Button color="inherit" sx={{color:'white'}}>Home</Button></Link>
         <Link to="/login"><Button color="inherit"sx={{color:'white'}}>Login</Button></Link>
         <Link to="/userregister"><Button color="inherit"sx={{color:'white'}}>UserRegister</Button></Link>
         </>)}
         {token &&(<>
         <Link to="/home"> <Button color="inherit" sx={{color:'white'}}>Home</Button></Link>
         <Link to="/register"><Button color="inherit"sx={{color:'white'}}>Register</Button></Link>
        <Button color="inherit" onClick={handleLogin} sx={{color:'white'}}>Logout</Button>
        </>)}
        </Toolbar>
      </AppBar>
    </Box>
    </div>
  )
}

export default Navbar