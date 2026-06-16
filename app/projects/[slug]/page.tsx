import { projects } from '@/lib/projects'
import { notFound } from 'next/navigation'
import { HandDrawnButton } from '@/components/HandDrawnButton'

export function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }))
}

export default function ProjectDetails({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="site project-detail">
      <div className="project-detail-back">
        <HandDrawnButton href="/" variant="ghost">
          ← Back
        </HandDrawnButton>
      </div>

      <header className="project-detail-header">
        {project.category && (
          <span className="project-detail-category">{project.category}</span>
        )}
        <h1>{project.title}</h1>
        <p className="project-detail-type">{project.type}</p>
      </header>

      <p className="project-detail-desc">{project.description}</p>

      <div className="project-detail-actions">
        {project.webLink && (
          <HandDrawnButton href={project.webLink} variant="primary">
            View site
          </HandDrawnButton>
        )}
        {project.codeLink && (
          <HandDrawnButton href={project.codeLink} variant="secondary">
            View source
          </HandDrawnButton>
        )}
        {project.demoLink && (
          <HandDrawnButton href={project.demoLink} variant="secondary">
            Live demo
          </HandDrawnButton>
        )}
        {project.appLink && (
          <HandDrawnButton href={project.appLink} variant="secondary">
            Get app
          </HandDrawnButton>
        )}
      </div>

      {project.imageUrl && (
        <div className="project-detail-image">
          <img src={project.imageUrl} alt={project.title} />
        </div>
      )}

      {project.fullDescription && (
        <div className="project-detail-body">
          <p>{project.fullDescription}</p>
        </div>
      )}

      {project.techStack && project.techStack.length > 0 && (
        <div className="tech-stack">
          <h3>Tech stack</h3>
          <div className="tech-tags">
            {project.techStack.map((tech) => (
              <span key={tech} className="tech-tag">{tech}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
