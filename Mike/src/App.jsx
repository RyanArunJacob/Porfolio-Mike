import About from './components/About'
import Navbar from './components/Navbar'
import Hero from './components/hero'
import Service from "./components/Service"
import './App.css'
import Projects from './components/Projects'
import Contacts from './components/Contacts'



function App() {
  
  return(
    <div>
      <Navbar />
      <Hero />
      <About />
      <Service />
      <Projects />
      <Contacts />
    </div>
  )
  
}

export default App
