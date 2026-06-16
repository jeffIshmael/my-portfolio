'use client'

import { SpotlightCard } from '@/components/SpotlightCard'
import type { Project } from '@/lib/projects'

interface ProjectCardProps {
  project: Project
  onSelect: (slug: string) => void
}

function GlobeIcon() {
  return (
    <svg className="project-card-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

function ExternalArrowIcon() {
  return (
    <svg className="project-card-btn-icon project-card-btn-icon-trailing" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg className="project-card-btn-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
}

function SiteButton({ href }: { href?: string }) {
  const content = (
    <>
      <GlobeIcon />
      <span className="project-card-btn-label">Go to site</span>
      <ExternalArrowIcon />
    </>
  )

  if (!href) {
    return (
      <span className="project-card-btn project-card-btn-site disabled" aria-disabled="true" onClick={(e) => e.stopPropagation()}>
        {content}
      </span>
    )
  }

  return (
    <a
      href={href}
      className="project-card-btn project-card-btn-site"
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
    >
      {content}
    </a>
  )
}

function DemoButton({ href }: { href?: string }) {
  const content = (
    <>
      <YouTubeIcon />
      <span className="project-card-btn-label">View demo video</span>
      <ExternalArrowIcon />
    </>
  )

  if (!href) {
    return (
      <span className="project-card-btn project-card-btn-demo disabled" aria-disabled="true" onClick={(e) => e.stopPropagation()}>
        {content}
      </span>
    )
  }

  return (
    <a
      href={href}
      className="project-card-btn project-card-btn-demo"
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
    >
      {content}
    </a>
  )
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const categoryKey = project.category.toLowerCase().replace(/\s+/g, '-')

  return (
    <SpotlightCard
      className="project-card"
      data-category={categoryKey}
      onClick={() => onSelect(project.slug)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(project.slug)
        }
      }}
      aria-label={`View details for ${project.title}`}
    >
      <div className="project-card-visual">
        <div className="project-card-tags">
          <span className="project-card-category">{project.category}</span>
          <span className="project-card-type">{project.type}</span>
        </div>

        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={`${project.title} logo`}
            className="project-card-logo"
          />
        ) : (
          <div className="project-card-logo-placeholder">{project.title}</div>
        )}
      </div>

      <div className="project-card-body">
        <div className="project-card-text">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>

        <div className="project-card-actions" onClick={(e) => e.stopPropagation()}>
          <SiteButton href={project.webLink || undefined} />
          <DemoButton href={project.demoLink || undefined} />
        </div>
      </div>
    </SpotlightCard>
  )
}
