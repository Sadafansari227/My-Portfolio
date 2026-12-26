import { motion } from 'framer-motion'
import { SectionHeading } from './SectionHeading'
import { technicalWriting } from '../data/portfolio'

export function TechnicalWritingSection() {
  return (
    <section className="technical-writing-subsection" aria-labelledby="technical-writing-title">
      <SectionHeading
        eyebrow="Technical writing"
        title="Research communicated clearly."
        id="technical-writing-title"
        description="Selected articles and research-based technical writing."
      />
      <ol className="technical-writing-list">
        {technicalWriting.map((item, index) => (
          <motion.li
            className="technical-writing-entry"
            key={item.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.38, delay: index * 0.06 }}
          >
            <span className="technical-writing-index">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h3>{item.title}</h3>
              <p className="technical-writing-source">{item.source} · {item.status}</p>
              <p className="technical-writing-description">{item.description}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
