'use client'

import { useEffect, useRef, useState } from 'react'

interface NavLink {
  label: string
  href: string
  rotate?: number
}

interface ScrollHeaderProps {
  name: string
  links: NavLink[]
}

/**
 * Renders the portfolio header inside a horizontally-unrolling scroll animation.
 *
 * On mount the two roll cylinders start touching in the centre.
 * They animate outward (left roll → left, right roll → right) while the
 * parchment content fades + scales in between them — like a real scroll
 * being unrolled by two hands.
 */
export function ScrollHeader({ name, links }: ScrollHeaderProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Small delay so the page has painted before the animation fires
    const t = setTimeout(() => setOpen(true), 300)
    return () => clearTimeout(t)
  }, [])

  return (
    <div ref={ref} className="scroll-header-wrapper section-gap reveal visible" id="section-header">

      {/* ── Horizontal scroll container ── */}
      <div
        className="scroll-horizontal"
        aria-label="Portfolio header scroll"
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'stretch',
          minHeight: 200,
          overflow: 'hidden',
        }}
      >

        {/* The parchment content that acts as the completely unrolling scroll image */}

        {/* Parchment content between the rolls */}
        <div
          className="h-roll-content"
          style={{
            flex: 1,
            opacity: open ? 1 : 0,
            transform: open ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'center',
            transition: 'opacity 0.8s ease 0.5s, transform 0.9s cubic-bezier(0.4, 0, 0.2, 1) 0.3s',
            background:
              'url("/scroll2.png") center / 100% 100% no-repeat',
            borderTop: 'none',
            borderBottom: 'none',
            padding: '110px 40px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Tiny label */}
          {/* <p
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '0.68rem',
              letterSpacing: '0.25em',
              color: 'var(--ink-faint)',
              marginBottom: 14,
              textAlign: 'center',
            }}
          >
            ✦ CODEX PERSONALIS ✦
          </p> */}

          {/* Portfolio Image Placeholder */}
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: '50%',
              border: '3px solid var(--gold)',
              marginBottom: 16,
              background: 'rgba(0,0,0,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden'
            }}
          >
            {/* <span style={{ fontFamily: "'Cinzel', serif", fontSize: '0.8rem', color: 'var(--ink)' }}>[Photo]</span> */}
            {/* Provide your image here: */}
            <img src="/profile.png" alt="Portfolio Image" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          {/* Name */}
          <h1
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 'clamp(2.4rem, 7vw, 4.8rem)',
              fontWeight: 900,
              lineHeight: 1,
              color: 'var(--ink)',
              textAlign: 'center',
              letterSpacing: '0.08em',
              textShadow: '2px 2px 0 rgba(120,80,20,0.18)',
            }}
          >
            {name}
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "'IM Fell English', serif",
              fontStyle: 'italic',
              textAlign: 'center',
              fontSize: 'clamp(0.9rem, 2.2vw, 1.15rem)',
              color: 'var(--ink-faint)',
              marginTop: 10,
              letterSpacing: '0.03em',
            }}
          >
            ~ Software Engineer ~
            <br />
            {/* <span style={{ fontSize: '0.9em' }}>
              Crafting digital artifacts with ancient precision.
            </span> */}
          </p>

          {/* Nav links */}
          <nav
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 10,
              marginTop: 22,
            }}
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="nav-link"
                style={{ display: 'inline-block', transform: `rotate(${link.rotate ?? 0}deg)` }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "'IM Fell English', serif",
              fontStyle: 'italic',
              textAlign: 'center',
              fontSize: 'clamp(0.9rem, 2.2vw, 1.15rem)',
              color: 'var(--ink-faint)',
              marginTop: 14,
              letterSpacing: '0.03em',
            }}
          >
            imjeff.base.eth
            <br />
            {/* <span style={{ fontSize: '0.9em' }}>
              Crafting digital artifacts with ancient precision.
            </span> */}
          </p>
        </div>


      </div>

      {/* Inline scoped styles for the cylinders */}
      <style>{`
        .scroll-horizontal {
          border-radius: 2px;
        }


        /* Nav link tags */
        .nav-link {
          font-family: 'Cinzel', serif;
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--parchment);
          background: var(--ink-light);
          text-decoration: none;
          padding: 6px 14px;
          border: 1.5px solid var(--gold);
          transition: background 0.18s, color 0.18s, transform 0.18s;
          clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
        }
        .nav-link:hover {
          background: var(--gold);
          color: var(--ink);
          transform: rotate(-1deg) scale(1.05) !important;
        }

        @media (max-width: 560px) {
          .h-roll-content { padding: 90px 20px !important; }
        }
      `}</style>
    </div>
  )
}
