import { projects } from '@/lib/projects'
import { notFound } from 'next/navigation'
import { HandDrawnButton } from '@/components/HandDrawnButton'
import { OrnamentDivider } from '@/components/OrnamentDivider'
import { FeatherCursor } from '@/components/FeatherCursor'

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
    <>
      <FeatherCursor />
      <div className="scroll-document">
        <div className="parchment-body">
          <div className="ink-spot" style={{ width: 90, height: 55, top: '10%', left: '4%', transform: 'rotate(14deg)' }} />
          <div className="ink-spot" style={{ width: 44, height: 30, top: '80%', left: '7%', transform: 'rotate(6deg)' }} />

          <div className="parchment-inner" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            
            {/* Category Banner Top Right */}
            {project.category && (
              <div style={{ position: 'absolute', top: 0, right: 0, padding: '6px 14px', border: '1.5px solid var(--gold)', background: 'var(--ink)', color: 'var(--parchment)', fontFamily: "'Cinzel', serif", fontSize: '0.75rem', fontWeight: 'bold' }}>
                {project.category}
              </div>
            )}

            <div style={{ marginBottom: 20 }}>
              <HandDrawnButton href="/">&#8592; RETURN TO CODEX</HandDrawnButton>
            </div>

            <p style={{ fontFamily: "'Cinzel', serif", fontSize: '0.8rem', letterSpacing: '0.25em', color: 'var(--ink-faint)', textAlign: 'center', marginTop: 16 }}>
              ✦ PROJECT CHRONICLES ✦
            </p>
            <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(2.4rem, 6vw, 4.2rem)', fontWeight: 900, color: 'var(--ink)', textAlign: 'center', letterSpacing: '0.08em', marginTop: 10 }}>
              {project.title}
            </h1>
            <p style={{ fontFamily: "'IM Fell English', serif", fontStyle: 'italic', textAlign: 'center', fontSize: '1.25rem', color: 'var(--ink-faint)', marginTop: 4 }}>
              ~ {project.type} ~
            </p>

            <OrnamentDivider style="wave" />

            {/* Brief Description */}
            <div style={{ fontSize: '1.15rem', lineHeight: 1.8, color: 'var(--ink)', textAlign: 'center', margin: '24px 0' }}>
              <p className="drop-cap">{project.description}</p>
            </div>

            {/* CTA Buttons in the first section */}
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 40 }}>
              {project.webLink && <HandDrawnButton href={project.webLink} variant="primary">VIEW SITE</HandDrawnButton>}
              {project.codeLink && <HandDrawnButton href={project.codeLink} variant="secondary">VIEW SOURCE</HandDrawnButton>}
              {project.demoLink && <HandDrawnButton href={project.demoLink} variant="secondary">LIVE DEMO</HandDrawnButton>}
              {project.appLink && <HandDrawnButton href={project.appLink} variant="secondary">GET APP</HandDrawnButton>}
            </div>

            {/* Image Section in the Middle */}
            <div style={{ marginBottom: 40, textAlign: 'center' }}>
              {project.imageUrl && (
                <div style={{ border: '3px solid var(--gold)', borderRadius: 8, overflow: 'hidden', display: 'inline-block', maxWidth: '100%', padding: '10px', background: 'rgba(255,255,255,0.7)', boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}>
                  <img src={project.imageUrl} alt={project.title} style={{ maxWidth: '100%', maxHeight: 450, display: 'block' }} />
                </div>
              )}
            </div>

            <div style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--ink)' }}>
              {project.fullDescription && <p style={{ marginTop: 16 }}>{project.fullDescription}</p>}
            </div>

            {/* Tech Stack */}
            {project.techStack && project.techStack.length > 0 && (
              <div style={{ marginTop: 40, paddingBottom: 40 }}>
                <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.2rem', color: 'var(--ink)', borderBottom: '1.5px solid var(--parchment-shadow)', paddingBottom: 8, marginBottom: 16 }}>
                  Arcane Architecture (Tech Stack)
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {project.techStack.map(tech => (
                    <span key={tech} style={{ background: 'rgba(100,70,20,0.06)', border: '1.5px solid var(--parchment-shadow)', padding: '6px 12px', fontFamily: "'Cinzel', serif", fontSize: '0.75rem', fontWeight: 'bold' }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  )
}
