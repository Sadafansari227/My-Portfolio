import { motion } from 'framer-motion'
import { ArrowDownToLine, ArrowRight, ExternalLink, Network } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { usePublicPdfAvailability } from '../hooks/usePublicPdfAvailability'
import { ScrollReveal } from './ScrollReveal'

const cvPath = `${import.meta.env.BASE_URL}documents/Sadaf_Ansari_CV.pdf`

export function Hero() {
  const cvAvailability = usePublicPdfAvailability(cvPath)

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <motion.div
        className="hero-glow"
        aria-hidden="true"
        animate={{ scale: [1, 1.06, 1], opacity: [0.72, 1, 0.72] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="hero-inner">
        <ScrollReveal className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            UNDERGRADUATE · INFORMATION TECHNOLOGY
          </p>
          <h1 id="hero-title">
            Hi, I&apos;m <span className="gradient-text">Sadaf Ansari.</span>
          </h1>
          <p className="hero-subheading">
            I build technology. I explore AI &amp; cybersecurity. I turn ideas into real projects.
          </p>
          <p className="hero-description">
            I&apos;m a B.Sc. Information Technology student passionate about web development,
            artificial intelligence, and cybersecurity. I enjoy building practical applications,
            exploring new technologies, and investigating how technology can solve real-world
            problems.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#/projects">
              Explore My Work <ArrowRight size={15} aria-hidden="true" />
            </a>
            {cvAvailability === 'available' ? (
              <>
                <a className="button button-secondary" href={cvPath} download="Sadaf_Ansari_CV.pdf">
                  Download CV <ArrowDownToLine size={14} aria-hidden="true" />
                </a>
                <a className="hero-cv-view" href={cvPath} target="_blank" rel="noopener noreferrer">
                  View CV <ExternalLink size={12} aria-hidden="true" />
                </a>
              </>
            ) : (
              <button className="button button-secondary" type="button" disabled>
                Download CV <ArrowDownToLine size={14} aria-hidden="true" />
              </button>
            )}
          </div>
          {cvAvailability !== 'available' && (
            <p className="hero-cv-status" role="status" aria-live="polite">
              {cvAvailability === 'checking'
                ? 'Checking CV PDF availability…'
                : cvAvailability === 'error'
                  ? 'The CV PDF could not be verified. Confirm the file is available before deployment.'
                  : 'Add the actual PDF at public/documents/Sadaf_Ansari_CV.pdf before deployment.'}
            </p>
          )}
          <p className="hero-note">
            <Network size={13} aria-hidden="true" />
            Currently exploring research opportunities and collaborative technology projects.
          </p>
        </ScrollReveal>
        <ScrollReveal className="hero-visual-column" variant="scale" delay={70}>
          <SystemVisual />
        </ScrollReveal>
      </div>
    </section>
  )
}

function SystemVisual() {
  const visualRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const visual = visualRef.current
    if (!visual) return

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!pointerQuery.matches || reducedMotionQuery.matches) return

    let frame = 0
    const resetTilt = () => {
      visual.style.setProperty('--portrait-tilt-x', '0deg')
      visual.style.setProperty('--portrait-tilt-y', '0deg')
    }
    const handlePointerMove = (event: PointerEvent) => {
      const bounds = visual.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width - 0.5
      const y = (event.clientY - bounds.top) / bounds.height - 0.5

      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        visual.style.setProperty('--portrait-tilt-x', `${Math.max(-2, Math.min(2, x * 4))}deg`)
        visual.style.setProperty('--portrait-tilt-y', `${Math.max(-1.5, Math.min(1.5, y * -3))}deg`)
      })
    }

    visual.addEventListener('pointermove', handlePointerMove, { passive: true })
    visual.addEventListener('pointerleave', resetTilt, { passive: true })

    return () => {
      cancelAnimationFrame(frame)
      visual.removeEventListener('pointermove', handlePointerMove)
      visual.removeEventListener('pointerleave', resetTilt)
      resetTilt()
    }
  }, [])

  return (
    <motion.div
      ref={visualRef}
      className="system-visual"
      role="img"
      aria-label="Sadaf Ansari's portrait displayed as a hologram within orbital rings"
    >
      <div className="visual-halo" />
      <div className="portrait-projection" aria-hidden="true">
        <motion.img
          className="hologram-portrait"
          src={`${import.meta.env.BASE_URL}images/sadaf-portrait.png`}
          alt=""
          draggable={false}
          loading="eager"
          decoding="async"
        />
        <div className="portrait-scanlines" />
        <div className="portrait-glint" />
        <div className="portrait-particles">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <span className="orbiting-particle particle-path-one" aria-hidden="true"><i /></span>
      <span className="orbiting-particle particle-path-two" aria-hidden="true"><i /></span>
      <span className="orbiting-particle particle-path-three" aria-hidden="true"><i /></span>
      <div className="orbit orbit-one" />
      <motion.div className="orbit orbit-two" animate={{ rotate: 360 }} transition={{ duration: 42, repeat: Infinity, ease: 'linear' }} />
      <motion.div className="orbit orbit-three" animate={{ rotate: -360 }} transition={{ duration: 54, repeat: Infinity, ease: 'linear' }} />
      <div className="orbit orbit-four" />
      <span className="orbit-node node-one" />
      <span className="orbit-node node-two" />
      <span className="orbit-node node-three" />
      <span className="orbit-node node-four" />
      <span className="visual-label label-top">human × technology</span>
      <span className="visual-label label-bottom">questions → systems</span>
    </motion.div>
  )
}
