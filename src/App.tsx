import { MotionConfig } from 'framer-motion'
import { useEffect, useState } from 'react'
import { PortfolioPages } from './components/PortfolioPages'
import { HomePage } from './components/HomePage'
import { SiteHeader } from './components/SiteHeader'
import { useCinematicScroll } from './hooks/useScrollProgress'
import './App.css'

const currentYear = new Date().getFullYear()

function getCurrentPath() {
  const hash = window.location.hash
  if (!hash.startsWith('#/')) return '/'
  return decodeURIComponent(hash.slice(1).replace(/\/+$/, '') || '/')
}

function App() {
  const { progressRef, atmosphereRef } = useCinematicScroll()
  const [path, setPath] = useState(getCurrentPath)

  useEffect(() => {
    const updatePath = () => {
      if (!window.location.hash.startsWith('#/')) return
      setPath(getCurrentPath())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    window.addEventListener('hashchange', updatePath)
    return () => window.removeEventListener('hashchange', updatePath)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <div className="ambient-light" ref={atmosphereRef} aria-hidden="true" />
        <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
        <SiteHeader currentPath={path} />
        {path === '/' ? (
          <HomePage />
        ) : (
          <PortfolioPages path={path} />
        )}
        <footer className="site-footer">
          <a className="footer-wordmark" href="#/" aria-label="Sadaf Ansari, home">
            <span>S/A</span>
            <strong>Sadaf Ansari</strong>
          </a>
          <nav className="footer-social-links" aria-label="Social profiles">
            <a href="mailto:sadafansari3179@gmail.com">Email</a>
            <a href="https://github.com/Sadafansari227" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/sadaf-ansari-349328254/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </nav>
          <span>© {currentYear} Sadaf Ansari</span>
        </footer>
      </div>
    </MotionConfig>
  )
}

export default App
