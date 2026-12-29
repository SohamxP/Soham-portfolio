export const profile = {
  name: 'Soham Panchal',
  headline: 'UT Arlington · Computer Science · Math minor · May 2028',
  tagline: 'I build backend systems and AI infrastructure in Java and Python. I like figuring out why a request takes so long, especially when most of that time is spent waiting.',
  location: 'Arlington, Texas, USA',
  email: 'work.panchalsoham@gmail.com',
  github: 'https://github.com/SohamxP',
  linkedin: 'https://linkedin.com/in/soham-panchal',
  resume: '/resume.pdf',
};

export const about = [
  "I’m a Computer Science student at UT Arlington with a minor in Mathematics. Java is my strongest language, followed by Python. I’m interested in backend engineering and AI infrastructure.",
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
      'Built 10 REST endpoints for search, inventory and orders using Node.js, Express.js and PostgreSQL. Asynchronous processing and fewer data access bottlenecks cut p99 latency by 63% and brought throughput to 3.2× baseline.',
      'Used query plans to tune PostgreSQL queries over 10,000+ records. Normalized the schema, applied seven migrations and added seven indexes. Catalog query latency fell by 45% and redundant queries by 50%.',
      'Protected inventory updates with row-level locking, atomic transactions and idempotency. I saw no duplicate transactions in 3,000+ simulated operations.',
      'Added resource-level authorization and bounded retries with exponential backoff. Implemented transaction rollbacks and verified recovery across 12 failure scenarios.',
      'Wrote 40 unit and integration tests. Module coverage rose from 70% to 80%. Structured logs helped me trace failures back to their cause.',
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

const chessRepo = 'https://github.com/SohamxP/chess-engine';
const campusRepo = 'https://github.com/SohamxP/campus-ai';
export const chessSnapshot = chessRepo + '/blob/e35e158d00ab209519dd63a31e67f4efdf61fdf3';
export const campusSnapshot = campusRepo + '/blob/c53a3e9ff39e3c792607b488106ff6ab09626c72';

const rideRepo = 'https://github.com/SohamxP/RideWise';
const rideSnapshot = rideRepo + '/blob/ac3b27da35190042c94cc96110a6b92aecc6a127';
const hotelRepo = 'https://github.com/SohamxP/hotel-management-app';
const hotelSnapshot = hotelRepo + '/blob/3bdec1b0bb9ca8765d52339d21f93cb52fdb18cf';

export const projects = [
  {
    name: 'LLM Inference Engine',
    summary: 'My PyTorch server batches short and long requests between tokens. I tested how scheduling changes the wait for a response.',
    result: 'KV caching cut median generation time from 713 to 159 ms on Apple M4 MPS (192 input tokens, 32 output).',
    featured: 1,
    topics: ['AI inference optimization', 'AI infrastructure', 'resource scheduling', 'memory management', 'cloud computing', 'performance engineering', 'observability'],
    subtitle: 'ML infrastructure and distributed systems',
    period: 'December 2026',
    description: 'What happens to a short request when someone else submits a long prompt? I built a FastAPI server to test how batching, memory limits and routing change the wait for the first token.',
    highlights: [
      { value: '78% less time', label: 'Median generation time with KV caching, from 713 to 159 ms for 32 tokens after a 192-token prompt.' },
      { value: '3× throughput', label: 'Four prompts together produced 603 tokens/s in aggregate, up from 201 in series.' },
      { value: '64% lower median', label: 'Request completion time fell from 371 to 134 ms when I let new requests take vacated slots in a mixed burst of eight.' },
    ],
    points: [
      'A fixed batch leaves slots idle until the last response finishes. Refilling them helped in a separate overload test with a 192-token paged pool. Across four bursts of 44 requests, serial FIFO completed 105, fixed batching 152 and continuous batching 156. Each policy cancelled eight jobs. The rest hit a full queue.',
      'A long prompt can still stall other streams. With a 32-token budget per turn, the first short prompt had a prediction ready in 29.24 ms instead of 52.75 ms. The extra forward passes stretched the whole burst from 187 to 480 ms. These are medians over four MPS runs per policy, timed from submission without HTTP.',
      'I reserve space for each request’s prompt and output before admitting it. When the oldest job won’t fit, up to two smaller jobs can pass. Then admissions pause until it fits. This limits overtaking but can leave memory idle.',
      'My paged cache counts references so requests can share prefix pages. Appending to a shared partial page requires a private copy. Eviction drops the cache’s reference and the last release frees the page. Gathering pages for dense attention also costs time. With frequent row changes on MPS, paged storage took 442 ms versus 384 ms for dense storage.',
      'For SmolLM2-135M, several query heads use the same key and value head. During single-token decoding I group the queries so PyTorch can use those keys and values without expanding them.',
      'The local router checks replica health and counts work in flight. It can retry before the first token. Once streaming begins, switching replicas could splice two different completions together. W3C trace context follows a request from router to replica.',
    ],
    tags: ['Python', 'PyTorch', 'FastAPI', 'Continuous Batching', 'Hugging Face Transformers', 'Prometheus', 'Docker', 'Google Cloud Run', 'Vue 3', 'Frappe UI'],
    demo: 'https://inference.sohampanchal.dev/#/playground',
    github: engineRepo,
    walkthrough: { label: 'Performance Lab', url: 'https://inference.sohampanchal.dev/#/performance' },
    technicalLinks: [
      { label: 'Scheduler', url: engineSnapshot + '/engine/api.py' },
      { label: 'Paged KV pool', url: engineSnapshot + '/engine/paged.py' },
      { label: 'Grouped attention', url: engineSnapshot + '/engine/smollm.py' },
      { label: 'Router', url: engineSnapshot + '/engine/router.py' },
      { label: 'Reproduce the measurements', url: engineSnapshot + '/docs/REPRODUCIBILITY.md' },
    ],
  },
  {
    name: 'PlySense',
    featured: 2,
    topics: ['performance engineering', 'memory management', 'parallel search'],
    subtitle: 'Chess search algorithms and JVM performance',
    period: 'October – December 2026',
    summary: 'A Java chess engine to play against and a browser tool that turns mistakes from my games into practice positions.',
    result: 'Median depth-4 search fell from 14.884 to 0.387 ms across 32 positions on Apple M4 (38.5× speedup).',
    description: 'I use PlySense to go back over a game and try the decisions again. Stockfish runs in the browser for that review. For the opponent I built in Java, I wanted to see how much faster I could search the same positions.',
    highlights: [
      { value: '1,310 positions', label: 'Legal move sets matched python-chess, including castling, promotion and en passant.' },
      { value: '22 wins · 1 draw · 1 loss', label: 'Full search and tapered evaluation against my conservative engine, playing both sides of 12 held-out openings at 100 ms per move.' },
    ],
    points: [
      'I replaced board copies with 64-bit bitboards and an undo stack. After making and undoing moves, I checked board state and Zobrist hashes. Perft checks count legal move sequences, while comparisons with python-chess catch differences in the moves themselves.',
      'Iterative deepening gives negamax a promising move to try first. Good move ordering lets alpha-beta pruning skip more branches. At the depth limit, quiescence search follows tactical continuations so I don’t score a position halfway through an exchange.',
      'Java Flight Recorder pointed to a scratch array in static exchange evaluation. Reusing the buffer cut allocations from 58.97 to 0.15 bytes per node (99.7%) in a separate 7.27-million-node profile. Garbage collection pauses fell from four to zero in that run.',
      'Each Lazy SMP worker searches its own board. They share a transposition table indexed by Zobrist hash. A striped write lock keeps each key and score together. If a concurrent write invalidates an optimistic read, I treat it as a miss. The workers visited more nodes per second but repeated work, so parallel search remains opt-in through UCI.',
      'Spring Boot limits active searches and queue length. With 16 local clients, throughput rose from 11,303 to 16,941 requests/s across 800 requests per version. Only one in five ran a search. In a separate overload burst the API returned HTTP 503 for 193 of 300 searches, then completed all 100 recovery requests.',
    ],
    tags: ['Java', 'Bitboards', 'JVM profiling', 'Spring Boot', 'Concurrency', 'Vue 3', 'Frappe UI'],
    github: chessRepo,
    demo: 'https://plysense.sohampanchal.dev/',
    walkthrough: { label: 'Search Lab', url: 'https://plysense.sohampanchal.dev/lab/search' },
    technicalLinks: [
      { label: 'Search loop', url: chessSnapshot + '/src/main/java/com/chessengine/engine/BitboardSearch.java' },
      { label: 'Shared table', url: chessSnapshot + '/src/main/java/com/chessengine/engine/TranspositionTable.java' },
      { label: 'JVM profile', url: chessSnapshot + '/docs/benchmarks/lab_datasets.json#L324' },
      { label: 'API baseline', url: chessSnapshot + '/docs/benchmarks/baseline-m1/api_bench.json' },
      { label: 'API after changes', url: chessSnapshot + '/docs/benchmarks/milestone-m8/api_bench_m8.json' },
      { label: 'Browser replay', url: chessSnapshot + '/docs/performance/phase05/FINAL_REPORT.md' },
      { label: 'Reproducibility guide', url: chessSnapshot + '/docs/REPRODUCIBILITY.md' },
      { label: 'Move verification', url: chessSnapshot + '/docs/benchmarks/milestone-m10/python_chess_diff.json' },
      { label: 'Paired tournament', url: chessSnapshot + '/docs/benchmarks/milestone-m10/holdout_tournament_100ms.json' },
      { label: 'Overload and recovery', url: chessSnapshot + '/docs/benchmarks/milestone-m10/open_loop_saturation.json' },
    ],
  },
  {
    name: 'CampusAI',
    featured: 3,
    topics: ['databases', 'concurrency', 'fault tolerance', 'ranking'],
    subtitle: 'Information retrieval, vector indexing and distributed workers',
    period: 'May – December 2026',
    summary: 'Course PDF search with hybrid ranking and a PostgreSQL queue that can recover from a failed upload.',
    result: 'Weighted rank fusion scored 0.7080 nDCG@10 on 300 held-out SciFact queries.',
    description: 'A student can phrase a question differently from the textbook. I combined keyword and vector search, then tested whether adding a second model to sort the matches was worth the wait.',
    highlights: [
      { value: '297 jobs/s', label: 'Four workers with two slots each wrote 200 chunks from 100 synthetic jobs with no duplicates. A separate worker kill took about 667 ms to recover on the second attempt.' },
      { value: '89.3 ms p95', label: 'At 40 requests/s offered, 119 of 120 authenticated searches succeeded. One received HTTP 429. Latency covers successful requests only.' },
    ],
    points: [
      'BM25 finds exact terms and MiniLM finds related phrasing. I used weighted reciprocal rank fusion so the two scores didn’t have to mean the same thing. On 200 development queries I selected a 70% BM25 weight and 30% dense weight. On 300 held-out queries that scored 0.7080 nDCG@10 and 0.6795 MRR@10.',
      'For larger indexes, I compared HNSW and IVFFlat with an exact pgvector scan. At 100,000 vectors I needed a wider HNSW search (ef 160) to recover 97.27% of exact neighbors. Single-client throughput rose from 107.90 to 1,623.38 queries/s. The p95 time fell from 10.053 to 0.958 ms, a 10.5× speedup. I built this scale test by repeating real embeddings with small perturbations.',
      'Workers use FOR UPDATE SKIP LOCKED to claim different PostgreSQL jobs. An idempotency key prevents duplicate submissions. If a worker dies, its lease expires. Only the current owner can commit new chunks and switch the active document version in one transaction.',
      'In the migration setup, PostgreSQL row-level security checks the tenant inside each transaction. A connection can return to the pool without carrying the previous user’s identity. Global and per-user limits reject excess work with HTTP 429.',
    ],
    tags: ['Python', 'PostgreSQL', 'pgvector', 'FastAPI', 'Information retrieval', 'Vue 3', 'Frappe UI'],
    github: campusRepo,
    demo: 'https://campusai.sohampanchal.dev',
    walkthrough: { label: 'Retrieval Lab', url: 'https://campusai.sohampanchal.dev/engineering-lab/retrieval' },
    technicalLinks: [
      { label: 'Retrieval evaluation', url: campusSnapshot + '/ai-service/evaluation/optimize_retrieval.py' },
      { label: 'Worker queue', url: campusSnapshot + '/ai-service/app/worker/queue.py' },
      { label: 'Tenant isolation', url: campusSnapshot + '/ai-service/sql/005_rls_and_runtime_reliability.sql' },
      { label: 'Authenticated load test', url: campusSnapshot + '/benchmarks/eval_m8b/retrieval_saturation_report.json' },
      { label: 'Reproducibility guide', url: campusSnapshot + '/docs/REPRODUCIBILITY.md' },
      { label: 'Worker recovery', url: campusSnapshot + '/benchmarks/eval_m5/durable_queue_report.json' },
      { label: 'Pooled retrieval load test', url: campusSnapshot + '/benchmarks/eval_m8b_pooled/retrieval_saturation_report.json' },
      { label: 'Migration and rollout', url: campusSnapshot + '/docs/MIGRATION_AND_ROLLOUT.md' },
    ],
  },
  {
    name: 'Hotel Management Platform',
    topics: ['databases', 'concurrency', 'transactions'],
    summary: 'Managing room availability, reservations and billing in PostgreSQL.',
    result: 'Serializable transactions prevent overlapping reservations.',
    highlights: [{"value":"Transaction-safe bookings","label":"Serializable PostgreSQL transactions and overlap detection"}],
    technicalLinks: [
      { label: 'Room rates report (demo)', url: '/hotel-reports.png' },
      { label: 'Reservation transaction', url: hotelSnapshot + '/backend/services/reservationService.ts' },
      { label: 'Conflict and rollback tests', url: hotelSnapshot + '/backend/tests/reservations.test.ts' },
    ],
    walkthrough: { label: 'Workflow walkthrough', url: hotelSnapshot + '/README.md#core-features' },
    subtitle: 'Hotel operations & reservations',
    period: 'Jan 2026 – May 2026',
    description: 'I built a hotel management app where staff can check room availability, reserve a stay and review the bill.',
    points: [
      'I indexed reservation lookups by room and dates. An integration test checks overlapping stays. Another forces a failure while linking a guest and checks that the reservation rolls back.',
      'Role checks limit what staff can do. The API verifies Stripe webhook signatures before processing payment events.',
    ],
    tags: ['React Native', 'Express', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker', 'Stripe'],
    github: hotelRepo,
  },
  {
    name: 'RideWise',
    topics: ['cloud computing', 'machine learning systems'],
    summary: 'Comparing pickup locations and estimated fares across New York City.',
    result: 'Lyft base fare predictions reached R² 0.894 on 73,894 later trips.',
    highlights: [
      { value: 'Uber · R² 0.835', label: '225,572 held-out trips. Mean absolute error of $4.90.' },
      { value: 'Lyft · R² 0.894', label: '73,894 held-out trips. Mean absolute error of $3.15.' },
    ],
    technicalLinks: [
      { label: 'Training and split', url: rideSnapshot + '/backend/ml/train.py' },
      { label: 'Uber validation', url: rideSnapshot + '/backend/ml/artifacts/uber_metrics.json' },
      { label: 'Lyft validation', url: rideSnapshot + '/backend/ml/artifacts/lyft_metrics.json' },
      { label: 'Route lookup', url: rideSnapshot + '/backend/app/services/route_service.py' },
    ],
    walkthrough: { label: 'App screenshots', url: rideSnapshot + '/README.md#app-screenshots' },
    subtitle: 'Android and applied machine learning',
    period: 'Oct 2025',
    description: 'Would a short walk change the estimated fare? I built an Android app to compare pickup locations and departure times using New York City trip data.',
    points: [
      'I filtered missing and implausible trips, then used distance, duration, pickup time and taxi zones to train separate XGBoost models on historical NYC base passenger fares.',
      'The Java client uses Firebase Authentication and stores rides in Firestore. I packaged the FastAPI backend in Docker for Google Cloud Run.',
    ],
    tags: ['Java', 'Android', 'Python', 'XGBoost', 'Firebase', 'FastAPI', 'Google Routes API', 'Google Cloud Run'],
    github: rideRepo,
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
