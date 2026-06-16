'use client'

import { useEffect, useRef, useState } from 'react'
import { projects } from '@/lib/projects'
import { ScrollHeader } from '@/components/ScrollHeader'
import { OrnamentDivider } from '@/components/OrnamentDivider'
import { Aurora } from '@/components/Aurora'
import { AnimatedContent } from '@/components/AnimatedContent'
import { SpotlightCard } from '@/components/SpotlightCard'
import { ProjectCard } from '@/components/ProjectCard'
import { ProjectDetailPanel } from '@/components/ProjectDetailPanel'

const WHATSAPP_NUMBER = '254757149628'
const WHATSAPP_MESSAGE = 'Hi Jeff, I came across your portfolio and would love to chat.'

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&margin=0&color=fafafa&bgcolor=09090b&data=${encodeURIComponent(whatsappLink)}`

export default function Home() {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null)
  const revealRef = useRef<IntersectionObserver | null>(null)

  const selectedIndex = selectedSlug
    ? projects.findIndex((p) => p.slug === selectedSlug)
    : -1
  const selectedProject = selectedIndex >= 0 ? projects[selectedIndex] : null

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

  useEffect(() => {
    document.body.style.overflow = selectedSlug ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedSlug])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const slug = params.get('project')
    if (slug && projects.some((p) => p.slug === slug)) {
      setSelectedSlug(slug)
    }
  }, [])

  useEffect(() => {
    const url = new URL(window.location.href)
    if (selectedSlug) {
      url.searchParams.set('project', selectedSlug)
    } else {
      url.searchParams.delete('project')
    }
    window.history.replaceState({}, '', url)
  }, [selectedSlug])

  return (
    <div className="site">
      <Aurora />
      <ScrollHeader
        name="Jeff Muchiri"
        links={[
          { label: '@J3ff_init', href: 'https://x.com/J3ff_init' },
          { label: 'GitHub',   href: 'https://github.com/jeffIshmael' },
          { label: 'Telegram', href: 'https://t.me/J3ff1sh' },
          { label: 'Email',    href: 'mailto:jeffianmuchiri24@gmail.com' },
        ]}
      />

      <OrnamentDivider />

      <section className="section reveal" id="section-projects">
        <p className="section-label">Portfolio</p>
        <h2 className="section-title">Selected work</h2>

        <div className="projects-grid">
          {projects.map((proj, idx) => (
            <AnimatedContent key={proj.slug} delay={idx * 90} className="grid-item">
              <ProjectCard project={proj} onSelect={setSelectedSlug} />
            </AnimatedContent>
          ))}
        </div>
      </section>

      <OrnamentDivider />

      <section className="section reveal" id="section-contact">
        <p className="section-label">Contact</p>
        <h2 className="section-title">Let&apos;s build something</h2>

        <AnimatedContent>
          <SpotlightCard className="contact-card">
            <div className="contact-qr">
              <img src={qrSrc} alt="Scan to chat on WhatsApp" />
              <span className="contact-qr-badge" aria-hidden="true">
                <img src="/icons8-whatsapp.svg" alt="" width={30} height={30} />
              </span>
            </div>

            <div className="contact-content">
              <h3>Have a project in mind?</h3>
              <p>
                Scan the QR code to message me on WhatsApp, or tap the button below.
                I usually reply within a day.
              </p>
              <div className="contact-actions">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                  <img src="/icons8-whatsapp.svg" alt="" width={18} height={18} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </SpotlightCard>
        </AnimatedContent>
      </section>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <p className="site-footer-copy">
            © 2026 Made with <span className="site-footer-heart">❤️</span> by Jeff Muchiri
          </p>
          <div className="site-footer-icons">
            <a href="https://x.com/J3ff_init" target="_blank" rel="noopener noreferrer" aria-label="X">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="https://github.com/jeffIshmael" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
            <a href="https://t.me/J3ff1sh" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      {selectedProject && (
        <ProjectDetailPanel
          project={selectedProject}
          onClose={() => setSelectedSlug(null)}
          onPrev={() => setSelectedSlug(projects[selectedIndex - 1].slug)}
          onNext={() => setSelectedSlug(projects[selectedIndex + 1].slug)}
          hasPrev={selectedIndex > 0}
          hasNext={selectedIndex < projects.length - 1}
        />
      )}
    </div>
  )
}
