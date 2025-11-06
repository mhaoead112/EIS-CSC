import { useState } from 'react'
import './App.css'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx';
import Foundation from './components/Foundation';
import TechOrbit from './components/TechOrbit.jsx';
import Footer from './components/Footer.jsx';

function App() {

  return (
    <div className="bg-[#050B16] min-h-screen">
      <Navbar />
      <Hero />
      <Foundation />
      <TechOrbit />
      <Footer />
    </div>
  )
}

export default App
