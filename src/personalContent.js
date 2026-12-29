import { streakMilestone, username } from './chessRatings.js';
import { chessSnapshot, campusSnapshot } from './data';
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
    milestone: streakMilestone,
  },
  // Set archivedAt: 'YYYY-MM-DD' on a past interest to move it into the archive.
  interests: [
    {
      title: 'The Flash — Season 4',
      detail: 'I’m hooked on season four of the CW series.',
      url: 'https://tv.apple.com/us/season/season-4/umc.cmc.61jlz7b2cr9jnxndmjqa0wk0k?showId=umc.cmc.2urshcbgirl699xzm1uc6xxb4',
      category: 'Watching',
      image: 'https://is1-ssl.mzstatic.com/image/thumb/Video113/v4/b3/37/fa/b337fad0-614e-6723-9fa5-170fcd36b37a/1271855948-WW-AMP_SF.lsr/480x270.jpg',
      imageAlt: 'Grant Gustin as Barry Allen in The Flash',
      imageCredit: '© Warner Bros. · Season artwork via Apple TV',
    },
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
    architecture: 'Transformers provides pretrained weights and tokenizers. I wrote the autoregressive loop, the request scheduler and a SmolLM2 forward path. The public Cloud Run demo serves DistilGPT2 on CPU. I tested multiple replicas as separate processes on one Mac',
    benchmarks: [
      { script: 'cache', artifact: 'cache-m4-mps', metric: 'Median generation time', change: '78% lower', labels: ['Recompute', 'Reuse KV'], values: [712.72, 158.73], unit: 'ms', workload: 'DistilGPT2, float32, M4 MPS. Ten runs per mode generated 32 tokens after a 192-token prompt, excluding tokenization and HTTP. Output IDs matched.' },
      { script: 'load', artifact: 'load-m4-mps', metric: 'Median SLO goodput', change: 'Fell beyond 12 offered requests/s', labels: ['12 offered/s', '16 offered/s'], values: [10.90, 5.60], unit: 'req/s', workload: 'DistilGPT2, M4 MPS, mixed prompt lengths and Poisson arrivals. Two five-second trials per rate. Goodput counts completions meeting both latency targets (250 ms to first token and 25 ms per output token). Twelve requests/s was the highest tested rate passing the 90% attainment and 5% rejection thresholds.' },
      { script: 'routing', artifact: 'routing-m4-cpu', metric: 'Median trial p95 time to first token', change: '72.8% lower', labels: ['Round robin', 'Least load'], values: [158.12, 42.97], unit: 'ms', workload: 'Two DistilGPT2 CPU replicas on one M4. Each policy ran two six-second trials at three requests/s, with three extra long requests sent directly to one replica. The result measures routing under deliberately uneven contention.' },
    ],
    limitation: 'On a single 16-input, 32-output request, synchronous Hugging Face generation finished in 115 ms versus 162 ms for my dense engine on M4 MPS. I checked greedy outputs against reference decoding and tested cancellation, full queues and replica failures. A fused PagedAttention kernel and multi-node performance remain untested.',
    next: 'Profile the page gathers on NVIDIA hardware before deciding whether a specialized kernel is worthwhile.',
  },
  plysense: {
    architecture: 'The restored Vue 3 and Frappe UI board sends moves to Spring Boot. The game service checks legality and admits a bounded search. Inside the engine, bitboards track piece occupancy and reversible moves let the search reuse one position as it explores the tree. Browser Stockfish runs separately for private game review.',
    reasoning: 'I kept one browser review worker. Splitting a replay across workers was faster but changed some recommended moves, which could change the positions selected for practice.',
    comparisons: [{
      title: 'Median depth-4 search time',
      labels: ['Pinned baseline', 'Final · original evaluator', 'Final · tapered evaluator'],
      values: [14.884, 0.422, 0.387], unit: 'ms',
      note: 'Median of three JVM fork medians over the same 32 positions on Apple M4. Baseline c8ee578 versus the final engine includes changes to search, evaluation and execution. Across the corpus, median allocated bytes fell from 2.72 GB to 8.52 kB.',
      source: 'Depth-4 fork CSVs', url: chessSnapshot.replace('/blob/', '/tree/') + '/docs/benchmarks/milestone-m10',
    }],
    limitation: 'The paired tournament compares two internal configurations. It establishes neither an absolute Elo rating nor strength against external engines. The loopback overload test used a single active search and a two-request queue. Sustained deployment capacity is unmeasured.',
    next: 'Compare time to depth and playing strength at longer time controls before changing the single-threaded API default.',
  },
  campusai: {
    architecture: 'The Vue 3 and Frappe UI study workspace connects to an Express API and a FastAPI retrieval service. Each course scopes the passages available to search. PostgreSQL stores text, embeddings and source references so a streamed answer can point back to its PDF.',
    reasoning: 'The public engineering labs replay recorded experiments. In the isolated migration setup, ingestion workers stage new document versions while readers keep querying the last complete version.',
    comparisons: [{
      title: 'Held-out SciFact ranking · nDCG@10',
      labels: ['Tuned BM25', 'Dense MiniLM', 'Weighted fusion', 'Fusion + rerank (10)'],
      values: [0.6677, 0.6451, 0.7080, 0.6843], maximum: 1, digits: 4,
      note: 'Higher scores put human-labeled relevant abstracts nearer the top. Tuning used 200 development queries, followed by 300 held-out queries on CPU. Reranking ten candidates raised p95 latency from 13.63 to 194.95 ms. These in-memory timings exclude database access and generation.',
      source: 'Ranking trials', url: campusSnapshot + '/benchmarks/eval_m3/retrieval_optimization_report.json',
    }, {
      title: 'Vector index lookup · p95 latency',
      labels: ['Exact scan', 'HNSW · ef 20', 'IVFFlat · 10 probes'],
      values: [1.834, 0.224, 0.152], unit: 'ms',
      note: 'On 17,135 real SciFact chunks and 300 queries, HNSW recovered 95.33% of the exact top ten neighbors. IVFFlat was faster at ten probes but recovered 88.53%. This measures index agreement. SciFact relevance labels are used only in the ranking evaluation above.',
      source: 'pgvector trials and query plans', url: campusSnapshot + '/benchmarks/eval_m4_semantic/pgvector_semantic_report.json',
    }],
    limitation: 'The queue crash test used synthetic jobs without PDF extraction or model inference. Distributed workers ran on one machine. Durable queue mode, lifecycle migrations and database-enforced tenant isolation are opt-in backend configurations. Their public deployment status is unverified. SciFact passage rankings do not measure generated answer quality.',
    next: 'Evaluate whether answers cite the right passages on independently labeled course material.',
  },
  'hotel-management-platform': { next: "Stress-test simultaneous booking attempts for the same room.", reasoning: "The form can flag a conflict with an existing reservation. But if two guests check the same dates at the same time, both might see an available room. I run the overlap check and the reservation write in one serializable transaction.", architecture: 'The React Native app calls an Express API that manages bookings in PostgreSQL through Prisma. JWT authorization and signature-verified Stripe webhooks support the workflow.', limitation: 'Stripe is in test mode. Integration tests support reservation correctness under the tested conditions, not production certification.' },
  ridewise: { next: "Compare prediction errors by neighborhood and time of day.", reasoning: "I held out later rides so the model had to predict future trips using earlier data. A random split would mix those time periods.", architecture: 'The Android app sends a route to a FastAPI service. Separate XGBoost models estimate fares for each provider using historical trips and route data.', limitation: 'Predictions are historical NYC fare estimates, not live Uber or Lyft quotes. Outside the NYC model coverage, routing is available without fare prediction.' },
};
export const screenshots = {
  plysense: [
    { src: '/ply-board.png', thumbnail: '/thumbs/ply-board.jpg', width: 1360, height: 960, alt: 'PlySense bitboard inspector showing board occupancy alongside its binary representation.' },
    { src: '/ply-search.png', width: 1360, height: 960, alt: 'The search lab steps through alpha-beta pruning on an illustrative game tree.' },
  ],
  campusai: [
    { src: '/campus-index.png', thumbnail: '/thumbs/campus-index.jpg', width: 1360, height: 960, alt: 'CampusAI comparing index latency and neighbor recall for recorded SciFact vector searches.' },
    { src: '/campus-ranking.png', width: 1360, height: 960, alt: 'The retrieval lab compares keyword and dense rankings for a synthetic course question.' },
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
