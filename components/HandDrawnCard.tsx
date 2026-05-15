import React from 'react'

interface HandDrawnCardProps {
  children:    React.ReactNode
  decoration?: 'tape' | 'tack'
  rotate?:     number
  className?:  string
  variant?:    'default' | 'yellow'
}

export function HandDrawnCard({
  children,
  decoration = 'tape',
  rotate = 0,
  className = '',
  variant = 'default',
}: HandDrawnCardProps) {
  return (
    <div
      className={`project-card ${className}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        background: variant === 'yellow'
          ? 'rgba(200,165,60,0.12)'
          : 'rgba(175,135,65,0.10)',
      }}
    >
      {decoration === 'tape' && <div className="tape" />}
      {decoration === 'tack' && <div className="tack" />}
      {children}
    </div>
  )
}
