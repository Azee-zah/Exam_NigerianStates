import { useState } from 'react'
import './nigerianstates.css'
import { Routes, Route } from 'react-router-dom'
import Signup from './Components/Signup'
import Login from './Components/Login'

import './App.css'

function App() {
  return(
    <Routes>
      <Route path='/' element={<Login></Login>}/>
      <Route path='/SignUp' element={<Signup></Signup>}/>
      <Route path='/Dashboard' element/>
    </Routes>
  )
}



export default App
