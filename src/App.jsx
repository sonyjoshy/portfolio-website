
import Aos from 'aos'
import React, { useEffect, useState } from 'react'
import 'aos/dist/aos.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Certificates from './components/Certificates'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => {

  const [darkMode, setDarkMode] = useState(true)

  // Initialize AOS
  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: false,
      offset: 100
    })
  }, [])

  // Update dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }

    Aos.refresh()
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode(prevMode => !prevMode)
  }

  return (
    <div className={
      darkMode
        ? 'bg-gradient-to-br from-gray-900 via-[#2e0d10] to-red-900 min-h-screen'
        : 'bg-gradient-to-br from-gray-50 to-red-50 min-h-screen'
    }>

      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />
      <Hero darkMode={darkMode}/>
      <About/>
      <Skills/>
      <Certificates/>
      <Projects/>
      <Contact/>
      <Footer/>

    </div>
  )
}

export default App
