'use client'

import { useEffect, useRef, useState, type ElementType } from 'react'

interface BlurTextProps {
  text: string
  delay?: number
  animateBy?: 'words' | 'letters'
  className?: string
  as?: ElementType
}

export function BlurText({
  text,
  delay = 90,
  animateBy = 'words',
  className = '',
  as = 'span',
}: BlurTextProps) {
  const Tag = as as ElementType
  const ref = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const segments = animateBy === 'words' ? text.split(' ') : text.split('')

  return (
    <Tag ref={ref as never} className={`blur-text ${className}`} aria-label={text}>
      {segments.map((seg, i) => (
        <span
          key={i}
          className={`blur-text-seg ${inView ? 'is-visible' : ''}`}
          style={{ transitionDelay: `${i * delay}ms` }}
        >
          {seg === ' ' ? '\u00A0' : seg}
          {animateBy === 'words' && i < segments.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  )
}
