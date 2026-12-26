import { useState, type ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  SearchCode,
  ShieldCheck,
} from 'lucide-react'
import { BrandMark, type BrandName } from './BrandMark'
import { ProjectsSection } from './ProjectsSection'
import { ResearchSection } from './ResearchSection'
import { SectionHeading } from './SectionHeading'
import {
  humanCenteredAiLiteratureReview,
  humanCenteredAiLiteratureReviewIntroduction,
  humanCenteredAiLiteratureReferences,
  humanCenteredAiLiteratureReviewStatus,
} from '../data/humanCenteredAiLiteratureReview'
import {
  webApplicationSecurityFramework,
  webApplicationSecurityLiterature,
  webApplicationSecurityMethodology,
  webApplicationSecurityOverview,
  webApplicationSecurityPrinciples,
  webApplicationSecurityQuestion,
  webApplicationSecurityReferences,
  webApplicationSecurityStatus,
} from '../data/webApplicationSecurityResearch'
import {
  aiResearchDiscoveryFramework,
  aiResearchDiscoveryLiterature,
  aiResearchDiscoveryMethodology,
  aiResearchDiscoveryOverview,
  aiResearchDiscoveryPrinciples,
  aiResearchDiscoveryQuestion,
  aiResearchDiscoveryReferences,
  aiResearchDiscoveryStatus,
} from '../data/aiAssistedResearchDiscovery'
import { myResearchPaper } from '../data/researchLibrary'
import { ResearchPdfActions } from './ResearchPdfActions'
import { ScrollReveal } from './ScrollReveal'
import {
  achievements,
  collaborationInterests,
  currentLearningGoals,
  profileAcademicDirection,
  profileEducation,
  profileExperiences,
  profileInterests,
  profileLearningJourney,
  profilePageIntroduction,
  profilePageSkills,
  projects,
  researchInterests,
} from '../data/portfolio'

type PortfolioPagesProps = {
  path: string
}

const profilePath = '/profile'
const researchPath = '/research'
const projectPath = '/projects'
const experiencePath = '/experience'
const skillsPath = '/skills'
const collaboratePath = '/collaborate'
const contactPath = '/contact'

export function PortfolioPages({ path }: PortfolioPagesProps) {
  if (path === profilePath) return <ProfilePage />
  if (path === experiencePath) return <ExperiencePage />
  if (path === skillsPath) return <SkillsPage />
  if (path === researchPath) return <ResearchIndexPage />
  if (path.startsWith(`${researchPath}/`)) {
    const slug = path.slice(researchPath.length + 1)
    const interest = researchInterests.find((item) => item.slug === slug)
    return interest ? <ResearchDetailPage interest={interest} /> : <NotFoundPage />
  }
  if (path === projectPath) return <ProjectIndexPage />
  if (path.startsWith(`${projectPath}/`)) {
    const slug = path.slice(projectPath.length + 1)
    const project = projects.find((item) => item.slug === slug)
    return project ? <ProjectDetailPage project={project} /> : <NotFoundPage />
  }
  if (path === collaboratePath) return <CollaborationPage />
  if (path === contactPath) return <ContactPage />
  return <NotFoundPage />
}

function PageFrame({
  eyebrow,
  title,
  intro,
  backHref = '#/',
  backLabel = 'Back to portfolio',
  children,
}: {
  eyebrow: string
  title: string
  intro: string
  backHref?: string
  backLabel?: string
  children: ReactNode
}) {
  return (
    <main className="detail-page">
      <div className="section-inner">
        <a className="detail-back" href={backHref}>
          <ArrowLeft size={14} aria-hidden="true" />
          {backLabel}
        </a>
        <header className="detail-header">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1>{title}</h1>
          <p className="detail-intro">{intro}</p>
        </header>
        {children}
      </div>
    </main>
  )
}

function DetailSection({
  label,
  title,
  children,
  className = '',
}: {
  label: string
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`detail-panel ${className}`}>
      <p className="detail-kicker">{label}</p>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function AcademicBackgroundSection() {
  return (
    <ScrollReveal
      as="section"
      className="section academic-section portfolio-content-section"
      id="academic-background"
      labelledBy="academic-background-title"
      variant="line"
    >
      <div className="section-inner">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Academic background"
            title="Building a foundation for research."
            id="academic-background-title"
            description="My current undergraduate study, academic direction, and areas I am developing through coursework and independent practice."
          />
        </ScrollReveal>
        <ScrollReveal className="academic-background-layout" delay={70}>
          <dl className="academic-facts">
            <div><dt>Programme</dt><dd>{profileEducation.degree}</dd></div>
            <div><dt>Institution</dt><dd>{profileEducation.institution}</dd></div>
            <div><dt>University</dt><dd>{profileEducation.university}</dd></div>
            <div><dt>Expected graduation</dt><dd>{profileEducation.expectedGraduation}</dd></div>
          </dl>
          <div className="academic-background-copy">
            <div>
              <h3>Academic interests</h3>
              <TagList items={profileInterests} />
            </div>
            <div>
              <h3>Direction</h3>
              <p>{profileAcademicDirection}</p>
            </div>
            <p className="academic-learning-note">{profileLearningJourney}</p>
          </div>
        </ScrollReveal>
      </div>
    </ScrollReveal>
  )
}

function ProfilePage() {
  return (
    <PageFrame
      eyebrow="About / Academic profile"
      title="Building at the intersection of technology, security and intelligent systems."
      intro={profilePageIntroduction}
    >
      <ProfileContent />
    </PageFrame>
  )
}

function ProfileContent() {
  return (
    <>
      <div className="detail-layout profile-detail-layout">
        <DetailSection label="01 / Education" title="Undergraduate study">
          <p><strong>{profileEducation.degree}</strong></p>
          <p>{profileEducation.institution}</p>
          <p>{profileEducation.university} · Expected graduation {profileEducation.expectedGraduation}</p>
        </DetailSection>
        <DetailSection label="02 / Interests" title="Technical and research interests">
          <TagList items={profileInterests} />
        </DetailSection>
        <DetailSection label="03 / Learning journey" title="Learning through practice">
          <p>{profileLearningJourney}</p>
        </DetailSection>
        <DetailSection label="04 / Direction" title="Academic and career aspirations">
          <p>{profileAcademicDirection}</p>
        </DetailSection>
        <DetailSection label="05 / In progress" title="Current learning goals">
          <ul className="detail-list">
            {currentLearningGoals.map((goal) => <li key={goal}>{goal}</li>)}
          </ul>
        </DetailSection>
      </div>
    </>
  )
}

export function SkillsSection() {
  return (
    <section className="section portfolio-content-section" id="technical-skills" aria-labelledby="skills-title">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Technical skills"
          title="Tools and areas of practice."
          id="skills-title"
          description="Technologies and technical areas from my current profile. This list describes areas of use and exploration, not proficiency ratings."
        />
        <SkillsList />
      </div>
    </section>
  )
}

function SkillsPage() {
  return (
    <PageFrame
      eyebrow="Skills / Current toolkit"
      title="Skills developed through practice."
      intro="Technologies and technical areas from my current profile. This list describes areas of use and exploration, not proficiency ratings."
    >
      <SkillsList />
    </PageFrame>
  )
}

function SkillsList() {
  return (
    <ol className="skills-list">
      {profilePageSkills.map((group, index) => (
        <ScrollReveal
          as="li"
          className="skills-list-entry"
          key={group.category}
          delay={Math.min(index, 5) * 45}
        >
          <span className="skills-list-index">{String(index + 1).padStart(2, '0')}</span>
          <div>
            <h2>{group.category}</h2>
            <TagList items={group.skills} />
          </div>
        </ScrollReveal>
      ))}
    </ol>
  )
}

export function AchievementsSection() {
  return (
    <section className="section portfolio-content-section" id="achievements" aria-labelledby="achievements-title">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Achievements and activities"
          title="Learning through participation."
          id="achievements-title"
          description="Selected training, events, project activity, and practical experience. Awards or certificates are not implied unless documented."
        />
        <ol className="achievement-list">
          {achievements.map((achievement, index) => (
            <ScrollReveal
              as="li"
              className="achievement-entry"
              key={achievement.title}
              delay={Math.min(index, 5) * 45}
            >
              <span className="achievement-index">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{achievement.title}</h3>
                <p className="achievement-meta">{achievement.organization} · {achievement.date}</p>
                <p>{achievement.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ExperiencePage() {
  return (
    <PageFrame
      eyebrow="Experience / Selected exposure"
      title="Learning through participation."
      intro="Selected workshops, technical programmes and project participation. Dates, formal outcomes and additional achievements are included only where verified."
    >
      <ExperienceList />
    </PageFrame>
  )
}

function ExperienceList() {
  return (
    <ol className="experience-timeline">
      {profileExperiences.map((experience, index) => (
        <ScrollReveal
          as="li"
          className="experience-entry"
          key={experience}
          delay={Math.min(index, 5) * 45}
        >
          <span className="experience-index">{String(index + 1).padStart(2, '0')}</span>
          <div className="experience-entry-content">
            <p className="detail-kicker">SELECTED EXPERIENCE</p>
            <h2>{experience}</h2>
          </div>
        </ScrollReveal>
      ))}
    </ol>
  )
}

function ResearchIndexPage() {
  return <main className="detail-page"><ResearchSection titleLevel="h1" /></main>
}

function ResearchDetailPage({ interest }: { interest: (typeof researchInterests)[number] }) {
  if (interest.slug === 'web-application-security') {
    return <WebApplicationSecurityResearch interest={interest} />
  }
  if (interest.slug === 'ai-assisted-research-discovery') {
    return <AiResearchDiscovery interest={interest} />
  }

  const Icon = interest.icon
  const proposalSections = [
    ['Background', interest.background],
    ['Motivation', interest.motivation],
    ['Problem statement', interest.question],
    ['Research question', interest.question],
    ['Objectives', interest.objectives],
    ['Proposed methodology', interest.methodology],
    ['Potential technology stack', interest.technology],
    ['Expected outcomes', interest.expectedOutcomes],
    ['Evaluation approach', interest.evaluation],
    ['Limitations', interest.limitations],
    ['Ethical considerations', interest.ethics],
    ['Future scope', interest.futureScope],
  ]
  const isMyResearchPaper = interest.slug === myResearchPaper.researchSlug

  return (
    <PageFrame
      eyebrow={`Research proposal / ${interest.number}`}
      title={interest.title}
      intro={isMyResearchPaper
        ? `${myResearchPaper.status} · ${myResearchPaper.documentType}`
        : 'Proposed research direction · no experiment completed'}
      backHref="#/research"
      backLabel="Back to research"
    >
      <div className="detail-status-banner">
        <Icon size={17} aria-hidden="true" />
        <span>{isMyResearchPaper
          ? 'Working Draft · proposed conceptual framework · no empirical study or validation claimed'
          : interest.status}</span>
      </div>
      {isMyResearchPaper && myResearchPaper.pdfPath && (
        <section className="detail-panel research-paper-detail" aria-labelledby="research-paper-title">
          <div className="research-paper-detail-heading">
            <p className="detail-kicker">MY RESEARCH / WORKING DRAFT</p>
            <h2 id="research-paper-title">{myResearchPaper.documentTitle}</h2>
            <p>{myResearchPaper.description}</p>
          </div>
          <dl className="research-paper-detail-metadata">
            <div><dt>Author</dt><dd>{myResearchPaper.authors}</dd></div>
            <div><dt>Programme</dt><dd>{myResearchPaper.programme}</dd></div>
            <div><dt>Institution</dt><dd>{myResearchPaper.institution}</dd></div>
            <div><dt>Year</dt><dd>{myResearchPaper.year}</dd></div>
            <div><dt>Type</dt><dd>{myResearchPaper.documentType}</dd></div>
            <div><dt>Status</dt><dd>{myResearchPaper.status}</dd></div>
          </dl>
          <ResearchPdfActions paper={myResearchPaper} className="research-paper-detail-actions" />
        </section>
      )}
      <div className={`detail-layout research-detail-layout${interest.slug === 'human-centered-ai' ? ' human-centered-research-layout' : ''}`}>
        {proposalSections.map(([title, value], index) => (
          <DetailSection
            key={title}
            label={`PROPOSAL / ${String(index + 1).padStart(2, '0')}`}
            title={title}
          >
            <p>{value}</p>
          </DetailSection>
        ))}
      </div>
      {interest.slug === 'human-centered-ai' && (
        <div className="human-centered-research-extras">
          <RelatedConnection
            title="Related Project"
            label="Related Implementation"
            description="This research explores how Human-Centered AI principles can improve personalized student career guidance. My AI Career Advisor project provides a practical starting point for exploring this area through an AI-powered career guidance application."
            href="#/projects/ai-career-advisor"
            action="Explore AI Career Advisor"
          />
          <HumanCenteredAiLiteratureReview />
          <HumanCenteredAiProposedMethodology />
          <HumanCenteredAiConceptualFramework />
        </div>
      )}
    </PageFrame>
  )
}

function WebApplicationSecurityResearch({
  interest,
}: {
  interest: (typeof researchInterests)[number]
}) {
  return (
    <PageFrame
      eyebrow={`Research proposal / ${interest.number}`}
      title={interest.title}
      intro={webApplicationSecurityOverview}
      backHref="#/research"
      backLabel="Back to research"
    >
      <div className="detail-status-banner security-research-status">
        <ShieldCheck size={17} aria-hidden="true" />
        <span>Proposed Research · Literature Review in Progress · No experiment completed</span>
      </div>

      <section className="security-question-panel" aria-labelledby="security-research-question">
        <p className="detail-kicker">RESEARCH QUESTION</p>
        <h2 id="security-research-question">{webApplicationSecurityQuestion}</h2>
      </section>

      <section className="security-literature" aria-labelledby="security-literature-title">
        <header className="security-section-header">
          <p className="detail-kicker">ACADEMIC FOUNDATIONS</p>
          <h2 id="security-literature-title">Literature Review</h2>
        </header>
        <div className="security-literature-grid">
          {webApplicationSecurityLiterature.map((section) => (
            <article className="security-literature-item" key={section.title}>
              <h3>{section.title}</h3>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.points && (
                <ul>
                  {section.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="security-framework detail-panel" aria-labelledby="security-framework-title">
        <header className="security-section-header">
          <p className="detail-kicker">PROPOSED DESIGN / NOT EXPERIMENTALLY VALIDATED</p>
          <h2 id="security-framework-title">Proposed Conceptual Framework</h2>
          <p>A layered approach to secure web application development.</p>
        </header>
        <ol className="security-framework-flow" aria-label="Five-stage proposed security framework">
          {webApplicationSecurityFramework.map((stage, index) => (
            <li className="security-framework-item" key={stage.title}>
              <article className="security-framework-stage">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </article>
              {index < webApplicationSecurityFramework.length - 1 && (
                <div className="security-framework-connector" aria-hidden="true">
                  <ArrowRight className="security-arrow-horizontal" size={14} />
                  <ArrowDown className="security-arrow-vertical" size={14} />
                </div>
              )}
            </li>
          ))}
        </ol>
        <div className="security-principles">
          <p className="detail-kicker">CROSS-CUTTING PRINCIPLES</p>
          <div>
            {webApplicationSecurityPrinciples.map((principle) => (
              <span key={principle}>{principle}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="security-methodology detail-panel" aria-labelledby="security-methodology-title">
        <header className="security-section-header">
          <p className="detail-kicker">PROPOSED RESEARCH DESIGN</p>
          <h2 id="security-methodology-title">Proposed Research Methodology</h2>
        </header>
        <ol className="security-methodology-grid">
          {webApplicationSecurityMethodology.map((stage, index) => (
            <li className="security-methodology-item" key={stage.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <aside className="security-status-note" aria-labelledby="security-status-title">
        <p className="detail-kicker" id="security-status-title">RESEARCH STATUS AND LIMITATIONS</p>
        <p>{webApplicationSecurityStatus}</p>
      </aside>

      <section className="security-references" aria-labelledby="security-references-title">
        <header className="security-section-header">
          <p className="detail-kicker">SOURCES / DOI AND OFFICIAL GUIDANCE</p>
          <h2 id="security-references-title">References</h2>
        </header>
        <div className="security-reference-groups">
          {webApplicationSecurityReferences.map((group) => (
            <section className="security-reference-group" key={group.group}>
              <h3>{group.group}</h3>
              <ol>
                {group.items.map((reference) => (
                  <li key={reference.url}>
                    <a href={reference.url} target="_blank" rel="noopener noreferrer">
                      {reference.citation}
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </section>
    </PageFrame>
  )
}

function AiResearchDiscovery({
  interest,
}: {
  interest: (typeof researchInterests)[number]
}) {
  return (
    <PageFrame
      eyebrow={`Research proposal / ${interest.number}`}
      title={interest.title}
      intro={aiResearchDiscoveryOverview}
      backHref="#/research"
      backLabel="Back to research"
    >
      <div className="detail-status-banner discovery-status-banner">
        <SearchCode size={17} aria-hidden="true" />
        <span>Proposed Research · Literature Review in Progress · No experiment completed</span>
      </div>

      <section className="discovery-question-panel" aria-labelledby="discovery-research-question">
        <p className="detail-kicker">RESEARCH QUESTION</p>
        <h2 id="discovery-research-question">{aiResearchDiscoveryQuestion}</h2>
      </section>

      <section className="discovery-literature" aria-labelledby="discovery-literature-title">
        <header className="discovery-section-header">
          <p className="detail-kicker">ACADEMIC FOUNDATIONS</p>
          <h2 id="discovery-literature-title">Literature Review</h2>
        </header>
        <div className="discovery-literature-grid">
          {aiResearchDiscoveryLiterature.map((section) => (
            <article className="discovery-literature-item" key={section.title}>
              <h3>{section.title}</h3>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.points && (
                <ul>
                  {section.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="discovery-framework detail-panel" aria-labelledby="discovery-framework-title">
        <header className="discovery-section-header">
          <p className="detail-kicker">PROPOSED DESIGN / NOT EXPERIMENTALLY VALIDATED</p>
          <h2 id="discovery-framework-title">Proposed Conceptual Framework</h2>
          <p>A human-supervised workflow for AI-assisted academic literature exploration.</p>
        </header>
        <ol className="discovery-framework-flow" aria-label="Five-stage proposed research discovery workflow">
          {aiResearchDiscoveryFramework.map((stage, index) => (
            <li className="discovery-framework-item" key={stage.title}>
              <article className="discovery-framework-stage">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </article>
              {index < aiResearchDiscoveryFramework.length - 1 && (
                <div className="discovery-framework-connector" aria-hidden="true">
                  <ArrowRight className="discovery-arrow-horizontal" size={14} />
                  <ArrowDown className="discovery-arrow-vertical" size={14} />
                </div>
              )}
            </li>
          ))}
        </ol>
        <div className="discovery-principles">
          <p className="detail-kicker">CROSS-CUTTING PRINCIPLES</p>
          <div>
            {aiResearchDiscoveryPrinciples.map((principle) => (
              <span key={principle}>{principle}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="discovery-methodology detail-panel" aria-labelledby="discovery-methodology-title">
        <header className="discovery-section-header">
          <p className="detail-kicker">PROPOSED RESEARCH DESIGN</p>
          <h2 id="discovery-methodology-title">Proposed Research Methodology</h2>
        </header>
        <ol className="discovery-methodology-grid">
          {aiResearchDiscoveryMethodology.map((stage, index) => (
            <li className="discovery-methodology-item" key={stage.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <aside className="discovery-status-note" aria-labelledby="discovery-status-title">
        <p className="detail-kicker" id="discovery-status-title">RESEARCH STATUS AND LIMITATIONS</p>
        <p>{aiResearchDiscoveryStatus}</p>
      </aside>

      <section className="discovery-references" aria-labelledby="discovery-references-title">
        <header className="discovery-section-header">
          <p className="detail-kicker">SOURCES / DOI LINKS</p>
          <h2 id="discovery-references-title">References</h2>
        </header>
        <ol className="discovery-reference-list">
          {aiResearchDiscoveryReferences.map((reference) => (
            <li key={reference.url}>
              <a href={reference.url} target="_blank" rel="noopener noreferrer">
                {reference.citation}
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </section>
    </PageFrame>
  )
}

const proposedMethodologyStages = [
  {
    title: 'Literature Analysis',
    description:
      'Review selected academic research on Human-Centered AI, Explainable AI, AI-powered career counselling and human-AI interaction in education.',
  },
  {
    title: 'Design Requirements',
    description:
      'Derive proposed design requirements from the literature, focusing on transparency, personalized recommendations, student autonomy, privacy and accessibility.',
  },
  {
    title: 'Conceptual Prototype Design',
    description:
      'Propose a prototype for an AI-powered student career guidance experience that communicates recommendation explanations, alternative career pathways and opportunities for student control.',
  },
  {
    title: 'Future User Evaluation',
    description:
      'Propose task-based usability sessions and structured student feedback to examine perceived clarity, usefulness, trust and user control. Participants, sample size, research approval and results have not been established.',
  },
]

function HumanCenteredAiProposedMethodology() {
  return (
    <section className="proposed-methodology detail-panel" aria-labelledby="proposed-methodology-title">
      <header className="proposed-methodology-header">
        <p className="detail-kicker">RESEARCH DESIGN / PROPOSED METHOD</p>
        <h2 id="proposed-methodology-title">Proposed Research Methodology</h2>
        <p>A design-oriented approach to evaluating human-centered AI career guidance.</p>
      </header>
      <ol className="methodology-stages">
        {proposedMethodologyStages.map((stage, index) => (
          <li className="methodology-stage" key={stage.title}>
            <span className="methodology-stage-number">{String(index + 1).padStart(2, '0')}</span>
            <h3>{stage.title}</h3>
            <p>{stage.description}</p>
          </li>
        ))}
      </ol>
      <aside className="methodology-status-note" aria-label="Research status and limitations">
        <p className="detail-kicker">RESEARCH STATUS AND LIMITATIONS</p>
        <p>
          This study is currently at the proposal and literature synthesis stage. No participant
          study, prototype evaluation or empirical results have been completed. Future work will
          require an appropriate study design, participant recruitment and ethical considerations.
        </p>
      </aside>
    </section>
  )
}

const conceptualFrameworkStages = [
  {
    title: 'Student Input',
    points: ['Academic background', 'Skills and interests', 'Career preferences', 'Learning goals'],
  },
  {
    title: 'AI Processing',
    points: [
      'Analyse submitted information',
      'Identify career pathways',
      'Account for available information and limitations',
    ],
  },
  {
    title: 'Personalized Recommendations',
    points: [
      'Possible career directions',
      'Relevant skill requirements',
      'Learning pathway suggestions',
    ],
  },
  {
    title: 'Explainability Layer',
    points: [
      'Explain recommendation rationale',
      'Link suggestions to student interests and skills',
      'Communicate uncertainty and limitations',
    ],
  },
  {
    title: 'Alternative Pathways',
    points: [
      'Multiple career possibilities',
      'Compare alternatives',
      'Skill-development routes',
    ],
  },
  {
    title: 'Student Control',
    points: [
      'Accept or reject suggestions',
      'Edit profile',
      'Question recommendations',
      'Decide independently',
    ],
  },
  {
    title: 'Feedback Loop',
    points: ['Voluntary feedback', 'Corrections', 'Refine future interactions'],
  },
]

const conceptualFrameworkPrinciples = [
  'Human autonomy',
  'Transparency',
  'Fairness',
  'Privacy',
  'Accessibility',
  'Accountability',
]

function HumanCenteredAiConceptualFramework() {
  return (
    <section className="conceptual-framework detail-panel" aria-labelledby="conceptual-framework-title">
      <header className="conceptual-framework-header">
        <p className="detail-kicker">RESEARCH DESIGN / CONCEPTUAL MODEL</p>
        <h2 id="conceptual-framework-title">Conceptual Framework</h2>
        <p className="conceptual-framework-subtitle">
          A proposed human-centered approach to AI-powered student career guidance
        </p>
        <span className="conceptual-framework-status">Proposed Conceptual Framework</span>
        <p className="conceptual-framework-note">
          Derived from the literature review, this proposed design is unvalidated and requires future
          evaluation. It presents future research considerations, not features confirmed in the
          existing AI Career Advisor.
        </p>
      </header>

      <ol className="framework-flow" aria-label="Seven-stage proposed career guidance workflow">
        {conceptualFrameworkStages.map((stage, index) => (
          <li className="framework-flow-item" key={stage.title}>
            <article className="framework-stage">
              <span className="framework-stage-number">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{stage.title}</h3>
                <ul>
                  {stage.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </article>
            {index < conceptualFrameworkStages.length - 1 && (
              <div className="framework-connector" aria-hidden="true">
                <ArrowRight className="framework-arrow-horizontal" size={15} />
                <ArrowDown className="framework-arrow-vertical" size={15} />
              </div>
            )}
          </li>
        ))}
      </ol>

      <section className="framework-principles" aria-labelledby="framework-principles-title">
        <p className="detail-kicker">CROSS-CUTTING DESIGN CONSIDERATIONS</p>
        <h3 id="framework-principles-title">Principles across every stage</h3>
        <div className="framework-principle-list">
          {conceptualFrameworkPrinciples.map((principle) => (
            <span key={principle}>{principle}</span>
          ))}
        </div>
      </section>

      <section className="framework-project-relationship" aria-labelledby="framework-project-title">
        <p className="detail-kicker">RESEARCH / PROJECT CONTEXT</p>
        <h3 id="framework-project-title">Relationship with AI Career Advisor</h3>
        <p>
          AI Career Advisor is a practical project related to this research direction. This framework
          proposes additional human-centered considerations for future development; it does not
          describe verified project features or validated principles.
        </p>
        <a className="detail-link" href="#/projects/ai-career-advisor">
          Explore AI Career Advisor <ArrowRight size={14} aria-hidden="true" />
        </a>
      </section>
    </section>
  )
}

function HumanCenteredAiLiteratureReview() {
  return (
    <section className="literature-review detail-panel" aria-labelledby="literature-review-title">
      <header className="literature-review-header">
        <p className="detail-kicker">RESEARCH NOTES / SELECTED LITERATURE</p>
        <h2 id="literature-review-title">Literature Review</h2>
        <p className="literature-review-subtitle">Academic foundations and existing research</p>
        <div className="literature-review-status" aria-label="Literature review status">
          <span>{humanCenteredAiLiteratureReviewStatus.researchStatus}</span>
          <span>{humanCenteredAiLiteratureReviewStatus.researchClassification}</span>
        </div>
        <p className="literature-review-note">{humanCenteredAiLiteratureReviewStatus.note}</p>
      </header>
      <div className="literature-review-content">
        <div className="literature-review-introduction">
          {humanCenteredAiLiteratureReviewIntroduction.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {humanCenteredAiLiteratureReview.map((section) => (
          <article className="literature-review-section" key={section.title}>
            <h3>{section.title}</h3>
            <div className="literature-review-prose">
              {section.blocks.map((block, index) => {
                if (block.type === 'paragraph') {
                  return <p key={`${section.title}-${index}`}>{block.text}</p>
                }

                const List = block.ordered ? 'ol' : 'ul'
                return (
                  <List key={`${section.title}-${index}`}>
                    {block.items.map((item) => <li key={item}>{item}</li>)}
                  </List>
                )
              })}
            </div>
          </article>
        ))}
      </div>
      <section className="literature-references" aria-labelledby="literature-references-title">
        <p className="detail-kicker">SOURCES / DOI</p>
        <h3 id="literature-references-title">Research References</h3>
        <div className="literature-reference-grid">
          {humanCenteredAiLiteratureReferences.map((reference) => (
            <article className="literature-reference-card" key={reference.doiUrl}>
              <p>{reference.authors} ({reference.year})</p>
              <a href={reference.doiUrl} target="_blank" rel="noopener noreferrer">
                {reference.title}
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>
    </section>
  )
}

function ProjectIndexPage() {
  return <main className="detail-page"><ProjectsSection /></main>
}

function ProjectDetailPage({ project }: { project: (typeof projects)[number] }) {
  if (project.slug === 'cyborg-themed-landing-page' || project.slug === 'techfest-30-build-in-3d') {
    return <TaskSubmissionCaseStudy project={project} />
  }
  if (project.slug === 'procrastination-detector') {
    return <ProcrastinationDetectorCaseStudy project={project} />
  }
  if (project.slug === 'cybershield') {
    return <CyberShieldCaseStudy project={project} />
  }
  if (project.slug === 'research-explorer') {
    return <ResearchExplorerConcept project={project} />
  }

  const isProposal = project.status === 'Proposed research'
  const isCareerAdvisor = project.slug === 'ai-career-advisor'
  const isQShield = project.slug === 'q-shield'
  const field = (label: string) => project.fields.find((item) => item.label === label)?.value
  const careerAdvisorSections: [string, string][] = [
    ['Project Overview', field('Project Overview') ?? 'Project overview needs confirmation.'],
    ['Problem Statement', field('Problem Statement') ?? 'Problem statement needs confirmation.'],
    ['Project Objectives', field('Project Objectives') ?? 'Objectives need confirmation.'],
    ['Key Features', field('Key Features') ?? 'Feature details need confirmation.'],
    ['Technology Stack', field('Technology Stack') ?? 'Technology stack needs confirmation.'],
    ['System Architecture', field('System Architecture') ?? 'Architecture details need confirmation.'],
    ['User Workflow', field('User Workflow') ?? 'Workflow details need confirmation.'],
    ['Development Process', field('Development Process') ?? 'Development process is not documented.'],
    ['My Contribution', field('My Contribution') ?? 'Contribution details need confirmation.'],
    ['Challenges and Solutions', field('Challenges and Solutions') ?? 'No challenge history is documented.'],
    ['Testing and Verification', field('Testing and Verification') ?? 'No test evidence is documented.'],
    ['Future Improvements', field('Future Improvements') ?? 'Future improvements need confirmation.'],
  ]
  const generalSections: [string, string][] = [
    ['Overview', project.description],
    ['Problem statement', field('Problem statement') ?? 'Not provided; confirmation is required.'],
    [
      'Objectives',
      isProposal
        ? field('Goals & contribution') ?? 'Proposed objectives require confirmation.'
        : isQShield
          ? field('Goals & contribution') ?? 'Project objectives have not been documented.'
          : 'Project objectives have not been provided and require confirmation.',
    ],
    [
      'Features',
      isProposal
        ? 'Concept only. No implemented features are verified.'
        : isQShield
          ? field('Documented features') ?? 'Documented features are not available.'
          : 'Feature list not supplied. Add confirmed features after reviewing the project materials.',
    ],
    ['Technology stack', field('Technology stack') ?? 'To be confirmed from supporting files.'],
    ['System architecture', field('Architecture & decisions') ?? 'Architecture details have not been supplied.'],
    ['My contribution', field('Goals & contribution') ?? 'Individual contribution has not been verified.'],
    [
      'Development process',
      isProposal
        ? 'This is a proposal, not an implemented project.'
        : isQShield
          ? 'The supplied project summary describes a prototype; a detailed development log was not provided.'
          : 'Development process details have not been supplied.',
    ],
    [
      'Challenges & solutions',
      'No challenge or solution details have been supplied; add them after reviewing project records.',
    ],
    [
      'Testing & evaluation',
      field('Testing & evaluation') ?? (isQShield
        ? 'Independent testing, security review, accuracy evaluation, and user testing have not been verified.'
        : 'No test results or evaluation evidence supplied.'),
    ],
    [
      'Future improvements',
      field('Limitations & next steps') ?? (isQShield
        ? 'Further implementation details and possible next steps were not supplied.'
        : 'Future improvements need confirmation.'),
    ],
  ]
  const sections = isCareerAdvisor ? careerAdvisorSections : generalSections

  return (
    <PageFrame
      eyebrow={`Case study / ${project.number}`}
      title={project.title}
      intro={project.note}
      backHref="#/projects"
      backLabel="Back to projects"
    >
      <div className="detail-status-banner">
        <span className={`status-pill${project.status === 'Details to verify' ? ' status-existing' : ''}`}>
          {project.status}
        </span>
        <span>
          {isProposal
            ? 'Proposal only · not yet implemented'
            : isCareerAdvisor
              ? 'Source implementation available · evaluation and production deployment unverified'
              : isQShield
                ? 'Prototype described · independent evaluation unverified'
                : 'Implementation details awaiting verification'}
        </span>
      </div>
      <TagList items={project.tags} />
      <div className="detail-layout project-detail-layout">
        {sections.slice(0, 4).map(([title, value], index) => (
          <DetailSection key={title} label={`CASE STUDY / ${String(index + 1).padStart(2, '0')}`} title={title}>
            <ProjectSectionContent value={value} />
          </DetailSection>
        ))}
        <DetailSection label="CASE STUDY / 05" title="Visual documentation">
          <div className="project-gallery-placeholder">
            <span>{isCareerAdvisor ? 'No screenshots found in the repository' : 'No project screenshots supplied'}</span>
            <p>
              {isCareerAdvisor
                ? 'Add verified application screenshots here when available; no illustrative or generated images are presented as product captures.'
                : 'Visual demonstrations will appear here when verified project images are available.'}
            </p>
          </div>
        </DetailSection>
        {sections.slice(4).map(([title, value], index) => (
          <DetailSection key={title} label={`CASE STUDY / ${String(index + 6).padStart(2, '0')}`} title={title}>
            <ProjectSectionContent value={value} />
          </DetailSection>
        ))}
        {isCareerAdvisor ? (
          <DetailSection label="CASE STUDY / SOURCE" title="GitHub Repository">
            <p>Source code reviewed for this case study. The repository includes the static frontend, Express backend, interview page, and database dashboard.</p>
            <a
              className="detail-link repository-link"
              href="https://github.com/Sadafansari227/Sadafansari227"
              target="_blank"
              rel="noreferrer"
            >
              <BrandMark brand="github" size={15} />
              View GitHub repository
              <ExternalLink size={13} aria-hidden="true" />
            </a>
            <p className="detail-muted repository-deployment-note">
              A GitHub Pages workflow is present for static files; a live, connected backend/demo was not verified.
            </p>
          </DetailSection>
        ) : isQShield ? (
          <DetailSection label="CASE STUDY / LINKS" title="Repository & live demo">
            <p>A repository URL and live demo were not supplied for this prototype.</p>
          </DetailSection>
        ) : (
          <DetailSection label="CASE STUDY / LINKS" title="Repository & live demo">
            <p>Verified GitHub repository and live demo links have not been supplied.</p>
            <div className="detail-link-placeholder">
              <span><BrandMark brand="github" size={15} /> Repository not provided</span>
              <span><ExternalLink size={15} aria-hidden="true" /> Live demo not provided</span>
            </div>
          </DetailSection>
        )}
      </div>
      {project.slug === 'ai-career-advisor' && (
        <RelatedConnection
          title="Research Connection"
          label="Related Research"
          description="AI Career Advisor is a practical project related to my proposed research direction, not evidence that its principles or hypotheses are validated. The research independently investigates explainability, personalization, transparency, and student autonomy; the repository does not show that the application implements or evaluates those principles."
          href="#/research/human-centered-ai"
          action="Explore Related Research"
        />
      )}
    </PageFrame>
  )
}

function TaskSubmissionCaseStudy({
  project,
}: {
  project: (typeof projects)[number]
}) {
  const field = (label: string) => project.fields.find((item) => item.label === label)?.value ?? ''
  const features = field('Documented features').split(/\r?\n/).filter(Boolean)

  return (
    <PageFrame
      eyebrow={`Case study / ${project.number}`}
      title={project.title}
      intro={project.note}
      backHref="#/projects"
      backLabel="Back to projects"
    >
      <div className="detail-status-banner task-submission-status">
        <span className="status-pill">Implemented · evaluation unverified</span>
        <span>Documented features and technologies · independent testing not verified</span>
      </div>

      <div className="task-submission-case-study">
        <DetailSection label="01 / Project overview" title="An interactive web experience">
          <p>{project.description}</p>
        </DetailSection>

        <DetailSection label="02 / Context and objective" title="Campus ambassador task submission">
          <p>{field('Context and objective')}</p>
        </DetailSection>

        <section className="task-submission-feature-section" aria-labelledby="task-submission-features-title">
          <p className="detail-kicker">03 / DOCUMENTED IMPLEMENTATION</p>
          <h2 id="task-submission-features-title">Key features</h2>
          <ul className="task-submission-feature-grid">
            {features.map((feature, index) => (
              <li key={feature}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {feature}
              </li>
            ))}
          </ul>
        </section>

        <div className="detail-layout task-submission-approach-grid">
          <DetailSection label="04 / Technology" title="Technology stack">
            <TagList items={project.tags} />
          </DetailSection>
          <DetailSection label="05 / Development approach" title="My development approach">
            <p>{field('Development approach')}</p>
          </DetailSection>
        </div>

        <DetailSection label="06 / Scope and evidence" title="Limitations and evaluation">
          <p>{field('Limitations and evidence')}</p>
        </DetailSection>

        <section className="task-submission-project-links" aria-labelledby="task-submission-links-title">
          <div>
            <p className="detail-kicker">07 / PROJECT LINKS</p>
            <h2 id="task-submission-links-title">Explore the submission</h2>
          </div>
          <div className="task-submission-link-actions">
            {project.repositoryUrl && (
              <a className="button button-secondary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
                <BrandMark brand="github" size={15} />
                GitHub Repository
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
            {project.liveUrl && (
              <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Live Project
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </section>
      </div>
    </PageFrame>
  )
}

function ProcrastinationDetectorCaseStudy({
  project,
}: {
  project: (typeof projects)[number]
}) {
  const field = (label: string) => project.fields.find((item) => item.label === label)?.value ?? ''
  const features = field('Key implemented features').split(/\r?\n/).filter(Boolean)
  const futureImprovements = field('Future improvements').split(/\r?\n/).filter(Boolean)

  return (
    <PageFrame
      eyebrow={`Case study / ${project.number}`}
      title={project.title}
      intro={project.note}
      backHref="#/projects"
      backLabel="Back to projects"
    >
      <div className="detail-status-banner procrastination-case-study-status">
        <span className="status-pill">Implemented · evaluation unverified</span>
      </div>

      <div className="procrastination-case-study">
        <DetailSection label="01 / Project overview" title="A dashboard for reflecting on focus">
          <p>{project.description}</p>
        </DetailSection>

        <DetailSection label="02 / Problem and motivation" title="Making self-reported work sessions visible">
          <p>{field('Problem and motivation')}</p>
        </DetailSection>

        <section className="procrastination-feature-section" aria-labelledby="procrastination-features-title">
          <p className="detail-kicker">03 / IMPLEMENTED FUNCTIONALITY</p>
          <h2 id="procrastination-features-title">Key features</h2>
          <ul className="procrastination-feature-grid">
            {features.map((feature, index) => (
              <li key={feature}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {feature}
              </li>
            ))}
          </ul>
        </section>

        <DetailSection label="04 / Technology" title="Technology stack">
          <TagList items={project.tags} />
          <p className="procrastination-stack-note">
            Git and GitHub for version control · GitHub Pages deployment.
          </p>
        </DetailSection>

        <div className="detail-layout procrastination-approach-grid">
          <DetailSection label="05 / Design approach" title="Terminal-inspired interaction">
            <p>{field('Design approach')}</p>
          </DetailSection>
          <DetailSection label="06 / Implementation" title="Frontend state and local data">
            <p>{field('Implementation highlights')}</p>
          </DetailSection>
        </div>

        <div className="detail-layout procrastination-limitations-grid">
          <DetailSection label="07 / Limitations" title="Scope and evidence">
            <p>{field('Limitations')}</p>
          </DetailSection>
          <DetailSection label="FUTURE / PLANNED" title="Potential improvements">
            <ul className="detail-list">
              {futureImprovements.map((improvement) => <li key={improvement}>{improvement}</li>)}
            </ul>
          </DetailSection>
        </div>

        <section className="procrastination-project-links" aria-labelledby="procrastination-links-title">
          <div>
            <p className="detail-kicker">08 / PROJECT LINKS</p>
            <h2 id="procrastination-links-title">Explore the project</h2>
          </div>
          <div className="procrastination-link-actions">
            <a
              className="button button-secondary"
              href="https://github.com/Sadafansari227/overengineered-procrastination-detector"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BrandMark brand="github" size={15} />
              GitHub Repository
              <ExternalLink size={13} aria-hidden="true" />
            </a>
            <a
              className="button button-primary"
              href="https://sadafansari227.github.io/overengineered-procrastination-detector/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </PageFrame>
  )
}

function CyberShieldCaseStudy({
  project,
}: {
  project: (typeof projects)[number]
}) {
  const field = (label: string) => project.fields.find((item) => item.label === label)?.value ?? ''
  const features = field('Implemented features').split(/\r?\n/).filter(Boolean)

  return (
    <PageFrame
      eyebrow={`Case study / ${project.number}`}
      title={project.title}
      intro={project.note}
      backHref="#/projects"
      backLabel="Back to projects"
    >
      <div className="detail-status-banner cybershield-case-study-status">
        <span className="status-pill">Implemented · evaluation unverified</span>
        <TagList items={project.tags.slice(0, 2)} />
      </div>

      <div className="cybershield-case-study">
        <DetailSection label="01 / Project overview" title="Local heuristic security checks">
          <p>{project.description}</p>
        </DetailSection>

        <DetailSection label="02 / Problem and motivation" title="A manual first look at suspicious content">
          <p>{field('Problem and motivation')}</p>
        </DetailSection>

        <section className="cybershield-feature-section" aria-labelledby="cybershield-features-title">
          <p className="detail-kicker">03 / VERIFIED FUNCTIONALITY</p>
          <h2 id="cybershield-features-title">Implemented features</h2>
          <ul className="cybershield-feature-grid">
            {features.map((feature, index) => (
              <li key={feature}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{feature}</p>
              </li>
            ))}
          </ul>
        </section>

        <DetailSection label="04 / Detection design" title="Local, rule-based heuristics">
          <p>{field('Technical approach')}</p>
        </DetailSection>

        <div className="detail-layout cybershield-technical-grid">
          <DetailSection label="05 / Technology" title="Android technology stack">
            <TagList items={['Kotlin', 'Android Studio', 'Jetpack Compose', 'Android SDK', 'Gradle']} />
            <p className="cybershield-detail-note">
              The repository also declares Navigation Compose, Material 3, Coroutines, Gson and SharedPreferences.
            </p>
          </DetailSection>
          <DetailSection label="06 / Interface and design" title="Cybersecurity-focused Android UI">
            <p>{field('Android interface and design')}</p>
          </DetailSection>
        </div>

        <div className="detail-layout cybershield-limitations-grid">
          <DetailSection label="07 / Limitations and future work" title="Prototype scope and next steps">
            <p>{field('Limitations and future improvements')}</p>
          </DetailSection>
          <DetailSection label="DATA / PRIVACY" title="Local storage and data handling">
            <p>{field('Data and privacy')}</p>
          </DetailSection>
        </div>

        <section className="cybershield-project-links" aria-labelledby="cybershield-links-title">
          <div>
            <p className="detail-kicker">08 / SOURCE</p>
            <h2 id="cybershield-links-title">Project repository</h2>
          </div>
          <a
            className="button button-secondary"
            href="https://github.com/Sadafansari227/CyberShieldLocal"
            target="_blank"
            rel="noopener noreferrer"
          >
            <BrandMark brand="github" size={15} />
            View GitHub Repository
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </section>
      </div>
    </PageFrame>
  )
}

const researchExplorerWorkflow = [
  {
    title: 'Research Query',
    description: 'Frame the question and define the scope.',
  },
  {
    title: 'Literature Retrieval',
    description: 'Find scholarly material relevant to the query.',
  },
  {
    title: 'Relevance Analysis',
    description: 'Review and organize sources by relevance.',
  },
  {
    title: 'AI-Assisted Synthesis',
    description: 'Explore themes with source-aware assistance.',
  },
  {
    title: 'Researcher Verification',
    description: 'Check generated information against original sources.',
  },
]

function ResearchExplorerConcept({
  project,
}: {
  project: (typeof projects)[number]
}) {
  const field = (label: string) => project.fields.find((item) => item.label === label)?.value ?? ''
  const proposedCapabilities = field('Proposed capabilities').split(/\r?\n/).filter(Boolean)

  return (
    <PageFrame
      eyebrow={`Research concept / ${project.number}`}
      title={project.title}
      intro={project.description}
      backHref="#/projects"
      backLabel="Back to projects"
    >
      <div className="detail-status-banner research-explorer-status">
        <span className="status-pill">Proposed Research · Not Implemented</span>
      </div>

      <div className="research-explorer-concept">
        <DetailSection label="01 / Project overview" title="A workspace for undergraduate literature exploration">
          <p>
            Research Explorer is a proposed AI-assisted academic research workspace for undergraduate
            students. It is intended to support discovering scholarly literature, organizing sources,
            exploring research questions, and examining literature with source-aware assistance.
          </p>
        </DetailSection>

        <DetailSection label="02 / Research problem" title="From finding sources to forming questions">
          <p>{field('Research problem')}</p>
        </DetailSection>

        <section className="research-explorer-capabilities" aria-labelledby="research-explorer-capabilities-title">
          <p className="detail-kicker">03 / PROPOSED CAPABILITIES · NOT IMPLEMENTED</p>
          <h2 id="research-explorer-capabilities-title">Proposed approach</h2>
          <ul>
            {proposedCapabilities.map((capability, index) => (
              <li key={capability}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {capability}
              </li>
            ))}
          </ul>
        </section>

        <section className="research-explorer-architecture detail-panel" aria-labelledby="research-explorer-architecture-title">
          <header className="research-explorer-section-header">
            <p className="detail-kicker">04 / PROPOSED WORKFLOW</p>
            <h2 id="research-explorer-architecture-title">Conceptual architecture</h2>
          </header>
          <ol className="research-explorer-flow">
            {researchExplorerWorkflow.map((stage, index) => (
              <li key={stage.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <DetailSection label="05 / Future research" title="Research and evaluation plan">
          <p>{field('Research and evaluation plan')}</p>
        </DetailSection>
      </div>
    </PageFrame>
  )
}

function ProjectSectionContent({ value }: { value: string }) {
  const items = value.split(/\r?\n/).filter(Boolean)
  if (items.length > 1) {
    return (
      <ul className="detail-list">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    )
  }

  return <p>{value}</p>
}

function RelatedConnection({
  title,
  label,
  description,
  href,
  action,
}: {
  title: string
  label: string
  description: string
  href: string
  action: string
}) {
  return (
    <section className="related-connection detail-panel" aria-label={title}>
      <div className="related-connection-copy">
        <p className="detail-kicker">{label}</p>
        <h2>{title}</h2>
        <p>{description}</p>
        <a className="button button-secondary related-connection-button" href={href}>
          {action} <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
      <ResearchProjectRelationship />
    </section>
  )
}

function ResearchProjectRelationship() {
  return (
    <div className="research-project-relationship" aria-label="Research informs the project direction; the project does not validate research findings">
      <a className="relationship-node" href="#/research/human-centered-ai">
        <span>Human-Centered AI Research</span>
        <small>Proposed Research</small>
      </a>
      <div className="relationship-step">
        <ArrowDown size={15} aria-hidden="true" />
        <span>Identifies the problem and investigates possible approaches</span>
      </div>
      <div className="relationship-node relationship-concept">
        <span>AI Career Guidance</span>
        <small>Application area</small>
      </div>
      <div className="relationship-step">
        <ArrowDown size={15} aria-hidden="true" />
        <span>Practical project direction; not evidence that hypotheses are correct</span>
      </div>
      <a className="relationship-node" href="#/projects/ai-career-advisor">
        <span>AI Career Advisor Project</span>
        <small>Implemented · evaluation unverified</small>
      </a>
      <p className="relationship-note">Research evaluation and findings will be documented separately.</p>
    </div>
  )
}

function CollaborationPage() {
  return (
    <PageFrame
      eyebrow="Collaboration / Open to learning together"
      title="Good questions are better explored together."
      intro="I’m interested in supervised research projects, technology collaborations, and short-term academic opportunities. No institutional affiliation or confirmed partnership is implied."
    >
      <div className="collaboration-detail-grid">
        <DetailSection label="01 / Research" title="Research collaboration">
          <p>Open to discussing proposed research questions and supervised research opportunities in AI, cybersecurity, and research-oriented applications.</p>
        </DetailSection>
        <DetailSection label="02 / Academic" title="Academic projects">
          <p>Interested in learning through scoped academic projects with clear goals, documentation, and appropriate supervision.</p>
        </DetailSection>
        <DetailSection label="03 / Technology" title="AI & cybersecurity">
          <p>Interested in practical, defensive, and student-focused technology projects. Scope and responsibilities would be agreed collaboratively.</p>
        </DetailSection>
        <DetailSection label="04 / Community" title="Hackathons & technical discussions">
          <p>Open to future hackathon collaboration and technical discussions. No prior participation or award is claimed here.</p>
        </DetailSection>
        <DetailSection label="05 / Opportunities" title="Short-term research opportunities">
          <p>Interested in exploring short-term supervised opportunities and contributing through careful implementation, experimentation, and technical documentation.</p>
        </DetailSection>
      </div>
      <a className="button button-primary collaboration-cta" href="#/contact">
        Start a conversation <ArrowRight size={14} aria-hidden="true" />
      </a>
      <div className="collaboration-interest-tags">
        {collaborationInterests.map((interest) => {
          const Icon = interest.icon
          return <span key={interest.label}><Icon size={14} aria-hidden="true" />{interest.label}</span>
        })}
      </div>
    </PageFrame>
  )
}

export function ContactSection() {
  return (
    <ScrollReveal
      as="section"
      className="section contact-section portfolio-content-section"
      id="contact"
      labelledBy="contact-title"
      variant="line"
    >
      <div className="section-inner">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s make room for a new idea."
            id="contact-title"
            description="For research collaboration, supervised projects, or a thoughtful exchange about technology, I’d be glad to connect."
          />
        </ScrollReveal>
        <ScrollReveal delay={70}>
          <ContactContent />
        </ScrollReveal>
      </div>
    </ScrollReveal>
  )
}

type SocialProfile = {
  name: string
  handle: string
  href?: string
  brand: BrandName
}

const socialProfiles: SocialProfile[] = [
  { name: 'LinkedIn', handle: 'sadaf-ansari-349328254', href: 'https://www.linkedin.com/in/sadaf-ansari-349328254/', brand: 'linkedin' },
  { name: 'GitHub', handle: 'Sadafansari227', href: 'https://github.com/Sadafansari227', brand: 'github' },
  { name: 'Instagram', handle: '@sadafansari227', href: 'https://www.instagram.com/sadafansari227/', brand: 'instagram' },
  { name: 'X', handle: '@SadafAnsar31602', href: 'https://x.com/SadafAnsar31602', brand: 'x' },
  { name: 'Figma', handle: '@sadafansari', href: 'https://www.figma.com/files/team/1439858547859265119/user/1439858545978140225?fuid=1439858545978140225', brand: 'figma' },
]

function ContactPage() {
  return (
    <PageFrame
      eyebrow="Contact / Connect"
      title="Let’s make room for a new idea."
      intro="For research collaboration, supervised projects, or a thoughtful exchange about technology, I’d be glad to connect."
    >
      <ContactContent />
    </PageFrame>
  )
}

function ContactContent() {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const email = 'sadafansari3179@gmail.com'

  const copyEmail = async () => {
    setCopied(false)
    setCopyError(false)
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopyError(true)
    }
  }

  return (
    <>
      <div className="contact-email-panel">
        <div>
          <p className="detail-kicker">EMAIL / DIRECT CONTACT</p>
          <h2><a href={`mailto:${email}`}>{email}</a></h2>
          <p role="status" aria-live="polite">
            {copied ? 'Email copied' : copyError ? 'Copy unavailable. You can select the email address above.' : 'For academic and project enquiries.'}
          </p>
        </div>
        <button className="button button-secondary" type="button" onClick={copyEmail}>
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          {copied ? 'Email copied' : 'Copy email'}
        </button>
      </div>
      <div className="social-card-grid">
        {socialProfiles.map(({ name, handle, href, brand }) => {
          const contents = (
            <>
              <span className="social-card-icon"><BrandMark brand={brand} size={19} /></span>
              <span className="social-card-copy">
                <strong>{name}</strong>
                <span>{handle}</span>
              </span>
              {href && <ArrowUpRight size={15} aria-hidden="true" />}
            </>
          )
          return href ? (
            <a
              className="social-card"
              href={href}
              key={name}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${name} profile in a new tab`}
            >
              {contents}
            </a>
          ) : (
            <div className="social-card social-card-static" key={name}>
              {contents}
            </div>
          )
        })}
      </div>
      <p className="contact-details-note"><Mail size={14} aria-hidden="true" /> Email is the preferred contact method.</p>
      <p className="contact-collaboration-link">
        Interested in collaboration? <a href="#/collaborate">Read about research and project opportunities.</a>
      </p>
    </>
  )
}

function NotFoundPage() {
  return (
    <PageFrame
      eyebrow="404 / Page not found"
      title="This page isn’t in the portfolio."
      intro="The route may have changed, or the requested detail page has not been added."
    >
      <a className="detail-link" href="#/">Return to homepage <ArrowRight size={14} aria-hidden="true" /></a>
    </PageFrame>
  )
}

function TagList({ items }: { items: string[] }) {
  return (
    <div className="detail-tags">
      {items.map((item) => <span key={item}>{item}</span>)}
    </div>
  )
}
