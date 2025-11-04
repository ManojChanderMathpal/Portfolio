import React from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './sections/Home'
import About from './sections/About'
import Skill from './sections/Skill'
import Exper from './sections/Exper'
import Contact from './sections/Contact'

function App() {

  return (
    <>
          <Home/>
          <About/>
          <Exper/>
          <Skill/>
          
          <Contact/>
    </>

  )
}

export default App
