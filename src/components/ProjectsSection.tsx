import { motion } from 'framer-motion'
import { ArrowDownToLine, ArrowRight, ExternalLink } from 'lucide-react'
import { usePublicPdfAvailability } from '../hooks/usePublicPdfAvailability'
import { projects } from '../data/portfolio'
import { BrandMark } from './BrandMark'
import { SectionHeading } from './SectionHeading'

const projectOrder = [
  'q-shield',
  'cyberquest',
  'ai-career-advisor',
  'cybershield',
  'procrastination-detector',
  'research-explorer',
  'cyborg-themed-landing-page',
  'techfest-30-build-in-3d',
]
const orderedProjects = [...projects].sort(
  (a, b) => projectOrder.indexOf(a.slug) - projectOrder.indexOf(b.slug),
)

export function ProjectsSection() {
  return (
    <section className="section projects-section portfolio-content-section" id="projects" aria-labelledby="projects-title">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects"
          id="projects-title"
          description="Implemented projects and proposed concepts, with contribution and evaluation status stated transparently."
        />
        <ol className="project-list">
          {orderedProjects.map((project, index) => (
            <ProjectEntry key={project.slug} project={project} displayNumber={index + 1} index={index} />
          ))}
        </ol>
        <p className="section-footnote">
          Project descriptions are based on available repository documentation and implementation evidence. Independent evaluation and user testing are not claimed unless verified.
        </p>
      </div>
    </section>
  )
}

function ProjectEntry({
  project,
  displayNumber,
  index,
}: {
  project: (typeof projects)[number]
  displayNumber: number
  index: number
}) {
  const pdfAvailability = usePublicPdfAvailability(project.documentationPdfPath)

  return (
    <motion.li
      className="project-list-entry"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.38, delay: index % 3 * 0.05 }}
    >
      <div className="project-list-index" aria-label={`Project ${String(displayNumber).padStart(2, '0')}`}>
        <span>Project</span>
        <strong>{String(displayNumber).padStart(2, '0')}</strong>
      </div>
      <div className="project-list-content">
        <h3>{project.title}</h3>
        <p className="project-list-status">{project.status}</p>
        <p className="project-list-description">{project.description}</p>
        {project.tags.length > 0 && (
          <p className="project-list-technologies">{project.tags.join(' · ')}</p>
        )}
        <div className="project-list-links">
          <a href={`#/projects/${project.slug}`}>
            Case study <ArrowRight size={13} aria-hidden="true" />
          </a>
          {project.documentationPdfPath && pdfAvailability === 'available' ? (
            <a href={project.documentationPdfPath} download target="_blank" rel="noopener noreferrer">
              Project Documentation PDF <ArrowDownToLine size={13} aria-hidden="true" />
            </a>
          ) : (
            <span className="project-resource-unavailable">
              Documentation PDF · {pdfAvailability === 'checking' ? 'Checking' : 'Coming Soon'}
            </span>
          )}
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Live Demo <ExternalLink size={12} aria-hidden="true" />
            </a>
          ) : (
            <span className="project-resource-unavailable">Live Demo · Coming Soon</span>
          )}
          {project.repositoryUrl ? (
            <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
              <BrandMark brand="github" size={14} /> GitHub <ExternalLink size={12} aria-hidden="true" />
            </a>
          ) : (
            <span className="project-resource-unavailable">GitHub · Coming Soon</span>
          )}
        </div>
      </div>
    </motion.li>
  )
}
