import { motion } from 'framer-motion'
import { ArrowRight, CircleHelp, ExternalLink, Search } from 'lucide-react'
import { useState } from 'react'
import { proposedResearchInterests, researchInterests } from '../data/portfolio'
import { externalResearchPapers, myResearchPapers } from '../data/researchLibrary'
import { ResearchPdfActions } from './ResearchPdfActions'
import { SectionHeading } from './SectionHeading'
import { TechnicalWritingSection } from './TechnicalWritingSection'

export function ResearchSection({ titleLevel = 'h2' }: { titleLevel?: 'h1' | 'h2' }) {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All categories')
  const categories = Array.from(new Set(externalResearchPapers.map((paper) => paper.category))).sort()
  const normalizedQuery = query.trim().toLocaleLowerCase()
  const filteredResearch = externalResearchPapers.filter((paper) => {
    const matchesCategory = selectedCategory === 'All categories' || paper.category === selectedCategory
    const searchableText = `${paper.title} ${paper.authors}`.toLocaleLowerCase()
    return matchesCategory && searchableText.includes(normalizedQuery)
  })

  return (
    <section className="section research-section" id="research" aria-labelledby="research-title">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <SectionHeading
            eyebrow="Research and writing"
            title="Research"
            id="research-title"
            description="My developing research interests and working draft, alongside selected publications by other authors."
            titleLevel={titleLevel}
          />
        </motion.div>

        <section className="research-subsection my-research" aria-labelledby="my-research-title">
          <div className="research-subsection-heading">
            <p className="research-index">01 / MY RESEARCH</p>
            <h3 id="my-research-title">Research interests and working paper</h3>
          </div>
          <ol className="research-list">
            {researchInterests.map((interest, index) => {
              const personalPaper = myResearchPapers.find((paper) => paper.researchSlug === interest.slug)
              return (
                <motion.li
                  className="research-list-entry"
                  key={interest.slug}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.14 }}
                  transition={{ duration: 0.38, delay: index * 0.05 }}
                >
                  <span className="research-list-index">{String(index + 1).padStart(2, '0')}</span>
                  <div className="research-list-content">
                    <div className="research-list-heading">
                      <h4>{interest.title}</h4>
                      <span className="research-list-status">{personalPaper?.status ?? interest.status}</span>
                    </div>
                    <p className="research-list-description">
                      {personalPaper?.description ?? interest.motivation}
                    </p>
                    <p className="research-list-question">
                      <span>Research question:</span>
                      {interest.question}
                    </p>
                    {personalPaper && (
                      <>
                        <p className="research-list-paper-title">
                          Paper: <em>{personalPaper.documentTitle}</em>
                        </p>
                        <p className="research-list-meta">
                          {personalPaper.authors} · {personalPaper.year} · {personalPaper.documentType}
                        </p>
                        <ResearchPdfActions paper={personalPaper} className="research-paper-card-actions" />
                      </>
                    )}
                    <div className="research-list-links">
                      <a href={`#/research/${interest.slug}`}>
                        Research details <ArrowRight size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </ol>
          <p className="section-footnote">
            <CircleHelp size={13} aria-hidden="true" />
            Proposed research directions are not completed experiments or findings. The Human-Centered AI paper is a working draft, not a published or empirically validated study.
          </p>
        </section>

        <section className="research-subsection proposed-directions" aria-labelledby="proposed-directions-title">
          <div className="research-subsection-heading">
            <p className="research-index">02 / PROPOSED DIRECTIONS</p>
            <h3 id="proposed-directions-title">Emerging research interests</h3>
            <p>These are interests for future supervised exploration, not completed studies or findings.</p>
          </div>
          <ol className="research-list">
            {proposedResearchInterests.map((interest, index) => (
              <li className="research-list-entry" key={interest.title}>
                <span className="research-list-index">{String(index + 1).padStart(2, '0')}</span>
                <div className="research-list-content">
                  <div className="research-list-heading">
                    <h4>{interest.title}</h4>
                    <span className="research-list-status">Proposed interest</span>
                  </div>
                  <p className="research-list-description">{interest.description}</p>
                  <a
                    className="research-related-link"
                    href="#research-library-title"
                    onClick={(event) => {
                      event.preventDefault()
                      document.getElementById('research-library-title')?.scrollIntoView({
                        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
                        block: 'start',
                      })
                    }}
                  >
                    Browse related academic resources <ArrowRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="research-subsection research-library" aria-labelledby="research-library-title">
          <div className="research-subsection-heading">
            <p className="research-index">03 / EXTERNAL PUBLICATIONS</p>
            <h3 id="research-library-title">Selected literature</h3>
            <p>These publications are by their listed authors and link to original DOI, publisher or institutional pages.</p>
          </div>
          <div className="research-library-controls">
            <label className="research-library-search">
              <span>Search title or author</span>
              <span className="research-library-input-wrap">
                <Search size={15} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search title or author"
                />
              </span>
            </label>
            <label className="research-library-category">
              <span>Category</span>
              <select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}>
                <option>All categories</option>
                {categories.map((category) => <option key={category}>{category}</option>)}
              </select>
            </label>
          </div>
          <p className="research-library-count" aria-live="polite">
            {filteredResearch.length} of {externalResearchPapers.length} publications
          </p>
          {filteredResearch.length > 0 ? (
            <ol className="publication-list">
              {filteredResearch.map((paper, index) => (
                <li className="publication-entry" key={paper.id}>
                  <span className="publication-index">{String(index + 1).padStart(2, '0')}</span>
                  <div className="publication-content">
                    <div className="publication-heading">
                      <h4>{paper.title}</h4>
                      <span>{paper.category}</span>
                    </div>
                    <p className="publication-authors">{paper.authors}</p>
                    <p className="publication-source">{paper.sourceName} · {paper.year}</p>
                    <p className="publication-description">{paper.description}</p>
                    <div className="publication-links">
                      <a href={paper.publicationUrl} target="_blank" rel="noopener noreferrer">
                        View Publication <ExternalLink size={12} aria-hidden="true" />
                      </a>
                      {paper.publisherPdfUrl && (
                        <a href={paper.publisherPdfUrl} target="_blank" rel="noopener noreferrer">
                          Publisher PDF <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="research-library-empty" role="status">No publications match this search and category.</p>
          )}
        </section>

        <TechnicalWritingSection />
      </div>
    </section>
  )
}
