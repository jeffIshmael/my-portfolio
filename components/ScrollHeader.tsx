'use client'

import { useEffect, useState } from 'react'
import { BlurText } from '@/components/BlurText'

interface NavLink {
  label: string
  href: string
}

interface HeroProps {
  name: string
  title?: string
  ens?: string
  links: NavLink[]
}

function getLinkIcon(href: string) {
  if (href.startsWith('mailto')) return 'email'
  if (href.includes('github.com')) return 'github'
  if (href.includes('t.me') || href.includes('telegram')) return 'telegram'
  if (href.includes('x.com') || href.includes('twitter.com')) return 'x'
  return null
}

function LinkIcon({ type }: { type: ReturnType<typeof getLinkIcon> }) {
  switch (type) {
    case 'x':
      return (
        <svg className="nav-pill-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
          />
        </svg>
      )
    case 'github':
      return (
        <svg className="nav-pill-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      )
    case 'telegram':
      return (
        <svg className="nav-pill-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
          />
        </svg>
      )
    case 'email':
      return (
        <svg className="nav-pill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      )
    default:
      return null
  }
}

function ExternalArrowIcon() {
  return (
    <svg className="nav-pill-external" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

export function ScrollHeader({
  name,
  title = 'Software Engineer',
  ens = 'imjeff.base.eth',
  links,
}: HeroProps) {
  const [visible, setVisible] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  async function copyEns() {
    try {
      await navigator.clipboard.writeText(ens)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <header className={`hero reveal ${visible ? 'visible' : ''}`} id="section-header">
      <div className="hero-avatar-wrap">
        <div className="hero-avatar">
          <img src="/profile.png" alt={name} />
        </div>
        <span className="hero-avatar-flag" title="Kenya" aria-label="Kenya" role="img">
          🇰🇪
        </span>
      </div>

      <BlurText as="h1" text={name} className="hero-name" delay={120} />
      <p className="hero-title hero-fade">{title}</p>

      <div className="hero-ens-row hero-fade hero-fade-delay">
        <p className="hero-ens">{ens}</p>
        <button
          type="button"
          className={`hero-ens-copy${copied ? ' copied' : ''}`}
          onClick={copyEns}
          aria-label={copied ? 'ENS copied' : 'Copy ENS'}
        >
          {copied ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
          )}
        </button>
      </div>

      <nav className="hero-nav" aria-label="Social links">
        {links.map((link) => {
          const external = !link.href.startsWith('mailto')
          const icon = getLinkIcon(link.href)

          return (
            <a
              key={link.label}
              href={link.href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="nav-pill"
            >
              {icon && <LinkIcon type={icon} />}
              {link.label}
              {external && <ExternalArrowIcon />}
            </a>
          )
        })}
      </nav>
    </header>
  )
}
