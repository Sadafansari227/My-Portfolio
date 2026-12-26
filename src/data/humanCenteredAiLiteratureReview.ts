export type LiteratureReviewBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }

export type LiteratureReviewSection = {
  title: string
  blocks: LiteratureReviewBlock[]
}

export const humanCenteredAiLiteratureReviewIntroduction = [
  'The integration of Artificial Intelligence into higher education has created new opportunities for personalized learning, academic advising, and career exploration. AI-powered systems can process information about students\' academic backgrounds, interests, and skills to provide career-related suggestions.',
  'However, the effectiveness of these systems should not be considered solely in terms of their ability to generate recommendations. Students also need to understand the reasoning behind suggested career pathways, evaluate alternative opportunities, and retain control over their decisions.',
  'Human-Centered Artificial Intelligence (HCAI) provides a foundation for addressing these concerns. It emphasizes the development of AI systems that support human capabilities, respect individual needs, and maintain meaningful human involvement.',
  'This literature review examines research concerning Human-Centered AI, Explainable AI, AI-based career counselling, and Human–AI interaction in education.',
]

export const humanCenteredAiLiteratureReview: LiteratureReviewSection[] = [
  {
    title: '1. Human-Centered Artificial Intelligence',
    blocks: [
      { type: 'paragraph', text: 'Human-Centered AI focuses on designing intelligent systems around human needs, values, and capabilities.' },
      { type: 'paragraph', text: 'Rather than replacing human judgement, this approach emphasizes collaboration between people and AI systems. In educational environments, this means that AI should assist students in exploring information and making decisions rather than determining their academic or professional futures.' },
      { type: 'paragraph', text: 'For career guidance applications, human-centered design can involve personalized recommendations, understandable explanations, accessible interfaces, and opportunities for users to question or modify AI-generated suggestions.' },
      { type: 'paragraph', text: 'This perspective provides the conceptual foundation for the proposed study.' },
    ],
  },
  {
    title: '2. Explainable Artificial Intelligence',
    blocks: [
      { type: 'paragraph', text: 'Explainable Artificial Intelligence (XAI) focuses on making AI-generated outputs understandable to users.' },
      { type: 'paragraph', text: 'Hong and Park (2025), in their systematic literature review, examine user-centered system design guidelines for explainable AI. Their work highlights the need to connect explanation design with the needs and characteristics of system users.' },
      { type: 'paragraph', text: 'Reinhard et al. (2026) review 107 experimental user studies examining the effects of explanations in Human–AI interaction. Their work provides an important foundation for investigating how explanations influence user perceptions and interactions with AI systems.' },
      { type: 'paragraph', text: 'In career guidance, these principles could be applied by explaining why a particular career is suggested, identifying relevant skills, communicating limitations, and presenting alternative pathways.' },
      { type: 'paragraph', text: 'However, providing an explanation does not automatically guarantee that users will understand or trust a recommendation. These outcomes require appropriate evaluation.' },
    ],
  },
  {
    title: '3. AI in University Career Counselling',
    blocks: [
      { type: 'paragraph', text: 'Sarmurzin et al. (2026) conducted a systematic review of AI implementation in university career counselling. Their review examined 43 studies published between 2015 and 2025.' },
      { type: 'paragraph', text: 'The authors identified three broad implementation approaches:' },
      {
        type: 'list',
        items: [
          'Generative AI chatbots providing career-related information and support.',
          'Predictive analytics used to forecast employability-related outcomes.',
          'Recommendation systems matching students with potential career pathways.',
        ],
      },
      { type: 'paragraph', text: 'The review identifies important concerns involving trust, transparency, automation bias, and student agency.' },
      { type: 'paragraph', text: 'In particular, the authors emphasize that AI should support rather than replace human career counsellors. They also identify the need for explainability, algorithmic evaluation, and further longitudinal research.' },
      { type: 'paragraph', text: 'This publication is particularly relevant to the proposed study because it directly examines the application domain of AI-powered university career guidance.' },
    ],
  },
  {
    title: '4. AI-Based Academic Advising',
    blocks: [
      { type: 'paragraph', text: 'Alloug et al. (2026) conducted a systematic literature review of AI-based academic advising, examining 27 peer-reviewed studies published between 2018 and 2025.' },
      { type: 'paragraph', text: 'Their research identifies different approaches to AI-supported academic advising, including machine-learning systems, recommendation systems, hybrid architectures, and generative AI.' },
      { type: 'paragraph', text: 'The authors highlight challenges involving transparency, interpretability, institutional integration, and evaluation.' },
      { type: 'paragraph', text: 'Their work suggests that the effectiveness of AI advising depends not only on technical capabilities but also on how systems fit within educational environments and human decision-making processes.' },
      { type: 'paragraph', text: 'This provides a broader educational context for investigating AI-powered career guidance.' },
    ],
  },
  {
    title: '5. Human–AI Interaction in Education',
    blocks: [
      { type: 'paragraph', text: 'Wu and Ouyang (2026) reviewed 327 empirical studies examining Human–AI interactions in STEM education between 2010 and 2025.' },
      { type: 'paragraph', text: 'Their research identifies three broad interaction paradigms:' },
      {
        type: 'list',
        items: [
          'AI-directed interaction, where AI takes a stronger role in directing activities.',
          'AI-supported interaction, where humans and AI collaborate.',
          'AI-empowered interaction, where students retain greater control and use AI as an assisting tool.',
        ],
      },
      { type: 'paragraph', text: 'This distinction is relevant to career guidance because students should remain active participants in exploring their professional options.' },
      { type: 'paragraph', text: 'An AI system should provide information and suggestions while allowing students to question, compare, and independently evaluate possible career pathways.' },
    ],
  },
  {
    title: '6. Synthesis of Existing Research',
    blocks: [
      { type: 'paragraph', text: 'The reviewed literature provides several interconnected insights.' },
      { type: 'paragraph', text: 'First, AI can support personalized educational and career-related services by processing information and generating recommendations.' },
      { type: 'paragraph', text: 'Second, explainability is an important design consideration because users need to understand AI-generated outputs.' },
      { type: 'paragraph', text: 'Third, student autonomy is a central concern. Systems that encourage unquestioning acceptance of automated suggestions may undermine independent decision-making.' },
      { type: 'paragraph', text: 'Fourth, user-centered evaluation is necessary. Technical functionality alone does not establish whether a system is understandable, useful, accessible, or appropriate for its intended users.' },
      { type: 'paragraph', text: 'Together, these findings support the need for a career guidance approach that considers personalization, explainability, transparency, and human control as connected design requirements.' },
    ],
  },
  {
    title: '7. Potential Research Gap',
    blocks: [
      { type: 'paragraph', text: 'Existing literature has examined AI career counselling, explainable AI, and Human–AI interaction from several perspectives.' },
      { type: 'paragraph', text: 'However, opportunities remain to investigate how these principles can be brought together in a practical career guidance experience designed specifically for undergraduate students.' },
      { type: 'paragraph', text: 'The proposed study will therefore focus on the relationship between:' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Personalized career recommendations.',
          'Understandable explanations.',
          'Student control over recommendations.',
          'The ability to explore alternative career pathways.',
          'User perceptions of usefulness and transparency.',
        ],
      },
      { type: 'paragraph', text: 'The study will investigate these dimensions through a proposed human-centered career guidance prototype.' },
      { type: 'paragraph', text: 'This is a focused research direction derived from the literature reviewed so far. It is not a claim that no previous research has addressed these topics.' },
    ],
  },
  {
    title: '8. Literature Review Conclusion',
    blocks: [
      { type: 'paragraph', text: 'The reviewed publications demonstrate that responsible AI integration in education requires attention to both technological capabilities and human needs.' },
      { type: 'paragraph', text: 'For AI-powered career guidance, this means moving beyond recommendation generation toward systems that support understanding, exploration, and independent decision-making.' },
      { type: 'paragraph', text: 'The literature provides a foundation for developing a human-centered design approach that combines personalization, explainability, and student autonomy.' },
      { type: 'paragraph', text: 'The next stage of the proposed research will translate these findings into design requirements and an evaluation framework for an AI-powered career guidance application.' },
    ],
  },
]

export type LiteratureReference = {
  authors: string
  year: string
  title: string
  doiUrl: string
}

export const humanCenteredAiLiteratureReferences: LiteratureReference[] = [
  {
    authors: 'Sarmurzin et al.',
    year: '2026',
    title: 'Implementation of AI in Career Counselling for University Students',
    doiUrl: 'https://doi.org/10.3389/feduc.2026.1787689',
  },
  {
    authors: 'Hong and Park',
    year: '2025',
    title: 'Developing User-Centered System Design Guidelines for Explainable AI',
    doiUrl: 'https://doi.org/10.1007/s10462-025-11363-y',
  },
  {
    authors: 'Reinhard et al.',
    year: '2026',
    title: 'Effects of Explanations in Human-AI Interaction',
    doiUrl: 'https://doi.org/10.1007/s10796-026-10716-4',
  },
  {
    authors: 'Alloug et al.',
    year: '2026',
    title: 'AI-Based Academic Advising Across the Student Lifecycle',
    doiUrl: 'https://doi.org/10.3390/info17040335',
  },
  {
    authors: 'Wu and Ouyang',
    year: '2026',
    title: 'Human-AI Interactions in STEM Education',
    doiUrl: 'https://doi.org/10.1016/j.edurev.2026.100821',
  },
]

export const humanCenteredAiLiteratureReviewStatus = {
  researchStatus: 'Literature Review in Progress',
  researchClassification: 'Proposed design-oriented study.',
  note: 'This review is an initial synthesis of selected publications, not a completed systematic review.',
} as const
