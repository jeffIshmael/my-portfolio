'use client'

import { useEffect, useState, type ReactNode } from 'react'
import type { Project } from '@/lib/projects'
import { Masonry } from '@/components/Masonry'
import { GalleryLightbox } from '@/components/GalleryLightbox'

interface ProjectDetailPanelProps {
  project: Project
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  hasPrev: boolean
  hasNext: boolean
}

type PanelTab = 'about' | 'demo' | 'gallery'

function ExternalArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg className="project-panel-action-btn-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

function getVideoEmbedUrl(url: string): string | null {
  if (!url) return null

  const youtubeMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?/]+)/)
  if (youtubeMatch) return `https://www.youtube.com/embed/${youtubeMatch[1]}`

  const loomMatch = url.match(/loom\.com\/(?:share|embed)\/([a-zA-Z0-9]+)/)
  if (loomMatch) return `https://www.loom.com/embed/${loomMatch[1]}?hide_owner=true&hide_share=true`

  if (url.includes('/embed/')) return url

  return null
}

function isDirectVideo(url: string) {
  return /\.(mp4|webm|ogg)(\?|$)/i.test(url)
}

function PanelActionButton({
  href,
  label,
  icon,
  disabled,
}: {
  href?: string
  label: string
  icon: ReactNode
  disabled?: boolean
}) {
  const content = (
    <>
      {icon}
      <span>{label}</span>
      <ExternalArrowIcon />
    </>
  )

  if (!href || disabled) {
    return (
      <span className="project-panel-action-btn disabled" aria-disabled="true">
        {content}
      </span>
    )
  }

  return (
    <a href={href} className="project-panel-action-btn" target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  )
}

export function ProjectDetailPanel({
  project,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: ProjectDetailPanelProps) {
  const [activeTab, setActiveTab] = useState<PanelTab>('about')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const categoryKey = project.category.toLowerCase().replace(/\s+/g, '-')
  const embedUrl = getVideoEmbedUrl(project.demoLink)
  const directVideo = isDirectVideo(project.demoLink)
  const aboutText = project.fullDescription || project.description

  const masonryItems = project.gallery.map((img, index) => ({
    id: `${project.slug}-${index}`,
    img,
  }))

  useEffect(() => {
    setActiveTab('about')
    setLightboxIndex(null)
  }, [project.slug])

  useEffect(() => {
    setLightboxIndex(null)
  }, [activeTab])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex !== null) {
        if (e.key === 'Escape') setLightboxIndex(null)
        if (e.key === 'ArrowLeft' && lightboxIndex > 0) setLightboxIndex(lightboxIndex - 1)
        if (e.key === 'ArrowRight' && lightboxIndex < project.gallery.length - 1) {
          setLightboxIndex(lightboxIndex + 1)
        }
        return
      }

      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasPrev) onPrev()
      if (e.key === 'ArrowRight' && hasNext) onNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose, onPrev, onNext, hasPrev, hasNext, lightboxIndex, project.gallery.length])

  const tabs = [
    { id: 'about' as const, label: 'About', emoji: '📝' },
    { id: 'demo' as const, label: 'Demo video', emoji: '🎬' },
    { id: 'gallery' as const, label: 'Gallery', emoji: '🖼️' },
  ]

  return (
    <div className="project-panel-overlay" onClick={onClose} role="presentation">
      <aside
        className="project-panel"
        data-category={categoryKey}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-panel-title"
      >
        <button type="button" className="project-panel-close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="project-panel-scroll">
          <div className="project-panel-hero">
            {project.imageUrl ? (
              <img src={project.imageUrl} alt={project.title} />
            ) : (
              <div className="project-panel-hero-placeholder">{project.title}</div>
            )}
          </div>

          <div className="project-panel-content">
            <h2 id="project-panel-title" className="project-panel-title">{project.title}</h2>
            <p className="project-panel-subtitle">{project.description}</p>

            {project.techStack.length > 0 && (
              <div className="project-panel-tags">
                {project.techStack.map((tech) => (
                  <span key={tech} className="project-panel-tag">{tech}</span>
                ))}
              </div>
            )}

            <div className="project-panel-actions">
              <PanelActionButton
                href={project.webLink || undefined}
                label="Go to site"
                icon={<GlobeIcon />}
              />
              <PanelActionButton
                href={project.codeLink || undefined}
                label="Codebase"
                icon={<GitHubIcon />}
              />
            </div>

            <div className="project-panel-tabs" role="tablist" aria-label="Project sections">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`project-panel-tab${activeTab === tab.id ? ' active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="project-panel-tab-emoji" aria-hidden="true">{tab.emoji}</span>
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="project-panel-tab-panel" role="tabpanel">
              {activeTab === 'about' && (
                <div className="project-panel-section">
                  {aboutText ? (
                    <p>{aboutText}</p>
                  ) : (
                    <p className="project-panel-empty">No description available yet.</p>
                  )}
                </div>
              )}

              {activeTab === 'demo' && (
                <div className="project-panel-video-wrap">
                  {embedUrl ? (
                    <div className="project-panel-video">
                      <iframe
                        src={embedUrl}
                        title={`${project.title} demo video`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                  ) : directVideo ? (
                    <div className="project-panel-video">
                      <video controls playsInline poster={project.imageUrl || undefined}>
                        <source src={project.demoLink} />
                      </video>
                    </div>
                  ) : project.demoLink ? (
                    <div className="project-panel-video-fallback">
                      <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="project-panel-action-btn">
                        <span>Open demo video</span>
                        <ExternalArrowIcon />
                      </a>
                    </div>
                  ) : (
                    <p className="project-panel-empty">No demo video available yet.</p>
                  )}
                </div>
              )}

              {activeTab === 'gallery' && (
                <div className="project-panel-gallery">
                  {masonryItems.length > 0 ? (
                    <Masonry items={masonryItems} onImageClick={setLightboxIndex} />
                  ) : (
                    <p className="project-panel-empty">No gallery images yet.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="project-panel-nav">
          <button type="button" className="project-panel-nav-btn" onClick={onPrev} disabled={!hasPrev}>
            &lt; PREV
          </button>
          <button type="button" className="project-panel-nav-btn" onClick={onNext} disabled={!hasNext}>
            NEXT &gt;
          </button>
        </div>
      </aside>

      {lightboxIndex !== null && project.gallery.length > 0 && (
        <GalleryLightbox
          images={project.gallery}
          index={lightboxIndex}
          alt={project.title}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((i) => (i !== null ? i - 1 : null))}
          onNext={() => setLightboxIndex((i) => (i !== null ? i + 1 : null))}
          hasPrev={lightboxIndex > 0}
          hasNext={lightboxIndex < project.gallery.length - 1}
        />
      )}
    </div>
  )
}
