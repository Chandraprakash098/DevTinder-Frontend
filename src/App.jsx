import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Body from './components/Body'
import Login from './components/Login'

import Signup from './components/Signup'
import Feed from './pages/Feed'
import PendingRequest from './pages/PendingRequest'
import Friends from './pages/Friends'
import Profile from './components/Profile'





function App() {
  return (
    <>
    <BrowserRouter basename='/'>
      <Routes>
        <Route path='/' element={<Body/>} >
          <Route path='/signup' element={<Signup/>} />
          <Route path='/' element={<Login/>} />
          <Route path='/profile' element={<Profile/>} />
          <Route path='/feed' element={<Feed/>} />
          <Route path='/pending/request' element={<PendingRequest/>} />
          <Route path='/my/connections' element={<Friends/>} />
        </Route> 
      </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App
