// Experience / education timeline (most recent first).
// `end: null` renders as "Present".
export const experience = [
  {
    company: 'CoStar Group',
    role: 'Full-Stack Associate Software Engineer, LoopNet Team',
    start: 'Jul 2025',
    end: null,
    location: 'Irvine, CA',
    bullets: [
      'Led an AI-development-tooling initiative across 16 team repositories, standardizing agent context and coding, testing, and security guidelines via peer-reviewed pull requests; raised automated test coverage from under 20% to a team-wide minimum of 85% (many repos reaching 95–100%), now surfaced on an executive-facing engineering dashboard.',
      'Resolved a launch-blocking analytics gap under a hard release deadline by tracing live events end-to-end through a multi-cloud streaming and data-warehouse pipeline, uncovering 6 unsupported event types silently producing errors, and implementing the ingestion fix that unblocked the on-time launch.',
      'Built and maintained 10+ distributed data models and daily pipelines across BigQuery, SQL Server, and Kafka, each processing 80M+ records; contributed to a zero-downtime platform migration powering performance and lead reporting for brokers, listers, and enterprise clients worldwide.',
    ],
    tech: ['BigQuery', 'SQL Server', 'Kafka', 'Terraform', 'Google Cloud', 'AWS'],
  },
  {
    company: 'PrevWORKS (Capstone)',
    role: 'Full-Stack Software Engineer',
    start: 'Aug 2024',
    end: 'Dec 2024',
    location: 'Los Angeles, CA',
    bullets: [
      'Developed an AI chatbot and intelligent agent using Google Gemini and Flask to streamline injury reporting — classifying user queries, retrieving case details, recommending nearby medical services, and converting geolocation data into addresses — automating a large share of manual triage and reducing inquiry response times.',
      'Engineered a dual-portal system: an employee platform for AI-driven injury recommendations and an employer dashboard with 5+ real-time visual analytics, reducing manual case tracking and giving employers clearer visibility into injury trends and costs.',
    ],
    tech: ['Google Gemini', 'Flask', 'Python', 'React'],
  },
  {
    company: 'CoStar Group',
    role: 'Full-Stack Software Engineer Intern, LoopNet Team',
    start: 'Jun 2024',
    end: 'Aug 2024',
    location: 'Irvine, CA',
    bullets: [
      'Built and deployed backend services, including a token decryption API adopted by 10+ internal teams, simplifying authentication workflows and improving platform security.',
      'Designed and validated 25+ SQL and BigQuery unit tests for scheduled queries managed via Terraform, ensuring data accuracy across pipelines supporting 1.5M+ real estate listings.',
      'Led and deployed a micro-frontend architecture to replace a legacy system, defining integration boundaries and scaling deployment across 5+ company platforms, improving maintainability and user experience.',
    ],
    tech: ['SQL', 'BigQuery', 'Terraform', 'Micro-frontends'],
  },
  {
    company: 'University of Southern California',
    role: 'B.S. in Computer Science and Business Administration',
    start: '2021',
    end: 'May 2025',
    location: 'Los Angeles, CA · Viterbi School of Engineering',
    bullets: [
      'GPA: 3.6.',
      'Coursework: Applied Statistics, Data Structures & Algorithms, Software Engineering & Development.',
      'Affiliations: ColorStack, MLT, SEO Scholars/Career, SHPE.',
    ],
    tech: [],
  },
];
