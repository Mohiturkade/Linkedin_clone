import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Signup from './pages/Signup'
import Home from './pages/Home'
import Login from './pages/Login'
import { useContext } from 'react'
import { UserDataContext } from './context/UserContext'




function App() {
  let {userData} = useContext(UserDataContext);
  return (
    <Routes>
      <Route path= '/' element= {userData?<Home/> : <Navigate to="/login"/>}/>
      <Route path= '/signup' element= {userData? <Navigate to="/"/> :<Signup/>}/>
      <Route path= '/login' element= {userData? <Navigate to="/"/> :<Login/>}/>
    </Routes>
  )
}

export default App