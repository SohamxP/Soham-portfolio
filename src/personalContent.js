import { username } from './chessRatings.js';
import inferenceArticle from './articles/inference-engine';
import { candidatesArticle } from './articles/candidates';

export const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const projectPath = p => '/work/' + slug(p.name);
export const articlePath = a => '/writing/' + a.slug;
// Edit this file to update personal interests and add approved writing.
// No account credentials, fabricated listening activity, or placeholder usernames.
export const personal = {
  building: {
    note: 'I tried splitting the work of reviewing a chess game between two Stockfish workers. On a 75-move game, that took about four seconds instead of eight. Then I checked whether they’d recommended the same moves.',
    url: '/work/plysense',
    label: 'What I ended up keeping in PlySense',
  },
  // Add links you genuinely want to share; the section is hidden while empty.
  finds: [], // { title, url, category, note, date: 'YYYY-MM-DD' }
  chess: {
    username,
    // App activity includes puzzles. Completed games alone cannot verify this milestone.
    milestone: { days: 228, asOf: 'Dec 21, 2026' },
  },
  // Set archivedAt: 'YYYY-MM-DD' on a past interest to move it into the archive.
  interests: [
    {
      title: 'World Chess Championship 2026',
      detail: 'D Gukesh vs Javokhir Sindarov',
      url: 'https://worldchampionship.fide.com/',
      category: 'Watching',
      image: 'https://i.ytimg.com/vi/ZBkJIHUPevM/hqdefault.jpg',
      imageAlt: 'Official FIDE World Chess Championship 2026 promotional video thumbnail',
      imageCredit: 'FIDE chess · official promo',
      imageSource: 'https://www.youtube.com/watch?v=ZBkJIHUPevM',
      archivedAt: '2026-12-11',
      // Add your own dated thoughts here. Newest entries appear first.
      updates: [],
    },
    {
      title: 'GRANDMASTERS',
      detail: 'Magnus Carlsen, Freestyle Chess & the battle for chess\'s future',
      url: 'https://www.grandmastersdoc.com/',
      category: 'Watching',
      image: 'https://marketing.chess.com/grand-master-splash/synopsis-imgv2.jpg',
      imageAlt: 'Official Grandmasters 2026 documentary theatrical trailer thumbnail',
      imageCredit: 'Chess.com · official trailer',
      imageSource: 'https://www.youtube.com/watch?v=QJ411MMkf7o',
    }
  ],
  music: {
    // Add a new current track first; set archivedAt on an old one to preserve it.
    // The thumbnail is derived from the YouTube URL automatically.
    tracks: [
      { title: 'BURE DIN', artist: 'Seedhe Maut ft. Mick Jenkins', url: 'https://www.youtube.com/watch?v=YlGTkStN5dw' },
      { title: 'PYAAR?', artist: 'NAAM SUJAL', url: 'https://www.youtube.com/watch?v=KigR4MQUxE8' },
    ],
    // Optional: add all-time favorites here; section appears when populated.
    favorites: [
      { title: 'RED', artist: 'Seedhe Maut', url: 'https://www.youtube.com/watch?v=XCIYHCXQoxQ' },
      { title: 'SAJKE', artist: 'Panther & Iqlipse Nova', url: 'https://www.youtube.com/watch?v=Kp566yjPL3Y' },
      { title: 'No Cap', artist: 'KR$NA', url: 'https://www.youtube.com/watch?v=PejQbGZraqg' },
      { title: 'Lamhe', artist: 'Azooz', url: 'https://www.youtube.com/watch?v=lEi613gA8h8' },
      { title: 'Naaz', artist: 'Siyaahi', url: 'https://www.youtube.com/watch?v=a4ME0-3fZSg' },
      { title: 'BUZZ', artist: 'Seedhe Maut x KR$NA', url: 'https://www.youtube.com/watch?v=EtRDi6HhCfg' },
      { title: 'Maina', artist: 'Seedhe Maut x Sez on the Beat', url: 'https://www.youtube.com/watch?v=k-6ZDSIMEtY' },
      { title: 'No Losses', artist: 'KR$NA', url: 'https://www.youtube.com/watch?v=ed9Ustk2g6w' },
      { title: 'Inaam', artist: 'Jasleen Royal x Badshah', url: 'https://www.youtube.com/watch?v=-tbgigaf0hM' },
      { title: 'Zaalim', artist: 'OG Tehran', url: 'https://www.youtube.com/watch?v=doq3q8symSI' },
      { title: 'Rakhlo Tum Chupaake', artist: 'Arpit Bala & Adil', url: 'https://www.youtube.com/watch?v=slN2QlYr_-c' },
    ],
    playlist: '',
  },
};

// Drafts can be reviewed on localhost, but never enter production listings.
const drafts = import.meta.env.DEV ? (await import('./drafts')).drafts : [];
export const articles = [inferenceArticle, candidatesArticle, ...drafts];
export const publishedArticles = articles.filter(a =>
  (a.draft === false || (import.meta.env.DEV && a.draft === true)) && a.title && a.summary && a.slug &&
  Array.isArray(a.sections) && a.sections.length > 0
);
export const caseDetails = {
  'llm-inference-engine': {
    architecture: 'The public playground runs one CPU model in Docker on Google Cloud Run. The replica experiments ran as separate processes on one Mac.',
    benchmarks: [
      { script: 'cache', artifact: 'cache-m4-mps', metric: 'Median generation time', change: '78% lower', labels: ['Recompute', 'Reuse KV'], values: [712.72, 158.73], unit: 'ms', workload: 'DistilGPT2, float32, M4 MPS. Ten runs per mode generated 32 tokens after a 192-token prompt, excluding tokenization and HTTP. Output IDs matched.' },
      { script: 'load', artifact: 'load-m4-mps', metric: 'Median SLO goodput', change: 'Fell beyond 12 offered requests/s', labels: ['12 offered/s', '16 offered/s'], values: [10.90, 5.60], unit: 'req/s', workload: 'DistilGPT2, M4 MPS, mixed prompt lengths and Poisson arrivals. Two five-second trials per rate. Goodput counts completions meeting both latency targets (250 ms to first token and 25 ms per output token). Twelve requests/s was the highest tested rate passing the 90% attainment and 5% rejection thresholds.' },
      { script: 'routing', artifact: 'routing-m4-cpu', metric: 'Median trial p95 time to first token', change: '72.8% lower', labels: ['Round robin', 'Least load'], values: [158.12, 42.97], unit: 'ms', workload: 'Two DistilGPT2 CPU replicas on one M4. Each policy ran two six-second trials at three requests/s, with three extra long requests sent directly to one replica. The result measures routing under deliberately uneven contention.' },
    ],
    limitation: 'On a single 16-input, 32-output request, synchronous Hugging Face generation finished in 115 ms versus 162 ms for my dense engine on M4 MPS. Streaming and cancellation require coordination at each token. The paged cache uses PyTorch gathers. A fused PagedAttention kernel and multi-node performance remain untested.',
    next: 'Profile the page gathers on NVIDIA hardware before deciding whether a specialized kernel is worthwhile.',
  },
  plysense: {
    architecture: 'When you play against PlySense, the React board sends your moves to my Java engine through Spring Boot. For game review, I wanted a second opinion. Stockfish runs in a Web Worker in your browser and I save its evaluations in IndexedDB.',
    reasoning: 'I tried splitting the deeper searches between two workers. Replaying the same searches for a 75-move game took about four seconds instead of eight. But across the three games, the recommended move changed 12 times per run. That could change the very move I’d ask you to practice, so I kept one worker.',
    limitation: 'I measured the Java engine against the corrected baseline on my machine. The API numbers don’t tell me how much traffic the live site can handle. And the worker experiment timed a replay of Stockfish searches, not a full game review.',
    next: 'I’d like to go back to the positions where the two workers disagreed and see how often that would actually change which mistakes show up in practice.',
  },
  campusai: { next: "Expand the labeled query set and evaluate whether answers cite the right passages.", reasoning: "Scoring fewer candidates saves time, but a relevant passage dropped before reranking cannot be recovered.", architecture: 'CampusAI indexes course PDFs in PostgreSQL with pgvector. It combines keyword and vector search results, reranks the most promising passages and streams an answer with sources.', limitation: 'The retrieval evaluation is limited to 24 labeled queries. The recorded CI and controlled reliability checks do not establish production capacity or answer quality on all documents.' },
  'hotel-management-platform': { next: "Stress-test simultaneous booking attempts for the same room.", reasoning: "The form can flag a conflict with an existing reservation. But if two guests check the same dates at the same time, both might see an available room. I run the overlap check and the reservation write in one serializable transaction.", architecture: 'The React Native app calls an Express API that manages bookings in PostgreSQL through Prisma. JWT authorization and signature-verified Stripe webhooks support the workflow.', limitation: 'Stripe is in test mode. Integration tests support reservation correctness under the tested conditions, not production certification.' },
  ridewise: { next: "Compare prediction errors by neighborhood and time of day.", reasoning: "I held out later rides so the model had to predict future trips using earlier data. A random split would mix those time periods.", architecture: 'The Android app sends a route to a FastAPI service. Separate XGBoost models estimate fares for each provider using historical trips and route data.', limitation: 'Predictions are historical NYC fare estimates, not live Uber or Lyft quotes. Outside the NYC model coverage, routing is available without fare prediction.' },
};
export const screenshots = {
  plysense: [
    { src: '/plysense-review.png', thumbnail: '/thumbs/plysense-review.jpg', width: 1440, height: 1280, alt: 'PlySense reviewing Morphy’s knight sacrifice on b5 in the Opera Game with local Stockfish analysis.' },
    { src: '/plysense-training.png', width: 1440, height: 1889, alt: 'Decision Lab asking for a plan before replaying a position as Black.' },
  ],
  campusai: [
    { src: '/campusai-answer.png', thumbnail: '/thumbs/campusai-answer.jpg', width: 1440, height: 930, alt: 'CampusAI demo with a sample answer comparing breadth-first and depth-first search.' },
    { src: '/campusai-flashcards.png', width: 1440, height: 930, alt: 'A sample flashcard on shortest paths with a reference to page 7 of the course material.' },
  ],
  'llm-inference-engine': [
    { src: '/inference-lab.png', thumbnail: '/thumbs/inference-lab.jpg', width: 1280, height: 1024, alt: 'Inference Lab playground showing a completed generation and timing measurements for that request.' },
    { src: '/inference-performance.png', width: 1280, height: 1024, alt: 'Performance Lab showing the selected benchmark workload and its archived measurements.' },
  ],
  'hotel-management-platform': [
    { src: '/hotel-rooms.png', thumbnail: '/thumbs/hotel-rooms.jpg', width: 1460, height: 1964, alt: 'Local demo dashboard showing 48 available rooms and two blocked rooms.' },
    { src: '/hotel-conflict.png', width: 952, height: 1372, alt: 'Room 90405 is already booked for March 22–26, blocking March 23–25.' },
    { src: '/hotel-billing.png', width: 1460, height: 1964, alt: 'Simulated bill for room 90405 with a $900 room charge and $130 in services.' },
  ],
  ridewise: [
    { src: '/ridewise-compare.png', thumbnail: '/thumbs/ridewise-compare.jpg', width: 423, height: 900, alt: 'Estimated fares from Times Square to JFK.' },
    { src: '/ridewise-walk.png', width: 429, height: 900, alt: 'Comparing the original pickup with a five-minute walk.' },
  ],
};
