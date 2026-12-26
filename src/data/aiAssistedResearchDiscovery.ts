export const aiResearchDiscoveryOverview =
  'Improving Literature Exploration and Organization.'

export const aiResearchDiscoveryQuestion =
  'How can AI-assisted information retrieval and summarization help undergraduate researchers discover, evaluate and organize relevant academic literature while maintaining source reliability and human oversight?'

export const aiResearchDiscoveryLiterature = [
  {
    title: '1. AI in Systematic Literature Reviews',
    paragraphs: [
      'Bolaños et al. (2024) reviewed AI applications for systematic literature reviews, examining 21 literature-review tools and 11 LLM-based tools. They discuss support for screening and extraction alongside usability and evaluation challenges.',
    ],
  },
  {
    title: '2. Retrieval-Augmented Generation for Literature Reviews',
    paragraphs: [
      'Han, Susnjak and Mathrani (2024) examined RAG for literature-review tasks including information extraction, summarization and trend identification. Retrieval can ground generated responses in external sources, but does not guarantee that an answer is correct or complete.',
    ],
  },
  {
    title: '3. Scientific Large Language Models',
    paragraphs: [
      'Zhang et al. (2024) surveyed more than 260 scientific large language models and their applications across scientific domains. Such models can support information processing and discovery, while their outputs still require careful assessment.',
    ],
  },
  {
    title: '4. Reliability and Evaluation of AI Systems',
    paragraphs: [
      'Laskar et al. (2024) reviewed challenges in evaluating large language models. Reliability, reproducibility, consistent evaluation and human verification are important when AI outputs inform academic work.',
    ],
  },
  {
    title: '5. Academic Information Retrieval',
    paragraphs: [
      'Keyword search, semantic search, relevance ranking and publication metadata can help researchers locate and organize academic sources. Retrieving potentially relevant publications is distinct from verifying their quality, methods or suitability for a particular review.',
    ],
  },
  {
    title: '6. Research Synthesis',
    points: [
      'AI can assist literature discovery and organization.',
      'Semantic retrieval may surface conceptually relevant material.',
      'RAG can ground generated summaries in retrieved sources.',
      'AI outputs may contain inaccuracies and require verification.',
      'Researchers should retain control over source selection and interpretation.',
    ],
  },
  {
    title: '7. Preliminary Research Opportunity',
    paragraphs: [
      'This proposed study will explore a human-supervised workflow connecting academic literature retrieval, relevance analysis, source-grounded summarization and reference verification. This is a preliminary opportunity, not a claim of a definitive or previously unexplored research gap.',
    ],
  },
]

export const aiResearchDiscoveryFramework = [
  {
    title: 'Research Query',
    description: 'Understand the research question, identify keywords and define the scope.',
  },
  {
    title: 'Literature Retrieval',
    description: 'Discover relevant academic publications through keyword-based and semantic retrieval.',
  },
  {
    title: 'Relevance Analysis',
    description: 'Organize retrieved papers by topic, relevance, publication details and research methodology.',
  },
  {
    title: 'AI-Assisted Synthesis',
    description: 'Generate concise source-grounded summaries and identify themes using retrieved academic material.',
  },
  {
    title: 'Researcher Verification',
    description: 'Check original publications, author details, citations, factual accuracy and limitations before use.',
  },
]

export const aiResearchDiscoveryPrinciples = [
  'Source Traceability',
  'Academic Integrity',
  'Human Oversight',
  'Transparency',
  'Data Privacy',
]

export const aiResearchDiscoveryMethodology = [
  {
    title: 'Literature and Technology Review',
    description: 'Study academic information retrieval, AI-assisted literature reviews, RAG and scientific language models.',
  },
  {
    title: 'Requirement Identification',
    description: 'Identify needs for relevant source discovery, citation traceability, understandable summaries and researcher control.',
  },
  {
    title: 'Workflow Design',
    description: 'Develop a conceptual workflow connecting academic retrieval, relevance analysis, source-grounded synthesis and verification.',
  },
  {
    title: 'Future Evaluation',
    description: 'Propose evaluation with curated academic queries and publications. Potential criteria include source relevance, citation accuracy, summary faithfulness and usability.',
  },
]

export const aiResearchDiscoveryStatus =
  'This work is currently at the proposal and literature synthesis stage. No working prototype, participant study or empirical evaluation has been completed. AI-generated summaries may omit context or contain inaccuracies; all academic claims and citations require verification against original sources.'

export const aiResearchDiscoveryReferences = [
  {
    citation:
      'Bolaños, F., Salatino, A., Osborne, F., & Motta, E. (2024). Artificial intelligence for literature reviews: Opportunities and challenges. Artificial Intelligence Review, 57, Article 259.',
    url: 'https://doi.org/10.1007/s10462-024-10902-3',
  },
  {
    citation:
      'Han, B., Susnjak, T., & Mathrani, A. (2024). Automating systematic literature reviews with retrieval-augmented generation: A comprehensive overview. Applied Sciences, 14(19), 9103.',
    url: 'https://doi.org/10.3390/app14199103',
  },
  {
    citation:
      'Zhang, Y., Chen, X., Jin, B., Wang, S., Ji, S., Wang, W., & Han, J. (2024). A comprehensive survey of scientific large language models and their applications in scientific discovery. Proceedings of EMNLP 2024, 8783–8817.',
    url: 'https://doi.org/10.18653/v1/2024.emnlp-main.498',
  },
  {
    citation:
      'Laskar, M. T. R., Alqahtani, S., Bari, M. S., Rahman, M., Khan, M. A. M., Khan, H., Jahan, I., Bhuiyan, A., Tan, C. W., Parvez, M. R., Hoque, E., Joty, S., & Huang, J. X. (2024). A systematic survey and critical review on evaluating large language models: Challenges, limitations, and recommendations. Proceedings of EMNLP 2024, 13785–13816.',
    url: 'https://doi.org/10.18653/v1/2024.emnlp-main.764',
  },
]
