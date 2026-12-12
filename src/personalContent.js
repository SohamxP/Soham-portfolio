import { candidatesArticle } from './articles/candidates';

export const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const projectPath = p => '/work/' + slug(p.name);
export const articlePath = a => '/writing/' + a.slug;
// Edit this file to update personal interests and add approved writing.
// No account credentials, fabricated listening activity, or placeholder usernames.
export const personal = {
  // Set to an empty string to hide the status.
  status: 'Exploring how to serve a language model on my laptop.',
  // Add links you genuinely want to share; the section is hidden while empty.
  finds: [], // { title, url, category, note, date: 'YYYY-MM-DD' }
  chess: {
    username: 'ReheSoham',
    snapshot: {
      asOf: 'Dec 11, 2026',
      ratings: { Rapid: 1935, Blitz: 1687, Bullet: 1857 },
    },
    // Historical milestone, not a current streak counter.
    milestone: { days: 217, asOf: 'Dec 10, 2026' },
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
      // Add your own dated thoughts here. Newest entries appear first.
      updates: [],
    },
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
    flow: ['HTTP request', 'Validate and tokenize', 'FIFO queue · 16 waiting', 'Scheduler · 4 active', 'Model prefill and decode', 'Stream tokens'],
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
  plysense: { next: "Compare deeper searches on a wider set of positions.", reasoning: "I wrote the Java engine to experiment with search. For reviewing mistakes I wanted an independent evaluator, so Stockfish runs in the browser.", architecture: 'React / TypeScript interface → Spring Boot API → custom Java search engine. Browser-local Stockfish WebAssembly, Web Workers and IndexedDB support analysis and practice.', limitation: 'The search benchmark covers three positions at depth 2. It does not establish deeper-search performance or an increase in player rating. Browser-local analysis is not cross-device synchronization.' },
  campusai: { next: "Expand the labeled query set and evaluate whether answers cite the right passages.", reasoning: "Scoring fewer candidates saves time, but a relevant passage dropped before reranking cannot be recovered.", architecture: 'Document ingestion → embeddings → PostgreSQL / pgvector hybrid retrieval → reciprocal rank fusion → cross-encoder reranking → streamed LLM response.', limitation: 'The retrieval evaluation is limited to 24 labeled queries. The recorded CI and controlled reliability checks do not establish production capacity or answer quality on all documents.' },
  'hotel-management-platform': { next: "Stress-test simultaneous booking attempts for the same room.", reasoning: "If one guest books June 3–6 and another asks for June 5–7, both requests might initially see an empty room. The overlap check and reservation write belong in one serializable transaction.", architecture: 'React Native client → Express REST API → service and repository layers → Prisma / PostgreSQL. JWT authorization and signature-verified Stripe webhooks support the workflow.', limitation: 'Stripe is in test mode. Integration tests support reservation correctness under the tested conditions, not production certification.' },
  ridewise: { next: "Compare prediction errors by neighborhood and time of day.", reasoning: "I held out later rides so the model had to predict future trips using earlier data. A random split would mix those time periods.", architecture: 'Android client → FastAPI service → provider-specific XGBoost models, historical trip features and route/traffic data.', limitation: 'Predictions are historical NYC fare estimates, not live Uber or Lyft quotes. Outside the NYC model coverage, routing is available without fare prediction.' },
};
export const screenshots = {
  'llm-inference-engine': [
    { src: '/inference-lab.png', alt: 'Inference Lab streaming a 32-token completion with first-token latency and throughput.' },
    { src: '/inference-cache.png', alt: 'Repeating the prompt produced one cache hit and reused 64 tokens.' },
  ],
  ridewise: [
    { src: '/ridewise-compare.png', alt: 'Estimated fares from Times Square to JFK.' },
    { src: '/ridewise-walk.png', alt: 'Comparing the original pickup with a five-minute walk.' },
  ],
};
