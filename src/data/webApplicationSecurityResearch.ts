export const webApplicationSecurityOverview =
  'Strengthening web applications through secure development and verification practices.'

export const webApplicationSecurityQuestion =
  'How can secure development practices and structured security verification be combined to identify and reduce common security risks in web applications?'

export const webApplicationSecurityLiterature = [
  {
    title: '1. Web Application Security Risks',
    paragraphs: [
      'The OWASP Top 10:2025 identifies risk categories including broken access control, injection, authentication failures, cryptographic failures, insecure design, and security misconfiguration. These categories provide a practical reference for organizing common application security concerns.',
    ],
  },
  {
    title: '2. Security Testing of Web Applications',
    paragraphs: [
      'Aydos et al. (2022) conducted a systematic mapping study analysing 80 technical studies and organizing research on web application security testing approaches. Understanding the range of testing methods and the vulnerability categories they address is important when planning structured verification.',
    ],
  },
  {
    title: '3. Security Misconfiguration',
    paragraphs: [
      'Martins et al. (2024) conducted a systematic literature review of 42 primary studies on security misconfigurations and defensive mechanisms. Their review highlights secure configuration and continuous monitoring as relevant considerations for reducing configuration-related exposure.',
    ],
  },
  {
    title: '4. Vulnerability Scanners and Their Limitations',
    paragraphs: [
      'A 2022 systematic literature review in IEEE Access examined 90 research papers on web application vulnerability scanners. Scanner effectiveness varies, so automated tools should complement—not replace—broader security verification and human review.',
    ],
  },
  {
    title: '5. Secure Software Development',
    paragraphs: [
      'NIST SP 800-218 recommends integrating security practices throughout the software development lifecycle. This supports treating security as an ongoing development responsibility rather than a final, isolated testing step.',
    ],
  },
  {
    title: '6. Research Synthesis',
    points: [
      'Security should be considered throughout development.',
      'Automated tools are useful but have limitations.',
      'Secure configuration and access control are essential.',
      'Structured verification helps assess security requirements.',
    ],
  },
  {
    title: '7. Preliminary Research Opportunity',
    paragraphs: [
      'This proposed study will explore how secure development practices and structured verification can be brought together in a practical framework for small web applications. This is a preliminary research opportunity, not a claim of a definitive or previously unexplored gap.',
    ],
  },
]

export const webApplicationSecurityFramework = [
  {
    title: 'Secure Design',
    description: 'Identify assets, potential threats, and security requirements before development.',
  },
  {
    title: 'Secure Implementation',
    description: 'Apply input validation, safe data handling, secure coding, and injection protections.',
  },
  {
    title: 'Access and Configuration',
    description: 'Apply authentication, authorization, secure session management, least privilege, and secure configuration.',
  },
  {
    title: 'Security Verification',
    description: 'Use code review, vulnerability scanning, and authorised security testing to identify weaknesses.',
  },
  {
    title: 'Continuous Improvement',
    description: 'Document findings, apply fixes, review dependencies, and repeat verification.',
  },
]

export const webApplicationSecurityPrinciples = [
  'Confidentiality',
  'Integrity',
  'Availability',
  'Least Privilege',
  'Defence in Depth',
]

export const webApplicationSecurityMethodology = [
  {
    title: 'Literature and Standards Analysis',
    description: 'Study selected academic literature, OWASP guidance, and NIST secure development recommendations.',
  },
  {
    title: 'Risk Identification',
    description: 'Organise risks across input handling, access control, authentication, configuration, and dependency management.',
  },
  {
    title: 'Framework Development',
    description: 'Develop a proposed framework connecting secure implementation practices with security verification.',
  },
  {
    title: 'Future Evaluation',
    description: 'Propose evaluation with an authorised test application, documented security test cases, and appropriate vulnerability assessment tools.',
  },
]

export const webApplicationSecurityStatus =
  'This work is currently at the proposal and literature synthesis stage. No security experiments, penetration tests or empirical evaluations have been completed. Future evaluation will require an authorised test environment, a defined testing methodology and appropriate documentation.'

export const webApplicationSecurityReferences = [
  {
    group: 'Academic References',
    items: [
      {
        citation:
          'Aydos, M., Aldan, Ç., Coşkun, E., & Soydan, A. (2022). Security testing of web applications: A systematic mapping of the literature. Journal of King Saud University - Computer and Information Sciences, 34(9), 6775–6792.',
        url: 'https://doi.org/10.1016/j.jksuci.2021.09.018',
      },
      {
        citation:
          'Martins, S. L., da Cruz, F. M., de Araújo, R. P., & da Silva, C. M. R. (2024). Systematic literature review on security misconfigurations in web applications. International Journal of Computers and Applications, 46(10), 840–852.',
        url: 'https://doi.org/10.1080/1206212X.2024.2390977',
      },
      {
        citation:
          'Suliman Alazmi & Daniel Conte De Leon (2022). A Systematic Literature Review on the Characteristics and Effectiveness of Web Application Vulnerability Scanners. IEEE Access, 10, 33200–33219.',
        url: 'https://doi.org/10.1109/ACCESS.2022.3161522',
      },
    ],
  },
  {
    group: 'Technical Standards',
    items: [
      {
        citation: 'OWASP Foundation. OWASP Top 10:2025.',
        url: 'https://top10.owasp.org/2025/',
      },
      {
        citation: 'OWASP Foundation. Application Security Verification Standard (ASVS), version 5.0.0 (2025).',
        url: 'https://asvs.owasp.org/',
      },
      {
        citation:
          'Souppaya, M., Scarfone, K., & Dodson, D. (2022). Secure Software Development Framework (SSDF) Version 1.1. NIST Special Publication 800-218.',
        url: 'https://csrc.nist.gov/pubs/sp/800/218/final',
      },
    ],
  },
]
