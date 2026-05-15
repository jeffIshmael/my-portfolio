'use client'

import { useEffect, useRef, useState } from 'react'
import { projects } from '@/lib/projects'
import { ScrollHeader }    from '@/components/ScrollHeader'
import { HandDrawnCard }   from '@/components/HandDrawnCard'
import { HandDrawnButton } from '@/components/HandDrawnButton'
import { OrnamentDivider } from '@/components/OrnamentDivider'
import { FeatherCursor }   from '@/components/FeatherCursor'

export default function Home() {

  const [activeTab, setActiveTab] = useState<'works' | 'articles'>('works')

  /* ── Scroll-reveal for sections ── */
  const revealRef = useRef<IntersectionObserver | null>(null)
  useEffect(() => {
    revealRef.current = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach((el) => {
      revealRef.current!.observe(el)
    })
    return () => revealRef.current?.disconnect()
  }, [])

  return (
    <>
      {/* Simple feather quill cursor */}
      <FeatherCursor />

      <div className="scroll-document">

        {/* ── Top roll ── */}
        {/* <div className="scroll-roll scroll-roll-top" /> */}

        {/* ── Parchment body ── */}
        <div className="parchment-body">

          {/* Aging ink spots for atmosphere */}
          <div className="ink-spot" style={{ width: 90,  height: 55, top: '10%', left:  '4%', transform: 'rotate(14deg)'  }} />
          <div className="ink-spot" style={{ width: 55,  height: 38, top: '52%', right: '3%', transform: 'rotate(-7deg)'  }} />
          <div className="ink-spot" style={{ width: 44,  height: 30, top: '80%', left:  '7%', transform: 'rotate(6deg)'   }} />
          <div className="ink-spot" style={{ width: 30,  height: 20, top: '35%', right: '8%', transform: 'rotate(-12deg)' }} />

          <div className="parchment-inner">

            {/* ═══ HEADER — unrolls horizontally on mount ═══ */}
            <ScrollHeader
              name="Jeff Muchiri"
              links={[
                { label: 'TWITTER',  href: 'https://x.com/J3ff_init',          rotate: -2 },
                { label: 'GITHUB',   href: 'https://github.com/jeffIshmael', rotate:  1 },
                // { label: 'DISCORD',  href: 'https://discord.com',     rotate: -1 },
                { label: 'TELEGRAM', href: 'https://t.me/J3ff1sh',    rotate:  2 },
                { label: 'MAIL',     href: 'mailto:jeffianmuchiri24@gmail.com', rotate: -1 },
              ]}
            />

            <OrnamentDivider style="full" />

            {/* ═══ PROJECTS ═══ */}
            <section className="section-gap reveal" id="section-projects">
              {/* <h2 className="section-heading">Portfolio Layouts</h2> */}

              <div
                style={{
                  display: 'flex',
                  gap: 16,
                  marginBottom: 32,
                  justifyContent: 'center',
                }}
              >
                <button
                  className="quill-btn"
                  style={{
                    background: activeTab === 'works' ? 'var(--ink)' : 'transparent',
                    color: activeTab === 'works' ? 'var(--parchment)' : 'var(--ink)',
                    fontSize: '0.9rem',
                    padding: '8px 24px',
                  }}
                  onClick={() => setActiveTab('works')}
                >
                  Works
                </button>
                <button
                  className="quill-btn"
                  style={{
                    background: activeTab === 'articles' ? 'var(--ink)' : 'transparent',
                    color: activeTab === 'articles' ? 'var(--parchment)' : 'var(--ink)',
                    fontSize: '0.9rem',
                    padding: '8px 24px',
                  }}
                  onClick={() => setActiveTab('articles')}
                >
                  Articles
                </button>
              </div>

              {activeTab === 'works' ? (
                <div className="projects-grid">
                  {projects.map((proj, idx) => (
                    <HandDrawnCard 
                      key={proj.slug} 
                      decoration={idx % 2 === 0 ? "tape" : "tack"} 
                      rotate={idx % 2 === 0 ? -1 : 0.7} 
                      variant={(idx % 2 !== 0) as boolean ? "yellow" : "default"}
                    >
                      {/* Category Tag (Top Right) */}
                      {proj.type && (
                        <div style={{ position: 'absolute', top: 12, right: -6, padding: '4px 10px', border: '1.5px solid var(--gold)', background: 'var(--ink)', color: 'var(--parchment)', fontFamily: "'Cinzel', serif", fontSize: '0.65rem', fontWeight: 'bold', zIndex: 10, transform: 'rotate(2deg)' }}>
                          {proj.type}
                        </div>
                      )}

                         {/* Middle Section (Image) */}
                      {proj.imageUrl ? (
                        <div style={{ border: '2px solid var(--parchment-shadow)', borderRadius: 4, overflow: 'contain', marginTop: 16 }}>
                          <img src={proj.imageUrl} alt={proj.title} style={{ width: '100%', aspectRatio: '16/9', display: 'block', objectFit: 'contain' }} />
                        </div>
                      ) : (
                        <div className="project-thumb">~ {proj.type} ~</div>
                      )}

                      {/* First Section */}
                      <div style={{ marginBottom: 16, marginTop:16 }}>
                        <h3 style={{ paddingRight: 50, fontSize: '1.2rem' }}>{proj.title}</h3>
                        <p className="drop-cap" style={{ marginBottom: 16, minHeight: 48 }}>
                          {proj.description}
                        </p>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                          <HandDrawnButton href={`/projects/${proj.slug}`} variant="primary">DETAILS</HandDrawnButton>
                          {proj.demoLink && <HandDrawnButton href={proj.demoLink} variant="secondary">DEMO</HandDrawnButton>}
                          {proj.codeLink && <HandDrawnButton href={proj.codeLink} variant="secondary">CODE</HandDrawnButton>}
                          {proj.webLink && <HandDrawnButton href={proj.webLink} variant="secondary">LINK</HandDrawnButton>}
                        </div>
                      </div>

                   
                    </HandDrawnCard>
                  ))}
                </div>
              ) : (
                <HandDrawnCard decoration="tack" rotate={0}>
                  <h3>Articles</h3>
                  <p className="drop-cap">
                    Coming Soon...
                  </p>
                </HandDrawnCard>
              )}
            </section>

            <OrnamentDivider style="wave" />

            {/* ═══ CONTACT ═══ */}
            {/* <section className="reveal" id="section-contact" style={{ marginBottom: 40 }}>
              <div className="contact-section">
                <h2>Let Us Transcribe!</h2>
                <p>
                  Possess a grand vision or a cryptic problem?<br />
                  Dispatch a raven — or an electronic missive.
                </p>
                <div className="email-form">
                  <input
                    type="email"
                    placeholder="your.scroll@napkin.com"
                    aria-label="Your email address"
                  />
                  <HandDrawnButton type="submit">DISPATCH ✦</HandDrawnButton>
                </div>
              </div>
            </section> */}

            {/* ═══ FOOTER ═══ */}
            <footer className="portfolio-footer">
              <p>✦ &nbsp; Romans 3:4 &nbsp; ✦</p>
              <p style={{ marginTop: 6 }}>
                INSCRIBED BY JEFF MUCHIRI
              </p>
              <div className="footer-icons">
                {/* Twitter */}
                <a href="https://x.com/J3ff_init" target="_blank" rel="noopener noreferrer" title="Twitter">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" strokeWidth="1.8"
                       strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 12 7v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                  </svg>
                </a>
                {/* GitHub */}
                <a href="https://github.com/jeffIshmael" target="_blank" rel="noopener noreferrer" title="GitHub">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" strokeWidth="1.8"
                       strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                  </svg>
                </a>
                {/* Discord */}
                <a href="https://discord.com" target="_blank" rel="noopener noreferrer" title="Discord">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" strokeWidth="1.8"
                       strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                </a>
              </div>
            </footer>

          </div>{/* /parchment-inner */}
        </div>{/* /parchment-body */}

        {/* ── Bottom roll ── */}
        {/* <div className="scroll-roll scroll-roll-bottom" /> */}

      </div>{/* /scroll-document */}
    </>
  )
}
