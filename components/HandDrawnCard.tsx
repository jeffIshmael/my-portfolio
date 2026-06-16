import React from 'react'

interface ProjectCardProps {
  children:    React.ReactNode
  className?:  string
}

export function HandDrawnCard({ children, className = '' }: ProjectCardProps) {
  return (
    <article className={`project-card ${className}`}>
      {children}
    </article>
  )
}
