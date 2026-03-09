import React, { useState } from "react";
import { TextField, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axiosinterceptor";

const Register = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!user.name.trim()) return "Name is required";
    if (!user.email.trim()) return "Email is required";
    if (!user.password) return "Password is required";
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const error = validate();
    if (error) {
      alert(error);
      return;
    }

    axiosInstance.post("http://localhost:3000/user/userregister", user)
      .then((response) => {
        alert(response.data.message);

        navigate("/login");
      })
      .catch((error) => {
        console.log(error);
        alert("Registration failed");
      });
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <Box
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: "25ch" } }}
        style={{ textAlign: "center", border: "1px solid black", padding: "20px" }}
      >
        <h2>Register</h2>

        <TextField
          label="Name"
          name="name"
          variant="outlined"
          value={user.name}
          onChange={handleChange}
        /><br />

        <TextField
          label="Email"
          name="email"
          variant="outlined"
          value={user.email}
          onChange={handleChange}
        /><br />

        <TextField
          label="Password"
          name="password"
          type="password"
          variant="outlined"
          value={user.password}
          onChange={handleChange}
        /><br />

        <Button variant="contained" onClick={handleSubmit}>
          Register
        </Button>
      </Box>
    </div>
  );
};

export default Register;
