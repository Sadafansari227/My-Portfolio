import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react'

type RevealElement = 'div' | 'li' | 'section'
type RevealVariant = 'up' | 'right' | 'scale' | 'line'

type ScrollRevealProps = {
  as?: RevealElement
  children: ReactNode
  className?: string
  delay?: number
  id?: string
  labelledBy?: string
  variant?: RevealVariant
}

export function ScrollReveal({
  as = 'div',
  children,
  className,
  delay = 0,
  id,
  labelledBy,
  variant = 'up',
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLElement | null>(null)

  useLayoutEffect(() => {
    const element = elementRef.current
    if (
      !element
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
      || !('IntersectionObserver' in window)
    ) return

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.dataset.reveal = 'visible'
      observer.unobserve(element)
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' })
    observer.observe(element)
    element.dataset.reveal = 'pending'

    return () => observer.disconnect()
  }, [])

  const sharedProps = {
    ref: (element: HTMLElement | null) => { elementRef.current = element },
    className: ['scroll-reveal', className].filter(Boolean).join(' '),
    style: { '--reveal-delay': `${delay}ms` } as CSSProperties,
    'data-reveal-variant': variant,
    id,
    'aria-labelledby': labelledBy,
  }

  if (as === 'section') return <section {...sharedProps}>{children}</section>
  if (as === 'li') return <li {...sharedProps}>{children}</li>
  return <div {...sharedProps}>{children}</div>
}
