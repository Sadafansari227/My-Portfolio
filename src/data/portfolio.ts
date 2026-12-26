import type { LucideIcon } from 'lucide-react'
import { BrainCircuit, Compass, Fingerprint, FlaskConical, SearchCode, ShieldCheck } from 'lucide-react'

export type ResearchInterest = {
  number: string
  slug: string
  title: string
  question: string
  background: string
  motivation: string
  objectives: string
  methodology: string
  technology: string
  expectedOutcomes: string
  evaluation: string
  limitations: string
  ethics: string
  futureScope: string
  status: string
  icon: LucideIcon
}

export type CaseStudyField = {
  label: string
  value: string
}

export type Project = {
  number: string
  slug: string
  title: string
  status: 'Details to verify' | 'Proposed research' | 'Implemented · evaluation unverified'
  description: string
  tags: string[]
  note: string
  fields: CaseStudyField[]
  repositoryUrl?: string
  liveUrl?: string
  documentationPdfPath?: string
}

export const researchInterests: ResearchInterest[] = [
  {
    number: '01',
    slug: 'human-centered-ai',
    title: 'Human-Centered AI for Personalized Student Career Guidance',
    question: 'How can human-centered AI support transparent, explainable, and personalized career guidance while preserving student autonomy?',
    background: 'Recommendation interfaces can shape how people choose among complex options. Explanations and user controls are potential ways to make these systems more understandable.',
    motivation: 'Recommendation systems can influence important choices. This proposal explores how to make their guidance more relevant and understandable while keeping people in control.',
    objectives: 'Proposed: define a narrow recommendation task, explore understandable explanations, and document how user preferences affect recommendations.',
    methodology: 'Proposed: define a bounded recommendation task, build a small prototype, and conduct a supervised usability study with transparent explanations and user-controlled preferences.',
    technology: 'Potential stack: a web prototype, a documented recommendation baseline, and interpretable explanation techniques. Final tools depend on the supervised project scope.',
    expectedOutcomes: 'Potential outcome: a documented prototype and observations about explanation clarity and perceived usefulness. No outcome is guaranteed or claimed.',
    evaluation: 'Proposed measures: perceived usefulness, clarity of explanations, trust calibration, and task completion in an ethically reviewed study.',
    limitations: 'A small prototype and study may not generalize to other recommendation domains, populations, or real-world decisions.',
    ethics: 'Any user study would require appropriate supervision, informed consent, data minimization, and review of risks from biased or misleading recommendations.',
    futureScope: 'If feasible, future work could compare explanation styles, evaluate additional user groups, or explore preference controls over a broader set of tasks.',
    status: 'Proposed research · no experiment completed',
    icon: BrainCircuit,
  },
  {
    number: '02',
    slug: 'web-application-security',
    title: 'A Practical Framework for Web Application Security',
    question: 'How can secure development practices and structured security verification be combined to identify and reduce common security risks in web applications?',
    background: 'Web applications process sensitive information and depend on interconnected components. Weak input handling, insecure authentication, broken access control, and security misconfiguration can expose applications to attack.',
    motivation: 'This proposed research explores how secure development practices and structured verification can be combined into a practical security framework.',
    objectives: 'Proposed: connect secure implementation practices with structured security verification for small web applications.',
    methodology: 'Proposed: analyse literature and standards, organise relevant risks, develop a framework, and consider future evaluation in an authorised test environment.',
    technology: 'No technology stack has been selected for the proposed study.',
    expectedOutcomes: 'The proposed outcome is a practical framework for future evaluation. No security findings or effectiveness results are claimed.',
    evaluation: 'Future evaluation may use an authorised test application and documented security test cases. Testing has not been conducted.',
    limitations: 'A deliberately small local example cannot represent the complexity of production systems or establish that a technique prevents every vulnerability.',
    ethics: 'All work would remain within an owned local environment, use synthetic data, and follow supervisor-approved defensive boundaries.',
    futureScope: 'Future work could extend the teaching example to additional defensive controls or evaluate whether the documentation helps learners understand them.',
    status: 'Proposed research · no experiment completed',
    icon: ShieldCheck,
  },
  {
    number: '03',
    slug: 'ai-assisted-research-discovery',
    title: 'AI-Assisted Academic Research Discovery',
    question: 'How can AI-assisted information retrieval and summarization help undergraduate researchers discover, evaluate and organize relevant academic literature while maintaining source reliability and human oversight?',
    background: 'Undergraduate researchers often need to explore publication collections to identify relevant studies, understand themes and organize references. AI assistance may support this work, but generated content needs source verification.',
    motivation: 'This proposal considers how retrieval and summarization might support academic literature exploration while preserving researcher control and source traceability.',
    objectives: 'Proposed: design a human-supervised workflow for literature retrieval, relevance analysis, source-grounded synthesis and reference verification.',
    methodology: 'Proposed: review related research and technologies, identify workflow requirements, develop a conceptual design and define a future evaluation.',
    technology: 'No technology stack or working prototype has been selected or implemented for this proposed study.',
    expectedOutcomes: 'A conceptual workflow and future evaluation plan are proposed; no findings or working system are claimed.',
    evaluation: 'Future evaluation could assess source relevance, citation accuracy, summary faithfulness and usability using curated academic queries and publications.',
    limitations: 'Generated summaries may omit context or contain inaccuracies. A future evaluation on curated material may not generalize to all academic domains.',
    ethics: 'Future work should use permitted sources, protect data privacy, disclose AI assistance and ensure researchers verify outputs against original publications.',
    futureScope: 'Future work may develop and evaluate the proposed workflow with appropriate source access, methodology and oversight.',
    status: 'Proposed Research · Literature Review in Progress · No experiment completed',
    icon: SearchCode,
  },
]

export const projects: Project[] = [
  {
    number: '01',
    slug: 'ai-career-advisor',
    title: 'AI Career Advisor',
    status: 'Implemented · evaluation unverified',
    description: 'A student-focused career guidance web application. Students enter their skills, interests, and academic background; a Gemini-powered backend generates a career recommendation dashboard. The repository contains the application source, but does not document student testing or scientific validation.',
    tags: ['HTML', 'Tailwind CSS', 'JavaScript', 'Node.js', 'Express', 'Gemini API', 'SQLite'],
    note: 'Source implementation available · evaluation and production deployment unverified',
    repositoryUrl: 'https://github.com/Sadafansari227/Sadafansari227',
    fields: [
      {
        label: 'Project Overview',
        value: 'AI Career Advisor is a multi-page student career guidance application. The profile form collects a student’s name, email, skills, interests, and academic background, then requests a personalized career dashboard. Recommendations are guidance generated from the submitted profile, not a validated assessment or employment guarantee.',
      },
      {
        label: 'Problem Statement',
        value: 'The application is intended to help students connect their current skills, interests, and academic background with possible career directions and practical learning steps. The repository contains no user-needs study establishing the size or prevalence of this problem.',
      },
      {
        label: 'Project Objectives',
        value: 'Accept a student profile; generate a primary career direction and alternatives; show skill matches and gaps; and present a staged learning roadmap with suggested projects, role examples, and next steps.',
      },
      {
        label: 'Key Features',
        value: 'Profile form with required name, email, skills, interests, and academic-background fields.\nAI-generated primary career recommendation, match score, summary, and fit rationale.\nTwo alternative careers, skill-match indicators, and identified skill gaps.\nFour-stage roadmap, three suggested projects, role examples, and a four-item learning plan.\nSeparate mock-interview page with five fixed general questions, browser speech synthesis, speech recognition where supported, and webcam preview; it does not call Gemini, score answers, or provide AI-generated interview feedback.\nStudent-record dashboard backed by an API endpoint and SQLite database.',
      },
      {
        label: 'Technology Stack',
        value: 'Frontend: HTML, CSS, vanilla JavaScript, and Tailwind CSS loaded from its CDN; Inter is loaded from Google Fonts.\nBackend: Node.js and Express 5, with CORS and dotenv.\nAI integration: Google Gen AI JavaScript SDK (@google/genai), calling Gemini 2.5 Flash from the backend using GEMINI_API_KEY.\nDatabase: SQLite through better-sqlite3.',
      },
      {
        label: 'System Architecture',
        value: 'The static index.html form stores the profile in browser localStorage and navigates to career.html. The dashboard sends the saved profile to POST /api/career-advice on the Express server, currently hard-coded to http://localhost:3000. The server requests structured JSON from Gemini 2.5 Flash, returns it to the dashboard, and stores the submitted profile, recommended career, and match score in SQLite. server/admin.html reads GET /api/students to display saved records. interview.html is a separate browser-side workflow and does not call the Gemini backend.',
      },
      {
        label: 'User Workflow',
        value: '1. Enter name, email, skills, interests, and academic background on index.html.\n2. The browser stores these form values in localStorage and opens career.html.\n3. The dashboard submits the profile to the local Express API and displays the returned recommendation, alternatives, skill analysis, and roadmap.\n4. The user can regenerate the recommendation or open interview.html for a separate, general mock interview.',
      },
      {
        label: 'Development Process',
        value: 'The repository shows a static multi-page frontend with inline page scripts, a separate Express API under server/, a SQLite table initialized by the backend, and a GitHub Actions workflow that uploads repository files to GitHub Pages. This describes the source organization; no development log or documented design-decision history is included.',
      },
      {
        label: 'My Contribution',
        value: 'GitHub history lists commits authored by Sadaf Ansari, including “Complete AI Career Advisor project” and “Prepare backend for deployment.” The repository does not document a feature-by-feature contribution breakdown or any other collaborators’ responsibilities.',
      },
      {
        label: 'Challenges and Solutions',
        value: 'Specific implementation challenges and their solutions are not documented in the repository, so none are claimed here. The code does show the profile-to-dashboard handoff through localStorage and an Express API, with server-side Gemini access and SQLite persistence.',
      },
      {
        label: 'Testing and Verification',
        value: 'No automated test suite or test evidence is included. The server package test script is a placeholder that exits with “no test specified.” The source includes required-field checks and handling for invalid model JSON, but those code paths are not evidence of test coverage. No student usability study, recommendation-accuracy evaluation, or scientific validation is documented.',
      },
      {
        label: 'Future Improvements',
        value: 'Configure and verify a separately hosted backend and replace the dashboard’s localhost API URL with environment-specific configuration; the current static GitHub Pages workflow does not deploy the Express service. Add automated tests for API validation and dashboard rendering. Document privacy, consent, retention, and access controls before using real student records. Evaluate recommendation usefulness and transparency separately under an appropriate study design.',
      },
    ],
  },
  {
    number: '02',
    slug: 'procrastination-detector',
    title: 'The Overengineered Procrastination Detector',
    status: 'Implemented · evaluation unverified',
    description: 'An interactive, cybersecurity-inspired productivity dashboard designed to help users monitor focus sessions, record distractions, and understand their productivity patterns through a terminal-inspired interface.',
    tags: ['React', 'TypeScript', 'Vite', 'CSS', 'Tailwind CSS', 'Lucide React'],
    note: 'A cybersecurity-inspired productivity dashboard for understanding focus and distractions.',
    repositoryUrl: 'https://github.com/Sadafansari227/overengineered-procrastination-detector',
    liveUrl: 'https://sadafansari227.github.io/overengineered-procrastination-detector/',
    fields: [
      {
        label: 'Problem and motivation',
        value: 'The project explores how an interactive dashboard can make self-reported focus sessions and distractions easier to review. Its terminal-inspired interface uses cybersecurity-themed language as a visual framing device, not as real threat monitoring.',
      },
      {
        label: 'Key implemented features',
        value: 'Interactive productivity dashboard.\nFocus-session start and pause controls.\nFocus score and session-time indicators.\nDistraction logging and incident registry.\nAnalytics and productivity views.\nIntelligence and excuse-analysis views using predefined logic.\nEmergency productivity mode with a focus timer.\nPrivacy and system settings.\nSession-related reporting interface.',
      },
      {
        label: 'Technology stack',
        value: 'React, TypeScript, Vite, CSS, Tailwind CSS, and Lucide React. Git and GitHub are used for version control, with GitHub Pages for deployment.',
      },
      {
        label: 'Design approach',
        value: 'A terminal-inspired dashboard organizes productivity tools into dedicated views, with a cybersecurity aesthetic used to make session activity and self-reported distractions visually legible. Threat labels and intelligence outputs are illustrative interface elements rather than security or scientifically validated assessments.',
      },
      {
        label: 'Implementation highlights',
        value: 'The frontend maintains interactive session state, calculates simple focus metrics from session counters and manually recorded distractions, and provides local incident management, analytics views, and report actions. Browser localStorage is used for selected application state and preferences; there is no established backend integration.',
      },
      {
        label: 'Limitations',
        value: 'This is a frontend productivity application. Cybersecurity terminology and threat-level indicators are illustrative UI elements, not real security monitoring or threat detection. Persistent report storage and backend integration are not established in the inspected implementation. No user study, usability evaluation, or scientific validation has been established.',
      },
      {
        label: 'Future improvements',
        value: 'Advanced analytics.\nCustomizable focus durations.\nReminders.\nImproved accessibility.',
      },
    ],
  },
  {
    number: '03',
    slug: 'cybershield',
    title: 'CyberShield Local',
    status: 'Implemented · evaluation unverified',
    description: 'An Android cybersecurity prototype for manually examining suspicious SMS messages and potentially malicious URLs through offline, rule-based heuristic checks.',
    tags: ['Android Development', 'Defensive Cybersecurity', 'Kotlin', 'Jetpack Compose'],
    note: 'Android cybersecurity prototype · no detection accuracy or scientific evaluation established',
    repositoryUrl: 'https://github.com/Sadafansari227/CyberShieldLocal',
    fields: [
      {
        label: 'Problem and motivation',
        value: 'The prototype provides a local interface for examining suspicious SMS text and URLs without relying on an external threat-intelligence service. It offers heuristic indicators as guidance, not a definitive security assessment.',
      },
      {
        label: 'Implemented features',
        value: 'Manual SMS analysis using keyword, shortened-link, HTTP, phone-number and monetary-amount indicators.\nManual URL analysis using HTTPS, IP-address, selected TLD, URL-shortener, keyword, @-symbol, port, subdomain, character and length checks.\nRisk-level results with matched indicators and explanatory text.\nLocal scan history with filtering by risk level; history is limited to 50 items.\nA scam-report form that records a local history entry, but does not preserve all submitted fields or send reports externally.\nAndroid screens for the dashboard, scanners, history, reporting and settings.',
      },
      {
        label: 'Technical approach',
        value: 'SmsAnalyzer and UrlAnalyzer use local keyword lists, regular expressions and weighted heuristic scores to assign Safe, Suspicious or High Risk categories. The app does not use machine learning, AI, external APIs, or real-time SMS monitoring. URL checks analyze the submitted text; they do not visit the URL or query reputation services.',
      },
      {
        label: 'Technology stack',
        value: 'Kotlin, Android Studio, Jetpack Compose, Android SDK, Gradle, Navigation Compose, Material 3, Coroutines, Gson and SharedPreferences.',
      },
      {
        label: 'Android interface and design',
        value: 'A dark, cybersecurity-focused Jetpack Compose interface organizes the home dashboard, manual scanning, reporting, local history and settings into separate screens. The animated shield is a Compose Canvas illustration, not a 3D model or evidence of active device protection.',
      },
      {
        label: 'Data and privacy',
        value: 'Scan history and counters are serialized with Gson and stored in app-local SharedPreferences; history is capped at 50 entries. The inspected manifest shows no Internet or SMS-reading permission. Report descriptions may be stored locally as history, while other report fields are discarded. Android backup is enabled in the manifest.',
      },
      {
        label: 'Limitations and future improvements',
        value: 'No machine-learning or AI detection, real-time SMS monitoring, browser integration, external community reporting, verified detection accuracy, user study or scientific evaluation is established. Scam reports are local history entries and submitted fields are discarded. Some settings are in-memory only, and the Clear All Data action is unimplemented. Possible future work includes completing data management, making settings persistent, retaining reports with clear consent, and evaluating the heuristics on a defined dataset before making performance claims.',
      },
    ],
  },
  {
    number: '04',
    slug: 'research-explorer',
    title: 'Research Explorer',
    status: 'Proposed research',
    description: 'A proposed AI-assisted academic research workspace for undergraduate students to discover relevant scholarly literature, organize sources, explore research questions, and examine literature with source-aware AI assistance.',
    tags: ['Proposed research', 'Academic literature', 'AI-assisted discovery'],
    note: 'Proposed Research · Not Implemented',
    fields: [
      {
        label: 'Research problem',
        value: 'Undergraduate students may find it challenging to discover relevant academic literature, evaluate source relevance and quality, organize references, and develop focused research questions across a growing body of scholarly work.',
      },
      {
        label: 'Proposed capabilities',
        value: 'Academic literature discovery.\nSource-aware retrieval.\nLiterature organization.\nAI-assisted summarization.\nResearch question exploration.\nHuman verification of AI-generated information.',
      },
      {
        label: 'Research and evaluation plan',
        value: 'A future study could investigate source traceability, literature organization, summary reliability, and researcher experience. No prototype, participant study, or evaluation has been completed.',
      },
    ],
  },
  {
    number: '05',
    slug: 'cyborg-themed-landing-page',
    title: 'Cyborg-Themed Landing Page',
    status: 'Implemented · evaluation unverified',
    description: 'A futuristic, responsive landing page submitted for the Techfest IIT Bombay Campus Ambassador Web Development Task.',
    tags: ['React 18', 'Vite', 'Framer Motion', 'Lucide React', 'Custom CSS'],
    note: 'Techfest IIT Bombay Campus Ambassador task submission · independent evaluation unverified',
    repositoryUrl: 'https://github.com/Sadafansari227/cyborg-themed-landing-page',
    liveUrl: 'https://sadafansari227.github.io/cyborg-themed-landing-page/',
    fields: [
      {
        label: 'Context and objective',
        value: 'Created as a submission for the Techfest IIT Bombay Campus Ambassador Web Development Task. The objective was to present a futuristic cyborg concept through an interactive, responsive landing page. This is a task submission, not an IIT Bombay employment role or institutional endorsement.',
      },
      {
        label: 'Documented features',
        value: 'Responsive navigation with mobile menu.\nAnimated cyborg hero section and HUD elements.\nInteractive cybernetic system cards.\nHuman-versus-machine comparison.\nSystem modules.\nInteractive cyber scanner interface with simulated scanning animation.\nEvolution timeline.\nAnimated visual effects and responsive layouts.\nReduced-motion support and keyboard-friendly navigation.',
      },
      {
        label: 'Development approach',
        value: 'The documented experience combines a visual hero, themed information modules, a simulated scanner interface, and an evolution timeline in a responsive single-page presentation. Motion and interaction are part of the interface design, with reduced-motion and keyboard navigation support documented.',
      },
      {
        label: 'Limitations and evidence',
        value: 'The listed features and technologies are based on the provided project documentation. Independent usability testing, performance measurements, judging results, or other evaluation outcomes have not been verified.',
      },
    ],
  },
  {
    number: '06',
    slug: 'techfest-30-build-in-3d',
    title: 'TECHFEST // 30 — 3D Interactive Web Command Center',
    status: 'Implemented · evaluation unverified',
    description: 'A 3D interactive web experience submitted for the Techfest IIT Bombay Campus Ambassador Build in 3D task.',
    tags: ['React', 'Vite', 'Three.js', 'React Three Fiber', '@react-three/drei', 'Framer Motion', 'Lucide React', 'Canvas Confetti', 'Custom CSS'],
    note: 'Techfest IIT Bombay Campus Ambassador task submission · independent evaluation unverified',
    repositoryUrl: 'https://github.com/Sadafansari227/techfest-30-build-in-3d',
    liveUrl: 'https://sadafansari227.github.io/techfest-30-build-in-3d/',
    fields: [
      {
        label: 'Context and objective',
        value: 'Created as a submission for the Techfest IIT Bombay Campus Ambassador Build in 3D task. The objective was to build an interactive web command center centered on a procedural 3D visual experience. This is a task submission, not an IIT Bombay employment role or institutional endorsement.',
      },
      {
        label: 'Documented features',
        value: 'Procedural interactive 3D hero scene.\nRotating geometric structures and orbiting elements.\nInteractive 3D technology badges.\nScroll-linked five-stage 3D transformation.\nInteractive domain cards.\nProcedural particle environment.\nInnovation journey timeline.\nFuturistic HUD interface and mobile navigation.',
      },
      {
        label: 'Development approach',
        value: 'The documented experience combines a procedural 3D hero scene with scroll-linked transformations, interactive technology badges, domain cards, and an innovation timeline. Three.js and React Three Fiber provide the 3D foundation, while Framer Motion supports interface animation.',
      },
      {
        label: 'Limitations and evidence',
        value: 'The listed features and technologies are based on the provided project documentation. Independent usability testing, performance measurements, judging results, or other evaluation outcomes have not been verified.',
      },
    ],
  },
  {
    number: '07',
    slug: 'q-shield',
    title: 'Q-SHIELD — Quantum Security Intelligence & Post-Quantum Cryptography Readiness Platform',
    status: 'Implemented · evaluation unverified',
    description: 'A prototype for recording cryptographic assets, reviewing readiness information, and planning potential post-quantum migration.',
    tags: ['React', 'TypeScript', 'Post-Quantum Cryptography Readiness'],
    note: 'Prototype described in the supplied resume · independent technical evaluation not verified',
    fields: [
      {
        label: 'Problem statement',
        value: 'The prototype is intended to help users record cryptographic assets and organize information relevant to post-quantum migration planning. It is not an automated infrastructure scanner.',
      },
      {
        label: 'Goals & contribution',
        value: 'Built a prototype with a React and TypeScript interface, context-aware assessment, migration-planning workflow, and PDF/JSON reporting.',
      },
      {
        label: 'Documented features',
        value: 'Cryptographic asset inventory.\nContext-aware readiness assessment based on user-entered information.\nPost-quantum migration-planning workflow.\nPDF and JSON report generation.',
      },
      {
        label: 'Technology stack',
        value: 'React and TypeScript are documented for the interface. Further implementation details are not included in the supplied project summary.',
      },
      {
        label: 'Architecture & decisions',
        value: 'The described assessment uses information entered by the user. It does not automatically inspect infrastructure, discover deployed cryptography, or verify system configurations.',
      },
      {
        label: 'Testing & evaluation',
        value: 'Independent testing, security review, accuracy evaluation, and user testing have not been verified.',
      },
      {
        label: 'Limitations & next steps',
        value: 'This prototype provides planning guidance from user-entered information; it is not an automated scanner, compliance assessment, or cryptographic security validation. A repository URL and live demo were not supplied.',
      },
    ],
  },
  {
    number: '08',
    slug: 'cyberquest',
    title: 'CYBERQUEST — Interactive Cybersecurity Learning Game',
    status: 'Details to verify',
    description: 'An interactive cybersecurity learning game. Further implementation details, technologies, and testing evidence have not been supplied.',
    tags: [],
    note: 'Project title and concept supplied; implementation details and independent evaluation remain unverified.',
    fields: [
      {
        label: 'Problem statement',
        value: 'The project is described as an interactive cybersecurity learning game. A detailed problem statement has not been supplied.',
      },
      {
        label: 'Goals & contribution',
        value: 'The project concept is to explore cybersecurity learning through an interactive game. Specific objectives and individual contributions need confirmation.',
      },
      {
        label: 'Documented features',
        value: 'No specific implemented features have been verified.',
      },
      {
        label: 'Technology stack',
        value: 'Technology details have not been supplied.',
      },
      {
        label: 'Testing & evaluation',
        value: 'Testing, user evaluation, and learning outcomes have not been verified.',
      },
      {
        label: 'Limitations & next steps',
        value: 'Add verified implementation details, repository or demo links, and evaluation evidence when available.',
      },
    ],
  },
]

export const profileInterests = [
  'Artificial intelligence',
  'Cybersecurity',
  'Web and Full-Stack Development',
  'Human-Centered AI',
  'Academic Research and Literature Discovery',
  'Secure and Usable Software Systems',
  'Security operations and threat analysis',
  'Application security and cryptographic security',
]

export const currentLearningGoals = [
  'Strengthen programming and computer science fundamentals.',
  'Develop practical cybersecurity skills.',
  'Explore responsible AI and human-centered systems.',
  'Improve research methodology and academic writing.',
  'Prepare for postgraduate study.',
]

export const profilePageIntroduction =
  'I am an undergraduate Information Technology student at the University of Mumbai, interested in artificial intelligence, cybersecurity and practical software development. Through independent learning, technical projects and hands-on workshops, I explore how technology can address real-world problems. I am particularly interested in developing a stronger foundation for postgraduate study and research.'

export const profileEducation = {
  degree: 'Bachelor of Science in Information Technology (B.Sc. IT)',
  institution: "G. M. Momin Women's College, Bhiwandi",
  university: 'University of Mumbai',
  expectedGraduation: '2027',
}

export const profilePageSkills = [
  { category: 'Cybersecurity', skills: ['Security fundamentals', 'Authentication and password security', 'Phishing awareness and detection concepts', 'Web application security concepts', 'Cryptographic asset inventory', 'Post-quantum readiness planning'] },
  { category: 'Artificial Intelligence', skills: ['AI development tools', 'Generative AI applications', 'AI-assisted career guidance concepts'] },
  { category: 'Programming', skills: ['Python', 'SQL', 'JavaScript', 'Java', 'PHP'] },
  { category: 'Web Development', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express'] },
  { category: 'Databases', skills: ['MySQL', 'MongoDB'] },
  { category: 'Development Tools', skills: ['Linux / Kali Linux fundamentals', 'Git', 'GitHub', 'VS Code', 'XAMPP', 'Figma', 'Android Studio'] },
  { category: 'Research and Technical Writing', skills: ['Technical writing', 'Literature review', 'Source-based analysis', 'Documentation', 'Presentation'] },
]

export const profileExperiences = [
  'Freelance / project-based web development — built responsive websites, interfaces, and web forms for small-business and personal projects.',
  'Gen AI Exchange Hackathon — Google Cloud and Hack2Skill, January 2026; contributed to a Personalized Career and Skills Advisor project.',
  'Techfest, IIT Bombay — Campus Ambassador task submissions in web development and interactive 3D; these submissions do not imply employment or institutional endorsement.',
  'Two-day AI, ML & Data Science programme at IISc Bengaluru, organized by Edufabrica and Pravega, 2025.',
  'Cybersecurity workshop — MrWebSecure, 2025.',
  'Generative AI Industry Connect session — GUVI and HCL, October 2025.',
  'Web Development Workshop — Techfest, IIT Bombay, December 2025.',
  'Technical hackathon participation and independent project development.',
]

export const technicalWriting = [
  {
    title: 'Beyond Strong Passwords: Building Safer Login Systems with Modern Authentication',
    source: 'DEV Community',
    description: 'An article exploring authentication approaches and safer login-system practices.',
    status: 'Published online · source URL not supplied',
  },
  {
    title: 'Apple iCloud Security Incident (2014) — Research Article',
    source: 'Independent technical writing',
    description: 'A research-based technical write-up examining a notable cloud-account security incident.',
    status: 'Published online · source URL not supplied',
  },
]

export const proposedResearchInterests = [
  {
    title: 'Quantum Computing and Cryptographic Security',
    description: 'Proposed exploration of how developments in quantum computing affect cryptographic security and readiness planning.',
  },
  {
    title: 'Artificial Intelligence for Autonomous Space Exploration',
    description: 'Proposed exploration of AI methods that could support autonomous decision-making in space exploration contexts.',
  },
  {
    title: 'Human-AI Collaboration in High-Stakes Decision Systems',
    description: 'Proposed exploration of how human oversight and AI-supported information can be combined in consequential decisions.',
  },
  {
    title: 'AI-Driven Cybersecurity for Critical Infrastructure',
    description: 'Proposed exploration of AI-supported defensive security for critical infrastructure, with attention to oversight and limitations.',
  },
  {
    title: 'Brain-Computer Interfaces',
    description: 'An emerging research interest in brain-computer interface technologies and their responsible application.',
  },
  {
    title: 'Secure Communication Systems for Future Space Missions',
    description: 'Proposed exploration of communication security considerations for future space missions.',
  },
  {
    title: 'AI-Assisted Scientific Discovery',
    description: 'Proposed exploration of AI assistance for scientific inquiry while keeping sources traceable and researchers in control.',
  },
  {
    title: 'Post-Quantum Security for the Future Internet',
    description: 'Proposed exploration of post-quantum security planning for internet-connected systems and services.',
  },
]

export const achievements = [
  {
    title: 'Gen AI Exchange Hackathon',
    organization: 'Google Cloud and Hack2Skill',
    date: 'January 2026',
    description: 'Contributed to a Personalized Career and Skills Advisor project.',
  },
  {
    title: 'AI, ML & Data Science Programme',
    organization: 'IISc Bengaluru · Edufabrica and Pravega',
    date: '2025',
    description: 'Participated in a two-day offline programme.',
  },
  {
    title: 'Web Development Workshop and Campus Ambassador task submissions',
    organization: 'Techfest, IIT Bombay',
    date: 'December 2025',
    description: 'Participated in the workshop and submitted web development and interactive 3D task projects; this does not imply employment or institutional endorsement.',
  },
  {
    title: 'Generative AI Industry Connect Session',
    organization: 'GUVI and HCL',
    date: 'October 2025',
    description: 'Participated in an industry-connect session.',
  },
  {
    title: 'Cybersecurity Workshop',
    organization: 'MrWebSecure',
    date: '2025',
    description: 'Participated in cybersecurity workshop training.',
  },
  {
    title: 'Freelance / Project-Based Web Development',
    organization: 'Small-business and personal projects',
    date: 'Date not specified',
    description: 'Built and designed functional websites and interfaces, including responsive layouts and web forms.',
  },
]

export const profileLearningJourney =
  'My learning develops through independent technical study, building practical applications, exploring AI and cybersecurity, and participating in workshops and hackathons. I document projects and learning outcomes to strengthen my technical communication and prepare for future academic work.'

export const profileAcademicDirection =
  'I aspire to pursue postgraduate study in computer science or information technology, deepen my exploration of cybersecurity and AI, and build experience in research-oriented learning, international academic opportunities, and collaborative technology projects.'

export const collaborationInterests = [
  { label: 'Web development', icon: Compass },
  { label: 'AI-powered applications', icon: BrainCircuit },
  { label: 'Cybersecurity education', icon: ShieldCheck },
  { label: 'Research tools', icon: FlaskConical },
  { label: 'Data visualization', icon: Fingerprint },
  { label: 'Student-focused technology', icon: SearchCode },
]
