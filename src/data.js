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
export const engineSnapshot = engineRepo + '/blob/4e40f876f7c557ca696c5ff49845bf6eef2ef7b2';

export const projects = [
  {
    name: 'LLM Inference Engine',
    summary: 'A PyTorch serving engine that streams completions, schedules requests between tokens and routes work across independent replicas.',
    result: 'KV caching cut median generation time from 713 to 159 ms on Apple M4 MPS (192 input tokens, 32 output).',
    featured: 1,
    subtitle: 'ML infrastructure and distributed systems',
    period: 'December 2026',
    description: 'I built the decoding loop and scheduler around pretrained DistilGPT2 and SmolLM2 weights. FastAPI streams each token while the scheduler decides which requests can fit in the next model step.',
    highlights: [
      { value: '78%', label: 'Lower median generation time with KV reuse on M4 MPS' },
      { value: '10.90 req/s', label: 'Median SLO goodput at 12 offered requests/s on M4 MPS' },
      { value: '72.8%', label: 'Lower median p95 first-token latency under asymmetric load on two local CPU replicas' },
    ],
    points: [
      'Continuous batching refills slots as requests finish. Chunking long prompts limits how much prefill can interrupt active streams. Admission accounts for the KV pool and the token budget for each step.',
      'Shared prefixes reference the same KV pages until a write needs a private copy. Gathering pages for dense attention adds overhead. On the MPS churn workload, paged storage took 442 ms versus 384 ms for dense storage.',
      'For single-token SmolLM2 decoding, grouped-query attention operates on grouped queries directly, avoiding repeated expansion of KV heads.',
      'The router polls replica health and accounts for requests already in flight. Draining stops new admissions. Failover is bounded to the period before the first token so a retry cannot splice two completions together.',
      'W3C traces connect router and replica work. Prometheus metrics and SLO alerts track failures and latency. Tests compare greedy token IDs and exercise cancellation, full queues and replica failures.',
    ],
    tags: ['Python', 'PyTorch', 'FastAPI', 'Continuous Batching', 'Hugging Face Transformers', 'Prometheus', 'Docker', 'Google Cloud Run', 'Vue 3', 'Frappe UI'],
    demo: 'https://llm-inference-engine-867262851386.us-central1.run.app/#/playground',
    github: engineRepo,
    walkthrough: { label: 'Performance Lab', url: 'https://llm-inference-engine-867262851386.us-central1.run.app/#/performance' },
    technicalLinks: [
      { label: 'Engineering case study', url: engineSnapshot + '/docs/CASE_STUDY.md' },
      { label: 'Reproduce the measurements', url: engineSnapshot + '/docs/REPRODUCIBILITY.md' },
    ],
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
    description: 'I wanted to ask a question about my course material, see where the answer came from and turn it into something I could practice later.',
    points: [
      'I index PDFs in the background and combine keyword and semantic search results using reciprocal rank fusion. A cross-encoder then scores each candidate passage against the question.',
      'How many passages did I actually need to score? When I halved that number, median retrieval time fell from 99.2 to 56.4 ms. All 24 labeled queries still had a relevant result in the top five.',
      'I stream answers over Server-Sent Events and let the user cancel a response. To check what happens under load, I simulated 270 requests. 51 succeeded and the rate limiter returned HTTP 429 for the other 219.',
      'Opening the dashboard for five courses used to take 11 API requests. I moved the aggregation into SQL so the dashboard could get everything in one request. The reference CI run passed 86 backend tests.',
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
