import React from 'react'
import Link from 'next/link'

interface ButtonProps {
  children:   React.ReactNode
  onClick?:   () => void
  href?:      string
  variant?:   'primary' | 'secondary' | 'ghost'
  className?: string
  type?:      'button' | 'submit' | 'reset'
}

function isExternal(href: string) {
  return href.startsWith('http') || href.startsWith('mailto')
}

export function HandDrawnButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  type = 'button',
}: ButtonProps) {
  const cls = `btn btn-${variant} ${className}`.trim()

  if (href) {
    if (isExternal(href)) {
      return (
        <a
          href={href}
          className={cls}
          target={href.startsWith('mailto') ? undefined : '_blank'}
          rel="noopener noreferrer"
        >
          {children}
        </a>
      )
    }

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
