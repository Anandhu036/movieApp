import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import axiosInstance from '../../axiosinterceptor';

const Login = () => {
  const navigate = useNavigate();
  
  // 1. Change userName to name here
  const [user, setUser] = useState({
    name: '', 
    password: ''
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Now sending { name: '...', password: '...' }
    axiosInstance.post("http://localhost:3000/user/login", user)
      .then((response) => {
        alert(response.data.message);
        if (response.data.usertoken) {
          localStorage.setItem("secretkey", response.data.usertoken);
          navigate("/home");
        }
      })
      .catch((error) => {
        console.log(error);
        alert('Login failed: ' + (error.response?.data?.message || 'Server Error'));
      });
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <div className="card p-4 shadow" style={{ width: "350px" }}>
        <h4 className="text-center mb-4">Login</h4>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter name"
              name="name" // 2. Change this to "name"
              value={user.name} // 3. Change this to user.name
              onChange={handleChange}
              required
            />
          </div>
          {/* ... password field stays the same ... */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              name="password" 
              value={user.password} 
              onChange={handleChange}
              required
            />
          </div>
          <button className="btn btn-primary w-100">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login