import React from 'react'
import Link from 'next/link'

interface HandDrawnButtonProps {
  children:  React.ReactNode
  onClick?:  () => void
  href?:     string
  variant?:  'primary' | 'secondary'
  className?: string
  type?:     'button' | 'submit' | 'reset'
}

export function HandDrawnButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  type = 'button',
}: HandDrawnButtonProps) {
  const cls = `quill-btn ${variant === 'secondary' ? 'quill-btn-secondary' : ''} ${className}`

  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={cls} onClick={onClick}>
      {children}
    </button>
  )
}
