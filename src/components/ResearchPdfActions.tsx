import { ArrowDownToLine, ExternalLink } from 'lucide-react'
import type { ResearchPaper } from '../data/researchLibrary'
import { usePublicPdfAvailability } from '../hooks/usePublicPdfAvailability'

type ResearchPdfActionsProps = {
  paper: ResearchPaper
  className?: string
}

export function ResearchPdfActions({ paper, className = '' }: ResearchPdfActionsProps) {
  const pdfPath = paper.pdfPath
  const availability = usePublicPdfAvailability(pdfPath)

  if (!pdfPath) return null

  if (availability !== 'available') {
    const message = availability === 'checking'
      ? 'Checking PDF availability…'
      : availability === 'error'
        ? 'The PDF could not be verified. Please try again later.'
        : 'The PDF is not available at its configured public path yet.'

    return (
      <div className={`research-pdf-actions ${className}`}>
        <p className="research-pdf-status" role="status" aria-live="polite">{message}</p>
      </div>
    )
  }

  return (
    <div className={`research-pdf-actions ${className}`}>
      <a
        className="button button-secondary"
        href={pdfPath}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Read research paper: ${paper.title}`}
      >
        Read Research Paper <ExternalLink size={13} aria-hidden="true" />
      </a>
      <a
        className="button button-primary"
        href={pdfPath}
        download={`${paper.id}.pdf`}
        aria-label={`Download PDF: ${paper.title}`}
      >
        Download PDF <ArrowDownToLine size={14} aria-hidden="true" />
      </a>
    </div>
  )
}
