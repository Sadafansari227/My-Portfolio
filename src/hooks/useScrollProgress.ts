import { useEffect, useRef } from 'react'

export function useCinematicScroll() {
  const progressRef = useRef<HTMLDivElement>(null)
  const atmosphereRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const progress = progressRef.current
    const atmosphere = atmosphereRef.current
    if (!progress || !atmosphere) return

    let cancelled = false
    let cleanup: (() => void) | undefined

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([gsapModule, scrollTriggerModule]) => {
        if (cancelled) return

        const gsap = gsapModule.gsap
        const { ScrollTrigger } = scrollTriggerModule
        gsap.registerPlugin(ScrollTrigger)

        const media = gsap.matchMedia()
        media.add('(prefers-reduced-motion: no-preference)', () => {
          const context = gsap.context(() => {
            gsap.fromTo(
              progress,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: document.documentElement,
                  start: 'top top',
                  end: 'bottom bottom',
                  scrub: 0.3,
                },
              },
            )

            const heroGrid = document.querySelector('.hero-grid')
            const hero = document.querySelector('#home')
            if (heroGrid && hero) {
              gsap.to(heroGrid, {
                yPercent: 12,
                ease: 'none',
                scrollTrigger: {
                  trigger: hero,
                  start: 'top top',
                  end: 'bottom top',
                  scrub: 0.6,
                },
              })
            }

            const scenes = [
              { selector: '#projects', x: '84%', y: '40%' },
              { selector: '#research', x: '18%', y: '66%' },
              { selector: '#academic-background', x: '48%', y: '88%' },
              { selector: '#achievements', x: '78%', y: '20%' },
              { selector: '#contact', x: '24%', y: '36%' },
            ]

            scenes.forEach(({ selector, x, y }) => {
              const scene = document.querySelector(selector)
              if (!scene) return

              ScrollTrigger.create({
                trigger: scene,
                start: 'top 68%',
                onEnter: () => gsap.to(atmosphere, {
                  '--ambient-x': x,
                  '--ambient-y': y,
                  duration: 1.1,
                  ease: 'power2.out',
                  overwrite: 'auto',
                }),
                onEnterBack: () => gsap.to(atmosphere, {
                  '--ambient-x': x,
                  '--ambient-y': y,
                  duration: 1.1,
                  ease: 'power2.out',
                  overwrite: 'auto',
                }),
              })
            })
          })

          return () => context.revert()
        })

        cleanup = () => media.revert()
      },
    )

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  return { progressRef, atmosphereRef }
}
