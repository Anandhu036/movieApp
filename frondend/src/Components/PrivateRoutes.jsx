import React from 'react'
import { Navigate,Outlet } from 'react-router-dom';

const PrivateRoutes = () => {
    const token =localStorage.getItem('secretkey');
    let verifyuser=false;
    if(token){
        verifyuser=true;
    }
  return (
    verifyuser?<Outlet/>:<Navigate to={'/home'}/>
  )
}

export default PrivateRoutes