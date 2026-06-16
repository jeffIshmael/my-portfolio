'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'

interface AnimatedContentProps {
  children: React.ReactNode
  delay?: number
  distance?: number
  direction?: 'vertical' | 'horizontal'
  duration?: number
  className?: string
  style?: CSSProperties
}

export function AnimatedContent({
  children,
  delay = 0,
  distance = 40,
  direction = 'vertical',
  duration = 700,
  className = '',
  style,
}: AnimatedContentProps) {
  const ref = useRef<HTMLDivElement>(null)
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
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const axis = direction === 'vertical' ? 'translateY' : 'translateX'

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? `${axis}(0)` : `${axis}(${distance}px)`,
        transition: `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: 'opacity, transform',
        ...style,
      }}
    >
      {children}
    </div>
  )
}
