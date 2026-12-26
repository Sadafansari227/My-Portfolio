import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { myResearchPaper } from '../data/researchLibrary'
import { projects } from '../data/portfolio'
import { AcademicBackgroundSection, ContactSection } from './PortfolioPages'
import { Hero } from './Hero'
import { ScrollReveal } from './ScrollReveal'
import { SectionHeading } from './SectionHeading'

const featuredProjects = projects.filter((project) => (
  project.slug === 'q-shield' || project.slug === 'cyberquest'
))

export function HomePage() {
  return (
    <main className="home-page">
      <Hero />
      <AcademicBackgroundSection />

      <ScrollReveal as="div" className="portfolio-column-grid home-projects-research-grid" variant="line">
        <section className="section home-column-preview" aria-labelledby="home-projects-title">
          <div className="section-inner">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Selected work"
                title="Projects"
                id="home-projects-title"
                description="A brief look at two projects. The complete project collection and case studies are on the Projects page."
              />
            </ScrollReveal>
            <ol className="home-preview-list">
              {featuredProjects.map((project, index) => (
                <ScrollReveal
                  as="li"
                  className="home-preview-entry"
                  key={project.slug}
                  delay={Math.min(index, 3) * 55}
                >
                  <span className="home-preview-index">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="home-preview-status">{project.status}</p>
                    <h3>{project.title}</h3>
                    <p className="home-preview-copy">{project.description}</p>
                    <a className="home-preview-detail-link" href={`#/projects/${project.slug}`}>
                      Project overview <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </ScrollReveal>
              ))}
            </ol>
            <ScrollReveal delay={90}>
              <a className="button button-secondary home-preview-button" href="#/projects">
                Explore all projects <ArrowRight size={14} aria-hidden="true" />
              </a>
            </ScrollReveal>
          </div>
        </section>

        <section className="section home-column-preview" aria-labelledby="home-research-title">
          <div className="section-inner">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Research"
                title="Questions worth exploring."
                id="home-research-title"
                description="A snapshot of my developing interests and working draft. The Research page contains the full topics and resources."
              />
            </ScrollReveal>
            <ScrollReveal className="home-research-paper" variant="right" delay={55}>
              <p className="home-preview-status">{myResearchPaper.status}</p>
              <h3>{myResearchPaper.documentTitle}</h3>
              <p className="home-preview-copy">
                {myResearchPaper.description}
              </p>
              <p className="home-research-note">
                Other areas of interest include cybersecurity, artificial intelligence, and advanced computing.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={90}>
              <a className="button button-secondary home-preview-button" href="#/research">
                Explore research <ArrowRight size={14} aria-hidden="true" />
              </a>
            </ScrollReveal>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal as="div" className="portfolio-column-grid home-skills-achievements-grid" variant="line">
        <section className="section home-column-preview" aria-labelledby="home-skills-title">
          <div className="section-inner">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Technical skills"
                title="Skills"
                id="home-skills-title"
                description="A developing toolkit across programming, web development, cybersecurity, and AI."
              />
              <a className="button button-secondary home-preview-button" href="#/skills">
                View skills <ArrowRight size={14} aria-hidden="true" />
              </a>
            </ScrollReveal>
          </div>
        </section>

        <section className="section home-column-preview" aria-labelledby="home-achievements-title">
          <div className="section-inner">
            <ScrollReveal delay={70}>
              <SectionHeading
                eyebrow="Selected activities"
                title="Achievements"
                id="home-achievements-title"
                description="A short overview of workshops, hackathons, and technology-related activities."
              />
              <a className="button button-secondary home-preview-button" href="#/experience">
                View achievements <ArrowRight size={14} aria-hidden="true" />
              </a>
            </ScrollReveal>
          </div>
        </section>
      </ScrollReveal>

      <ContactSection />
    </main>
  )
}
