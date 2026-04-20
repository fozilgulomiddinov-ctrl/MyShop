import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Cart from './components/Cart'
import Navbar from './components/Navbar'
import Contact from './components/Contact'
const App = () => {
  return (
    
    <div>
      
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/' element={<Navbar />} />
        <Route path="/contact" element={<Contact />} /> 
      </Routes>
    </BrowserRouter>
    
    </div>
  )
}

export default App