export const profile = {
  name: 'Soham Panchal',
  headline: 'Software Engineer · Systems, Algorithms & AI',
  tagline: 'I build, experiment, and learn along the way.',
  location: 'Arlington, Texas, USA',
  email: 'work.panchalsoham@gmail.com',
  github: 'https://github.com/SohamxP',
  linkedin: 'https://linkedin.com/in/soham-panchal',
  resume: '/resume.pdf',
};

export const about = [
  "I’m a Computer Science student at UT Arlington with a minor in Mathematics. Java and Python are my strongest languages, and I enjoy building across the stack, especially when a project involves algorithms, backend systems, or applied AI.",
  "I’m drawn to the parts of software that aren’t immediately visible: how data moves, why a system slows down, and what happens when something fails. Building a chess engine, an AI study workspace, and a ride prediction app has given me a chance to explore those questions in different ways. I like taking ideas beyond a working demo by testing them, measuring performance, and making them more reliable.",
  "I’m curious about how intelligent systems work and how the infrastructure behind them can be improved. As a math tutor, I’ve also learned the value of breaking down complex ideas simply — something I try to bring to both engineering and collaboration.",
];

export const experience = [
  {
    company: 'E-Sutra Technologies',
    initials: 'ES',
    logo: 'https://e-sutra.com/api/settings/logo?type=light',
    title: 'Software Developer Intern – Backend & Platform Engineering',
    location: 'Mumbai, India',
    period: 'Jun 2026 – Aug 2026',
    points: [
      'Built 10 REST API endpoints for search, inventory and orders with Node.js, Express.js and PostgreSQL. Asynchronous processing and more efficient data access cut p99 latency by 63% and increased throughput to 3.2× the baseline.',
      'Used PostgreSQL execution plans to tune queries across 10,000+ records. Normalized the schema, applied seven migrations and added seven indexes, reducing catalog query latency by 45% and redundant queries by 50%.',
      'Used row-level locks, atomic transactions and idempotency to handle concurrent inventory updates. Observed zero duplicate transactions across 3,000+ simulated operations.',
      'Implemented bounded retries with exponential backoff, transaction rollbacks and resource-level authorization. Verified recovery across 12 failure scenarios.',
      'Refactored backend services and added 40 automated unit and integration tests, raising module-level test coverage from 70% to 80%. Added structured logging to help trace failures to their cause.',
    ],
    tags: ['REST APIs', 'PostgreSQL', 'Concurrency', 'Reliability', 'Testing'],
  },
];

export const education = {
  school: 'University of Texas at Arlington',
  initials: 'UTA',
  logo: 'https://cdn.prod.web.uta.edu/-/media/project/website/hr/images/belonging-engagement/erg/new-initials-logo.jpg?hash=1F856F32B7DC6579C3BC4B0BBF4BE427&mw=1050&rev=d1570e2789914c5ebd799204e9fc54c5&revision=d1570e27-8991-4c5e-bd79-9204e9fc54c5',
  degree: 'B.S. in Computer Science · Minor in Mathematics',
  period: 'Expected May 2028',
  location: 'Arlington, Texas',
  details: ['GPA: 3.75 / 4.00', 'Leadership Honors Program', 'Fundamentals of AI Certification'],
  honorsTrack: 'Highest Honors Track',
  honors: ['Freshman Distinction Roll · Fall 2024', 'Honor Roll · Spring 2025', 'Dean’s List · Fall 2025'],
  recognition: {
    title: 'Tutor of the Month (2×)',
    issuer: 'UTA Learning Resource Center',
    period: 'Aug/Sep & Oct/Nov 2026',
    description: 'Recognized twice for outstanding contributions and dedication to student success as a Math Tutor.',
    certificateTitle: 'Tutor of the Month — Oct/Nov 2026',
    certificate: '/tutor-of-the-month-uta-2026.jpg',
  },
  coursework: [
    'Data Structures & Algorithms',
    'Operating Systems',
    'Database Systems',
    'Computer Network Organization',
    'Artificial Intelligence',
    'Neural Networks & Deep Learning',
  ],
};

const engineRepo = 'https://github.com/SohamxP/llm-inference-engine';
export const engineSnapshot = engineRepo + '/blob/fafb4a43e14e697345a024ee4cc50daab6b863dd';

export const projects = [
  {
    name: 'LLM Inference Engine',
    summary: 'Scheduling requests and streaming tokens from a local language model.',
    result: '78% lower median generation time with KV caching on M4 MPS · 3× throughput in a fixed batch of four',
    featured: 1,
    subtitle: 'Local model serving and continuous batching',
    period: 'Dec 2026',
    description: 'I built a local server for DistilGPT2 that schedules requests, reuses cached attention keys and values, and streams tokens as they arrive.',
    highlights: [
      { value: '78%', label: 'Lower median generation time with KV caching on M4 MPS (192 input, 32 output tokens)' },
      { value: '3×', label: 'Aggregate throughput with four requests in a fixed batch on MPS, excluding HTTP and scheduling' },
    ],
    points: [
      'A short request can finish while a long one is still generating. Refilling its slot between tokens cut median completion from 371 to 134 ms in an eight-request burst designed to favor early admission.',
      'New prompts need a first pass through the model before they can join the batch. A long prompt or a large cache copy can make an active stream wait for its next token.',
      'A repeated 768-token prefix took 6.94 ms to process on a warm hit versus 42.51 ms with caching disabled. Each snapshot cost 27 MiB. Once the 64 MiB budget fills, the least recently used entries are evicted and those prompts need work again.',
    ],
    tags: ['Python', 'PyTorch', 'Transformers', 'FastAPI', 'Prometheus', 'Vue 3', 'Frappe UI'],
    github: engineRepo,
    technicalLinks: [
      ['Scheduling', 'scheduling-and-limits'], ['Measurements', 'reproduce-measurements'],
      ['Continuous batching', 'continuous-batching'], ['Prefix cache', 'cross-request-prefix-caching'],
      ['HTTP results', 'loopback-http-measurements'], ['Metrics', 'prometheus-metrics'],
    ].map(([label, anchor]) => ({ label, url: engineSnapshot + '/README.md#' + anchor })),
  },
  {
    name: 'PlySense',
    summary: 'A Java chess engine with game review and decision training.',
    result: '24–29% lower median search time across three depth-2 positions',
    featured: 2,
    highlights: [{"value":"24–29%","label":"Lower median search latency in three depth-2 benchmarks"},{"value":"Custom Java engine","label":"Legal-move correctness checked against perft reference counts"}],
    technicalLinks: [{"label":"Architecture","url":"https://github.com/SohamxP/chess-engine/blob/main/docs/architecture/README.md"},{"label":"Benchmarks & trade-offs","url":"https://github.com/SohamxP/chess-engine/blob/main/docs/release/v1.0.md"}],
    subtitle: 'Chess engine & personal improvement platform',
    period: 'Oct 2026 – Nov 2026',
    description: 'Play against a custom Java chess engine, review decisions with local Stockfish, and turn mistakes into spaced-recall practice.',
    points: [
      'Implemented a custom Java chess engine using iterative deepening, negamax, alpha-beta pruning, quiescence search, and history-aware transposition tables; verified legal-move generation against canonical perft benchmarks.',
      'Reduced median search latency by 24–29% by eliminating redundant legal-move generation across three depth-2 benchmarks (seven runs each), preserving identical moves, evaluation scores, and search statistics.',
      'Architected browser-local game analysis using Stockfish WebAssembly, Web Workers, and versioned IndexedDB caching, supporting resumable analysis, explainable mistake detection, and adaptive training without server-side analysis.',
    ],
    tags: ['Java', 'Spring Boot', 'React', 'TypeScript', 'Stockfish', 'Docker'],
    github: 'https://github.com/SohamxP/chess-engine',
    demo: 'https://plysense.sohampanchal.dev/',
  },
  {
    name: 'CampusAI',
    summary: 'Search course PDFs and practice with flashcards and quizzes.',
    result: '43% lower median retrieval time with 100% Recall@5 on 24 queries',
    featured: 3,
    highlights: [{"value":"43%","label":"Lower median retrieval latency in a controlled benchmark"},{"value":"100% Recall@5","label":"Across 24 labeled benchmark queries"}],
    technicalLinks: [{"label":"Architecture","url":"https://github.com/SohamxP/campus-ai#architecture"},{"label":"Evaluation & reliability","url":"https://github.com/SohamxP/campus-ai/blob/main/docs/release-verification.md"}],
    subtitle: 'AI academic productivity platform',
    period: 'May 2026 – Jun 2026',
    description: 'A document-grounded study workspace that turns course PDFs into searchable notes, questions, flashcards, and quizzes.',
    points: [
      'Engineered a retrieval-augmented generation (RAG) platform with asynchronous document ingestion, vector embeddings, hybrid semantic/keyword retrieval, reciprocal rank fusion, and Cross-Encoder reranking.',
      'Reduced median retrieval latency by 43% (99.2 ms to 56.4 ms) by halving Cross-Encoder reranking candidates, preserving 100% Recall@5 across 24 labeled benchmark queries.',
      'Implemented cancellable LLM response streaming via Server-Sent Events (SSE), bounded concurrency, rate limiting, persistent multi-turn conversations, and dependency failure handling.',
      'Reduced dashboard API requests from 11 to 1 for five courses through SQL aggregation; implemented connection pooling and caching, and validated backend reliability in a reference CI run with 86 backend tests and isolated database checks.',
    ],
    tags: ['Next.js', 'Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'RAG'],
    github: 'https://github.com/SohamxP/campus-ai',
    demo: 'https://campusai.sohampanchal.dev',
  },
  {
    name: 'Hotel Management Platform',
    summary: 'Managing room availability, reservations and billing in PostgreSQL.',
    result: 'Serializable transactions prevent overlapping reservations',
    highlights: [{"value":"Transaction-safe bookings","label":"Serializable PostgreSQL transactions and overlap detection"}],
    technicalLinks: [{"label":"Architecture","url":"https://github.com/SohamxP/hotel-management-app#production-architecture"},{"label":"Engineering decisions","url":"https://github.com/SohamxP/hotel-management-app#engineering-evolution"}],
    walkthrough: {"label":"Workflow walkthrough","url":"https://github.com/SohamxP/hotel-management-app#core-features"},
    subtitle: 'Hotel operations & reservations',
    period: 'Jan 2026 – May 2026',
    description: 'A full-stack operations application for reservations, guests, billing, and reporting, built around real hotel workflows.',
    points: [
      'Implemented interval-overlap detection, composite database indexes, and serializable PostgreSQL transactions to prevent conflicting reservations and ensure atomic booking operations; validated booking conflicts and transaction rollback through integration tests.',
      'Developed a full-stack hotel operations platform with JWT authentication, role-based access control, repository/service architecture, and signature-verified Stripe webhooks; deployed the Dockerized REST API with GitHub Actions CI.',
    ],
    tags: ['React Native', 'Express', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker', 'Stripe'],
    github: 'https://github.com/SohamxP/hotel-management-app',
  },
  {
    name: 'RideWise',
    summary: 'Comparing pickup locations and estimated fares across New York City.',
    result: 'Trained and evaluated on 1.5 million historical trips',
    highlights: [{"value":"1.5M","label":"Historical NYC trip records for ML training and validation"},{"value":"0.835 / 0.894 R²","label":"Uber / Lyft held-out validation scores"}],
    technicalLinks: [{"label":"Architecture","url":"https://github.com/SohamxP/RideWise#architecture"},{"label":"Model validation","url":"https://github.com/SohamxP/RideWise#model-validation-results"}],
    walkthrough: {"label":"App walkthrough","url":"https://github.com/SohamxP/RideWise#app-screenshots"},
    subtitle: 'ML-powered ride decision app',
    period: 'Oct 2025',
    description: 'An Android app that uses route information and historical NYC trip data to compare estimated ride prices and smarter pickup options.',
    points: [
      'Developed provider-specific XGBoost regression pipelines using 1.5 million NYC trip records and temporal/geospatial feature engineering, achieving R² scores of 0.835 and 0.894 on approximately 299,000 chronologically held-out Uber and Lyft records.',
      'Engineered route-aware recommendation algorithms combining geospatial taxi-zone resolution, Google Routes traffic data, and ML inference to evaluate alternative pickup locations and departure times; deployed the containerized FastAPI backend on Google Cloud Run.',
    ],
    tags: ['Java', 'Android', 'Python', 'XGBoost', 'FastAPI', 'Google Maps', 'Google Cloud Run'],
    github: 'https://github.com/SohamxP/RideWise',
  },
];

export const stack = [
  {
    name: 'Primary languages',
    items: [
      { name: 'Java', icon: 'java/java-original.svg' },
      { name: 'Python', icon: 'python/python-original.svg' },
    ],
  },
  {
    name: 'Additional languages',
    items: [
      { name: 'TypeScript', icon: 'typescript/typescript-original.svg' },
      { name: 'JavaScript', icon: 'javascript/javascript-original.svg' },
      { name: 'SQL', icon: 'azuresqldatabase/azuresqldatabase-original.svg' },
    ],
  },
  {
    name: 'Frontend',
    items: [
      { name: 'React', icon: 'react/react-original.svg' },
      { name: 'Next.js', icon: 'nextjs/nextjs-original.svg', invert: true },
    ],
  },
  {
    name: 'Backend',
    items: [
      { name: 'Spring Boot', icon: 'spring/spring-original.svg' },
      { name: 'Node.js', icon: 'nodejs/nodejs-original.svg' },
      { name: 'Express', icon: 'express/express-original.svg', invert: true },
      { name: 'FastAPI', icon: 'fastapi/fastapi-original.svg' },
    ],
  },
  {
    name: 'Databases & storage',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql/postgresql-original.svg' },
      { name: 'MySQL', icon: 'mysql/mysql-original.svg' },
      { name: 'Supabase', icon: 'supabase/supabase-original.svg' },
      { name: 'IndexedDB' },
    ],
  },
  {
    name: 'Infrastructure',
    items: [
      { name: 'Docker', icon: 'docker/docker-original.svg' },
      { name: 'Git', icon: 'git/git-original.svg' },
      { name: 'GitHub', icon: 'github/github-original.svg', invert: true },
      { name: 'GitHub Actions', icon: 'githubactions/githubactions-original.svg' },
      { name: 'Render', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/render.svg', invert: true },
    ],
  },
  {
    name: 'AI & machine learning',
    items: [
      { name: 'PyTorch' },
      { name: 'Transformers' },
      { name: 'XGBoost' },
      { name: 'RAG' },
      { name: 'Semantic Search' },
    ],
  },
];
