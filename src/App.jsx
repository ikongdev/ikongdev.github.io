import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PointerEffects from './motion/PointerEffects'
import useReveals from './motion/useReveals'
import './styles/interactions.css'

export default function App() {
  const scope = useReveals()

  return (
    <div id="home" tabIndex={-1} ref={scope}>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
      <PointerEffects />
    </div>
  )
}
