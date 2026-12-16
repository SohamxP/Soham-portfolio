export const profile = {
  name: 'Soham Panchal',
  headline: 'UT Arlington · Computer Science · May 2028',
  tagline: 'I build backend systems, search tools and AI infrastructure in Java and Python. I like finding out where things slow down and testing what makes them faster.',
  location: 'Arlington, Texas, USA',
  email: 'work.panchalsoham@gmail.com',
  github: 'https://github.com/SohamxP',
  linkedin: 'https://linkedin.com/in/soham-panchal',
  resume: '/resume.pdf',
};

export const about = [
  "I’m a Computer Science student at UT Arlington with a minor in Mathematics. Java and Python are my strongest languages, and I enjoy building across the stack, especially when a project involves algorithms, backend systems, or applied AI.",
  "I’m usually curious about where the time goes. How much time does my chess engine spend copying the board just to try a move? If my inference server can handle four requests at once and three of them are done, why is the fifth person still waiting?",
  "I’m also interested in backend reliability, especially what happens when a client disconnects or two orders compete for the same inventory. As a math tutor, I’ve learned to break problems into smaller steps and explain them clearly.",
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
  details: ['GPA: 3.8 / 4.0', 'Leadership Honors Program', 'Fundamentals of Artificial Intelligence Certificate'],
  honorsTrack: 'Highest Honors Track',
  honors: ['Freshman Distinction Roll · Fall 2024', 'Honor Roll · Spring 2025', 'Dean’s List · Fall 2025', 'President’s List · Fall 2026'],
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
export const engineSnapshot = engineRepo + '/blob/8650fbcf34aba31e0c78ab7ff69f6a14cf1d2000';

export const projects = [
  {
    name: 'LLM Inference Engine',
    summary: 'Custom inference server with continuous batching, KV caching and token streaming on Google Cloud Run.',
    result: '78% lower median generation latency with KV caching · 2.9× aggregate throughput with fixed batching (local Apple M4/MPS)',
    featured: 1,
    subtitle: 'ML Infrastructure / Systems Engineering',
    period: 'December 2026',
    description: 'How can a short request finish quickly while longer ones are still generating? I built a FastAPI server that batches requests and streams text from DistilGPT2 on Google Cloud Run.',
    highlights: [
      { value: '78%', label: 'Lower median generation latency with KV caching' },
      { value: '67%', label: 'Lower median request completion latency with continuous batching' },
      { value: '2.9×', label: 'Aggregate throughput in a fixed batch of four' },
      { value: '84%', label: 'Lower warm-prefix time to first token (TTFT) at the scheduler' },
    ],
    points: [
      'Each new token depends on the sequence so far. Keeping attention keys and values (KV) for that request lets me process just the newest token after the initial prompt pass, or prefill.',
      'A fixed batch shares model work across prompts of different lengths. Attention masks exclude padding and each request stops independently. With fixed admission, a vacant slot can stay empty until the longest job ends.',
      'Between tokens I select the surviving KV rows and merge in new arrivals. That gives short jobs a chance to finish sooner, but scheduling, cache copies and a long prefill can delay the next token for everyone already streaming.',
      'Locally, even a partial match can reuse a shared prompt prefix. A 768-token snapshot takes 27 MiB of the default 64 MiB tensor budget. Least recently used snapshots drop out first, so a later request may have to recompute them.',
    ],
    tags: ['Python', 'PyTorch', 'FastAPI', 'Google Cloud Run', 'Hugging Face Transformers', 'Docker', 'Prometheus', 'GitHub Actions', 'Vue 3', 'Frappe UI'],
    demo: 'https://inference.sohampanchal.dev/',
    github: engineRepo,
    technicalLinks: [
      ['Scheduling', 'scheduling-and-limits'], ['Measurements', 'reproduce-measurements'],
      ['Continuous batching', 'continuous-batching'], ['Prefix cache', 'cross-request-prefix-caching'],
      ['Loopback HTTP', 'loopback-http-measurements'], ['Metrics', 'prometheus-metrics'],
    ].map(([label, anchor]) => ({ label, url: engineSnapshot + '/README.md#' + anchor })),
  },
  {
    name: 'PlySense',
    summary: 'I built a Java chess engine and a way to practice positions I got wrong in my own games.',
    result: '5.41× geometric mean search speedup with the same move and score in all 102 benchmark cases',
    featured: 2,
    highlights: [
      { value: '5.41×', label: 'Geometric mean search speedup across 102 cases' },
      { value: '90.4%', label: 'Fewer bytes allocated during search' },
      { value: '2.65×', label: 'Local API throughput with 16 concurrent clients' },
      { value: '79%', label: 'Lower p99 latency in the same local test' },
    ],
    technicalLinks: [
      { label: 'Architecture', url: 'https://github.com/SohamxP/chess-engine/blob/main/docs/architecture/README.md' },
      { label: 'Benchmark report', url: 'https://github.com/SohamxP/chess-engine/blob/c8ee578e84781f420a476db899dba3f82698c918/docs/performance/phase05/FINAL_REPORT.md' },
    ],
    subtitle: 'Chess engine & personal improvement platform',
    period: 'Oct 2026 – Nov 2026',
    description: 'When I go over a game, it’s easy to convince myself I’d have found the right move once I’ve seen it. In PlySense, I can come back to the position a week later, write down my plan and try a move before I see what Stockfish recommends.',
    points: [
      'I used perft to check legal move counts against known positions. For search, I used iterative deepening and alpha-beta pruning. Trying a good move early lets the engine rule out more of the alternatives.',
      'Java Flight Recorder showed how much work went into copying boards. I started making and undoing moves on a scratch board, reused legal moves and tried moves that had helped cut off other branches earlier in the search.',
      'I also fixed a bug that let the engine evaluate a position while the king was still in check and had legal replies. I applied that fix to the baseline as well. The optimized engine picked the same move and returned the same score in all 102 comparisons.',
      'I wrote a Node.js load test for five Spring Boot endpoints. With 16 concurrent clients on my machine, throughput went from 4,448 to 11,782 requests a second and p99 latency fell from 39.7 to 8.2 ms.',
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
      'Implemented cancellable LLM response streaming via Server-Sent Events (SSE), bounded concurrency, rate limiting, persistent multi-turn conversations, and dependency failure handling. Of 270 simulated requests, 51 succeeded and 219 received controlled HTTP 429 responses.',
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
    technicalLinks: [
      { label: 'Room rates report (demo)', url: '/hotel-reports.png' },
      { label: 'Architecture', url: 'https://github.com/SohamxP/hotel-management-app#production-architecture' },
      { label: 'Engineering decisions', url: 'https://github.com/SohamxP/hotel-management-app#engineering-evolution' },
    ],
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
      { name: 'pgvector' },
    ],
  },
  {
    name: 'Testing',
    items: [{ name: 'Pytest' }, { name: 'JUnit' }],
  },
  {
    name: 'Infrastructure',
    items: [
      { name: 'Google Cloud Run' },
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
      { name: 'Hugging Face Transformers' },
      { name: 'XGBoost' },
      { name: 'RAG' },
      { name: 'Semantic Search' },
    ],
  },
];
