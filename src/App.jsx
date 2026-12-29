import './App.css'
import { useLayoutEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import TechMarquee  from './components/TechMarquee'
import Experience   from './components/Experience'
import Projects     from './components/Projects'
import Skills       from './components/Skills'
import Education    from './components/Education'
import Contact      from './components/Contact'
import Footer       from './components/Footer'
import CaseStudy    from './pages/CaseStudy'
import StoneflowCaseStudy from './pages/StoneflowCaseStudy'

function Home() {
  return (
    <div className="bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
      <Navbar />
      <Hero />
      <TechMarquee />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </div>
  )
}

function RouteScrollManager() {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView()
        return
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <>
      <RouteScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/case-study/stoneflow-erp" element={<StoneflowCaseStudy />} />
        <Route path="/case-study/:slug" element={<CaseStudy />} />
      </Routes>
    </>
  )
}

export default App
