import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Research from './pages/Research'
import Technology from './pages/Technology'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import Industries from './pages/Industries'
import Assessment from './pages/Assessment'
import NotFound from './pages/NotFound'
import CommandPalette from './components/CommandPalette'

export default function App() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [location.pathname])
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/research" element={<Research />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.div>
      </main>
      <Footer />
      <BackToTop />
      <CommandPalette />
    </div>
  )
}
