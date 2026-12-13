import { candidatesArticle } from './articles/candidates';

export const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const projectPath = p => '/work/' + slug(p.name);
export const articlePath = a => '/writing/' + a.slug;
// Edit this file to update personal interests and add approved writing.
// No account credentials, fabricated listening activity, or placeholder usernames.
export const personal = {
  building: {
    note: 'I’m working on optimizing PlySense so the chess engine can find moves faster. I’m also constantly updating this website.',
    url: '/work/plysense',
    label: 'Explore PlySense',
  },
  // Add links you genuinely want to share; the section is hidden while empty.
  finds: [], // { title, url, category, note, date: 'YYYY-MM-DD' }
  chess: {
    username: 'ReheSoham',
    snapshot: {
      asOf: 'Dec 12, 2026',
      ratings: { Rapid: 1935, Blitz: 1687, Bullet: 1892 },
    },
    // Historical milestone, not a current streak counter.
    milestone: { days: 219, asOf: 'Dec 12, 2026' },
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
export const articles = [candidatesArticle, ...drafts];
export const publishedArticles = articles.filter(a =>
  (a.draft === false || (import.meta.env.DEV && a.draft === true)) && a.title && a.summary && a.slug &&
  Array.isArray(a.sections) && a.sections.length > 0
);
export const caseDetails = {
  'llm-inference-engine': {
    architecture: 'How can one model handle several prompts without making every short request wait for the longest one? Transformers provides the tokenizer, pretrained weights, attention and KV tensors. I wrote the decoding loop, queue, batching and cancellation logic, and the FastAPI streaming interface.',
    measurement: 'Throughput peaked at four requests in my loopback HTTP test. With eight requests, half had to wait. Median throughput fell from 613 to 448 tokens/s and p95 time to first token rose from 20 to 475 ms across ten bursts per setting.',
    benchmarks: [
      ['cache', 'KV cache off → on', '730.40 ms', '159.26 ms', '10 paired runs · 192 in, 32 out'],
      ['batch', 'Serial → batch of 4', '201 tok/s', '603 tok/s', '6 runs per mode · up to 32 out each'],
      ['continuous', 'Wait → refill slots', '371 ms', '134 ms', '6 runs per policy · 8 mixed lengths'],
      ['prefix', 'Disabled → warm prefix', '42.51 ms', '6.94 ms', '9 runs · 768 shared tokens'],
    ],
    limitation: 'One process serves one dense GPT-2 model with a 1,024-token context. A full queue returns HTTP 503. The prefix cache is shared across clients, and the server has no authentication or per-client rate limits. I keep it local.',
    next: 'I’d measure the gaps between streamed tokens when long prompts arrive, then test whether splitting prefill into smaller chunks helps.',
  },
  plysense: { next: "Compare deeper searches on a wider set of positions.", reasoning: "I wrote the Java engine to experiment with search. For reviewing mistakes I wanted an independent evaluator, so Stockfish runs in the browser.", architecture: 'The React board sends moves to a Spring Boot API backed by my Java search engine. Browser-local Stockfish WebAssembly, Web Workers and IndexedDB support analysis and practice.', limitation: 'The search benchmark covers three positions at depth 2. It does not establish deeper-search performance or an increase in player rating. Browser-local analysis is not cross-device synchronization.' },
  campusai: { next: "Expand the labeled query set and evaluate whether answers cite the right passages.", reasoning: "Scoring fewer candidates saves time, but a relevant passage dropped before reranking cannot be recovered.", architecture: 'CampusAI indexes course PDFs in PostgreSQL with pgvector. It combines keyword and vector search results, reranks the most promising passages and streams an answer with sources.', limitation: 'The retrieval evaluation is limited to 24 labeled queries. The recorded CI and controlled reliability checks do not establish production capacity or answer quality on all documents.' },
  'hotel-management-platform': { next: "Stress-test simultaneous booking attempts for the same room.", reasoning: "If one guest books June 3–6 and another asks for June 5–7, both requests might initially see an empty room. The overlap check and reservation write belong in one serializable transaction.", architecture: 'The React Native app calls an Express API that manages bookings in PostgreSQL through Prisma. JWT authorization and signature-verified Stripe webhooks support the workflow.', limitation: 'Stripe is in test mode. Integration tests support reservation correctness under the tested conditions, not production certification.' },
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
    { src: '/inference-lab.png', thumbnail: '/thumbs/inference-lab.jpg', width: 1250, height: 810, alt: 'Inference Lab streaming a 32-token completion with first-token latency and throughput.' },
    { src: '/inference-cache.png', width: 1250, height: 810, alt: 'Repeating the prompt produced one cache hit and reused 64 tokens.' },
  ],
  ridewise: [
    { src: '/ridewise-compare.png', thumbnail: '/thumbs/ridewise-compare.jpg', width: 423, height: 900, alt: 'Estimated fares from Times Square to JFK.' },
    { src: '/ridewise-walk.png', width: 429, height: 900, alt: 'Comparing the original pickup with a five-minute walk.' },
  ],
};
