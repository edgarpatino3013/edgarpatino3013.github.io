// Experience / education timeline (most recent first).
// `end: null` renders as "Present".
export const experience = [
  {
    company: 'CoStar Group',
    role: 'Software Engineer I, LoopNet Team',
    start: 'Jul 2025',
    end: null,
    location: 'Irvine, CA',
    bullets: [
      "Led an AI development tooling initiative across 16 team repositories, standardizing agent context and coding, testing, and security guidelines via peer-reviewed pull requests; raised automated test coverage from under 20% to a team-wide minimum of 95%, enforced via coverage jobs added to each repository's CI pipeline and now surfaced on an executive-facing engineering dashboard.",
      'Built 10+ reusable Claude Code skill agents integrated with multiple MCP servers, context-aware workflows, and specialized model routing for implementation, testing, and code review; adopted by 5+ teams and used across the majority of user stories.',
      'Resolved a launch-blocking analytics gap under a hard release deadline by tracing live events end-to-end through a multi-cloud streaming and data-warehouse pipeline, uncovering 6 unsupported event types silently producing errors, and implementing the ingestion fix that unblocked the on-time launch.',
      'Built and maintain 10+ distributed data models and daily pipelines across BigQuery, SQL Server, and Kafka, each processing 80M+ records and consumed by multiple downstream models; contributed to a zero-downtime platform migration powering performance and lead reporting for brokers and enterprise clients worldwide.',
    ],
    tech: ['Claude Code', 'BigQuery', 'SQL Server', 'Kafka', 'Terraform', 'Google Cloud', 'AWS'],
  },
  {
    company: 'PrevWORKS (Capstone)',
    role: 'Full-Stack Software Engineer',
    start: 'Aug 2024',
    end: 'Dec 2024',
    location: 'Los Angeles, CA',
    bullets: [
      'Built an AI chatbot and intelligent agent using Google Gemini and Flask to streamline injury reporting by classifying user queries, retrieving case details, recommending nearby medical services, and converting geolocation data into addresses, automating a large share of manual triage and reducing inquiry response times.',
      'Shipped a dual-portal system with an employee platform for AI-driven injury recommendations and an employer dashboard featuring 5+ real-time visual analytics, reducing manual case tracking and giving employers clearer visibility into injury trends and costs.',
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
      'Deployed a micro-frontend architecture to replace a legacy system, defining integration boundaries and scaling deployment across 5+ company platforms, improving maintainability and user experience.',
      'Designed and validated 25+ SQL and BigQuery unit tests for scheduled queries managed via Terraform, ensuring data accuracy across pipelines supporting 5M+ real estate listings worldwide.',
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
      'GPA: 3.6',
      'Coursework: Applied Statistics, Data Structures & Algorithms, Software Engineering & Development.',
      'Affiliations: ColorStack, MLT, SEO Scholars/Career, SHPE.',
    ],
    tech: [],
  },
];
