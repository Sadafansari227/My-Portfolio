export type ResearchOwnership = 'my-research' | 'external-publication'

export type ResearchPaper = {
  id: string
  title: string
  authors: string
  year: number
  category: string
  description: string
  status: string
  owner: ResearchOwnership
  pdfPath?: string
  doi?: string
  publicationUrl?: string
  publisherPdfUrl?: string
  sourceName: string
  researchSlug?: string
  documentTitle?: string
  documentType?: string
  programme?: string
  institution?: string
}

export const myResearchPaper: ResearchPaper = {
  id: 'human-centered-ai-career-guidance',
  title: 'Human-Centered AI for Personalized Student Career Guidance',
  documentTitle: 'Designing a Human-Centered AI Career Guidance System for Undergraduate Students',
  authors: 'Sadaf Ansari',
  year: 2026,
  category: 'Human-Centered AI',
  description:
    'A literature-informed design study proposing a human-centred framework for AI-supported career guidance, focusing on student agency, explainability, privacy, fairness, human oversight and evaluation.',
  status: 'Working Draft',
  owner: 'my-research',
  documentType: 'Literature-informed design study / proposed conceptual framework',
  pdfPath: `${import.meta.env.BASE_URL}research/my-research/human-centered-ai-career-guidance-sadaf-ansari.pdf`,
  sourceName: "G. M. Momin Women's College, University of Mumbai",
  researchSlug: 'human-centered-ai',
  programme: 'B.Sc. Information Technology',
  institution: "G. M. Momin Women's College, University of Mumbai",
}

export const researchPapers: ResearchPaper[] = [
  myResearchPaper,
  {
    id: 'survey-intrusion-detection-systems',
    title: 'Survey of intrusion detection systems: techniques, datasets and challenges',
    authors: 'Ansam Khraisat, Iqbal Gondal, Peter W. Vamplew and Joarder Kamruzzaman',
    year: 2019,
    category: 'Cybersecurity',
    description:
      'A survey of intrusion detection system techniques, datasets and research challenges.',
    status: 'Published',
    owner: 'external-publication',
    doi: '10.1186/s42400-019-0038-7',
    publicationUrl: 'https://doi.org/10.1186/s42400-019-0038-7',
    publisherPdfUrl: 'https://link.springer.com/content/pdf/10.1186/s42400-019-0038-7.pdf',
    sourceName: 'Cybersecurity (Springer Nature)',
  },
  {
    id: 'machine-learning-cybersecurity-review',
    title: 'Machine Learning for Cybersecurity: A Comprehensive Literature Review',
    authors: 'Simon Gökstorp, Sotirios Katsikeas and Pontus Johnson',
    year: 2026,
    category: 'AI and Cybersecurity',
    description:
      'A literature review that maps machine-learning research areas and their relationship to cybersecurity applications.',
    status: 'Published',
    owner: 'external-publication',
    doi: '10.1145/3796543',
    publicationUrl: 'https://doi.org/10.1145/3796543',
    sourceName: 'ACM Computing Surveys',
  },
  {
    id: 'nist-cybersecurity-framework-2',
    title: 'The NIST Cybersecurity Framework (CSF) 2.0',
    authors: 'Cherilyn Pascoe, Stephen Quinn and Karen Scarfone',
    year: 2024,
    category: 'Cybersecurity',
    description:
      'NIST guidance presenting high-level cybersecurity outcomes to help organizations understand, assess, prioritize and communicate cybersecurity risk.',
    status: 'Published report',
    owner: 'external-publication',
    doi: '10.6028/NIST.CSWP.29',
    publicationUrl: 'https://doi.org/10.6028/NIST.CSWP.29',
    publisherPdfUrl: 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf',
    sourceName: 'National Institute of Standards and Technology (NIST)',
  },
  {
    id: 'trustworthy-artificial-intelligence',
    title: 'Trustworthy artificial intelligence',
    authors: 'Scott Thiebes, Sebastian Lins and Ali Sunyaev',
    year: 2021,
    category: 'Artificial Intelligence',
    description:
      'Introduces five foundational principles for trustworthy AI and develops a research framework around them.',
    status: 'Published',
    owner: 'external-publication',
    doi: '10.1007/s12525-020-00441-4',
    publicationUrl: 'https://doi.org/10.1007/s12525-020-00441-4',
    publisherPdfUrl: 'https://link.springer.com/content/pdf/10.1007/s12525-020-00441-4.pdf',
    sourceName: 'Electronic Markets (Springer)',
  },
  {
    id: 'human-centered-explainable-ai',
    title:
      'Human-centered explainable artificial intelligence: An Annual Review of Information Science and Technology (ARIST) paper',
    authors: 'Michael Ridley',
    year: 2024,
    category: 'Explainable AI',
    description:
      'A review of human-centred explainable AI, including user context, explanation preferences and actionable explanations.',
    status: 'Published',
    owner: 'external-publication',
    doi: '10.1002/asi.24889',
    publicationUrl: 'https://doi.org/10.1002/asi.24889',
    publisherPdfUrl: 'https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/asi.24889',
    sourceName: 'Journal of the Association for Information Science and Technology',
  },
  {
    id: 'nist-ai-risk-management-framework',
    title: 'Artificial Intelligence Risk Management Framework (AI RMF 1.0)',
    authors: 'Elham Tabassi',
    year: 2023,
    category: 'Responsible AI',
    description:
      'NIST’s voluntary framework for incorporating trustworthiness considerations into AI design, development, use and evaluation.',
    status: 'Published framework',
    owner: 'external-publication',
    doi: '10.6028/NIST.AI.100-1',
    publicationUrl: 'https://www.nist.gov/itl/ai-risk-management-framework',
    publisherPdfUrl: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf',
    sourceName: 'National Institute of Standards and Technology (NIST)',
  },
  {
    id: 'establishing-evaluating-trustworthy-ai',
    title: 'Establishing and evaluating trustworthy AI: overview and research challenges',
    authors:
      'Dominik Kowald, Sebastian Scher, Viktoria Pammer-Schindler, Peter Müllner, Kerstin Waxnegger, Lea Demelius, Angela Fessl, Maximilian Toller, Inti Gabriel Mendoza Estrada, Ilija Šimić, Vedran Sabol, Andreas Trügler, Eduardo Enrique Veas, Roman Kern, Tomislav Nad and Simone Kopeinik',
    year: 2024,
    category: 'Responsible AI',
    description:
      'An overview of trustworthy-AI requirements and the research challenges involved in establishing and evaluating them.',
    status: 'Published',
    owner: 'external-publication',
    doi: '10.3389/fdata.2024.1467222',
    publicationUrl: 'https://doi.org/10.3389/fdata.2024.1467222',
    publisherPdfUrl:
      'https://public-pages-files-2025.frontiersin.org/journals/big-data/articles/10.3389/fdata.2024.1467222/pdf',
    sourceName: 'Frontiers in Big Data',
  },
]

export const myResearchPapers = researchPapers.filter((paper) => paper.owner === 'my-research')
export const externalResearchPapers = researchPapers.filter((paper) => paper.owner === 'external-publication')
