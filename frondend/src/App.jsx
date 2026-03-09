import React from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import ViewMovie from './Components/ViewMovie'
import AddMovive from './Components/AddMovive'
import Login from './Components/Login'
import EditMovie from './Components/EditMovie'
import PrivateRoutes from './Components/PrivateRoutes'
import Register from './Components/Register'


const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/home' element={<ViewMovie/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/userregister' element={<Register/>}/>
        <Route element={<PrivateRoutes/>}>
        <Route path='/register' element={<AddMovive/>}/>
        <Route path="/edit/:id" element={<EditMovie />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App