'use client'

import { useRef, type CSSProperties, type ComponentPropsWithoutRef } from 'react'

interface SpotlightCardProps extends ComponentPropsWithoutRef<'div'> {
  children: React.ReactNode
  spotlightColor?: string
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(129, 140, 248, 0.18)',
  ...props
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${className}`.trim()}
      style={{ '--spot-color': spotlightColor } as CSSProperties}
      {...props}
    >
      {children}
    </div>
  )
}
