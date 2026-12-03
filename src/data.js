export const profile = {
  name: 'Soham Panchal',
  headline: 'Software Engineer · Full-Stack & AI',
  tagline: 'I like building things that hold up beyond the demo.',
  location: 'Arlington, Texas, USA',
  email: 'work.panchalsoham@gmail.com',
  phone: '+1 (817) 970-3444',
  github: 'https://github.com/SohamxP',
  linkedin: 'https://linkedin.com/in/soham-panchal',
  resume: import.meta.env.VITE_RESUME_URL || '/resume.pdf',
};

export const about = [
  'Computer Science student at the University of Texas at Arlington, interested in the engineering behind reliable products — the APIs, data models, and systems that make the interface work.',
  'I build across the stack with Java, Python, TypeScript, React, Next.js, PostgreSQL, and cloud services. I enjoy taking a feature all the way from an idea to something people can actually use.',
  'During my summer 2026 internship at E-Sutra Technologies, I optimized PostgreSQL queries and REST APIs, reduced product catalog query latency by 45%, and strengthened transactional backend workflows.',
  'Lately, I have been building PlySense, a chess improvement platform with a custom Java engine, local Stockfish game review, and private, adaptive training based on mistakes from your own games.',
];

export const experience = [
  {
    company: 'E-Sutra Technologies',
    initials: 'ES',
    logo: 'https://e-sutra.com/api/settings/logo?type=light',
    title: 'Software Developer Intern',
    location: 'Mumbai, India',
    type: 'Completed internship',
    period: '06.2026 — 08.2026',
    duration: '3 months',
    points: [
      'Reduced e-commerce product catalog query latency by 45% through schema normalization, seven PostgreSQL migrations, seven targeted indexes, and SQL query optimization.',
      'Developed and optimized 10 REST API endpoints using Node.js, Express.js, and PostgreSQL, supporting search across 10+ product attributes, dynamic filtering, and server-side pagination while reducing redundant database queries by 50%.',
      'Strengthened backend reliability through transactional account linking, rollback handling, inventory-aware cart validation, and resource-level authorization; validated 25+ functional and regression test scenarios with developers and QA engineers.',
    ],
    tags: ['REST APIs', 'SQL', 'Backend', 'Authentication', 'Testing'],
  },
];

export const education = {
  school: 'University of Texas at Arlington',
  initials: 'UTA',
  logo: 'https://cdn.prod.web.uta.edu/-/media/project/website/hr/images/belonging-engagement/erg/new-initials-logo.jpg?hash=1F856F32B7DC6579C3BC4B0BBF4BE427&mw=1050&rev=d1570e2789914c5ebd799204e9fc54c5&revision=d1570e27-8991-4c5e-bd79-9204e9fc54c5',
  degree: 'B.S. in Computer Science · Minor in Mathematics',
  period: 'Expected 05.2028',
  location: 'Arlington, Texas',
  details: ['GPA: 3.75 / 4.00 · Highest Honors', 'Fundamentals of AI Certification'],
  honors: ['Honor Roll', 'Freshman Distinction Roll', 'Dean’s List'],
  recognition: {
    title: 'Tutor of the Month – Tutor Choice',
    issuer: 'UTA Learning Resource Center',
    period: 'October/November 2026',
    description: 'Recognized for outstanding contributions and dedication to student success as a Math Tutor.',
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

export const projects = [
  {
    name: 'PlySense',
    subtitle: 'Chess engine & personal improvement platform',
    period: '10.2026 — 11.2026',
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
    subtitle: 'AI academic productivity platform',
    period: '05.2026 — 06.2026',
    description: 'A document-grounded study workspace that turns course PDFs into searchable notes, questions, flashcards, and quizzes.',
    points: [
      'Engineered a retrieval-augmented generation (RAG) platform with asynchronous document ingestion, vector embeddings, hybrid semantic/keyword retrieval, reciprocal rank fusion, and Cross-Encoder reranking.',
      'Reduced median retrieval latency by 43% (99.2 ms to 56.4 ms) by halving Cross-Encoder reranking candidates, preserving 100% Recall@5 across 24 labeled benchmark queries.',
      'Implemented cancellable LLM response streaming via Server-Sent Events (SSE), bounded concurrency, rate limiting, persistent multi-turn conversations, and dependency failure handling.',
      'Reduced dashboard API requests from 11 to 1 for five courses through SQL aggregation; implemented connection pooling and caching, and validated application reliability through 116 automated CI tests.',
    ],
    tags: ['Next.js', 'Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'RAG'],
    github: 'https://github.com/SohamxP/campus-ai',
    demo: 'https://campusai.sohampanchal.dev',
  },
  {
    name: 'Hotel Management Platform',
    subtitle: 'Hotel operations & reservations',
    period: '01.2026 — 05.2026',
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
    subtitle: 'ML-powered ride decision app',
    period: '10.2025',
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
  { name: 'Java', icon: 'java/java-original.svg' },
  { name: 'Python', icon: 'python/python-original.svg' },
  { name: 'TypeScript', icon: 'typescript/typescript-original.svg' },
  { name: 'JavaScript', icon: 'javascript/javascript-original.svg' },
  { name: 'React', icon: 'react/react-original.svg' },
  { name: 'Spring Boot', icon: 'spring/spring-original.svg' },
  { name: 'Next.js', icon: 'nextjs/nextjs-original.svg', invert: true },
  { name: 'Node.js', icon: 'nodejs/nodejs-original.svg' },
  { name: 'Express', icon: 'express/express-original.svg', invert: true },
  { name: 'FastAPI', icon: 'fastapi/fastapi-original.svg' },
  { name: 'PostgreSQL', icon: 'postgresql/postgresql-original.svg' },
  { name: 'MySQL', icon: 'mysql/mysql-original.svg' },
  { name: 'Supabase', icon: 'supabase/supabase-original.svg' },
  { name: 'Firebase', icon: 'firebase/firebase-original.svg' },
  { name: 'Docker', icon: 'docker/docker-original.svg' },
  { name: 'Git', icon: 'git/git-original.svg' },
  { name: 'GitHub', icon: 'github/github-original.svg', invert: true },
  { name: 'Google Cloud Run', icon: 'googlecloud/googlecloud-original.svg' },
  { name: 'SQL', icon: 'azuresqldatabase/azuresqldatabase-original.svg' },
  { name: 'Pytest', icon: 'pytest/pytest-original.svg' },
  { name: 'JUnit', icon: 'junit/junit-original.svg' },
  { name: 'Vitest', icon: 'vitest/vitest-original.svg' },
  { name: 'GitHub Actions', icon: 'githubactions/githubactions-original.svg' },
  { name: 'Render', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/render.svg', invert: true },
  { name: 'IndexedDB' },
  { name: 'XGBoost' },
  { name: 'RAG' },
  { name: 'Semantic Search' },
  { name: 'Cross-Encoder Reranking' },
];
// Tool icons are visual identifiers, not a claim of endorsement or partnership.
export const aiTools = [
  { name: 'Codex', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/openai.svg', invert: true },
  { name: 'Claude', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/claude.svg', invert: true },
  { name: 'Gemini', src: 'https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/googlegemini.svg', invert: true },
];
