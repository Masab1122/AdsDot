import React from 'react'
import Login from './Components/Login'
import SignUp from './Components/SignUp'
import { BrowserRouter,Router } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'

function App() {
  return (
    <div>
      <Login/>
      <SignUp/>
      <Navbar/>
      <Footer/>
    </div>
  )
}

export default App;
