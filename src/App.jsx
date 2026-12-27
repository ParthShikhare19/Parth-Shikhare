
import './App.css'
import { Analytics } from '@vercel/analytics/react'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'

function App() {

  return (
    <div className="bg-white dark:bg-slate-950 transition-colors duration-300">
        <Navbar />
        <Hero />
        <About />
        <Education />
        <Skills/>
        <Projects />
        <Contact />
        <Footer />
        <Analytics />
    </div>
  )
}

export default App
