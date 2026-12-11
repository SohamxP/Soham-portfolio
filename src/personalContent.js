import { candidatesArticle } from './articles/candidates';

export const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const projectPath = p => '/work/' + slug(p.name);
export const articlePath = a => '/writing/' + a.slug;
// Edit this file to update personal interests and add approved writing.
// No account credentials, fabricated listening activity, or placeholder usernames.
export const personal = {
  // Set to an empty string to hide the status.
  status: 'Working on this website and following the World Chess Championship.',
  // Add links you genuinely want to share; the section is hidden while empty.
  finds: [], // { title, url, category, note, date: 'YYYY-MM-DD' }
  chess: {
    username: 'ReheSoham',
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
      { title: 'Inaam', artist: 'Jasleen Royal x Badshah', url: 'https://www.youtube.com/watch?v=6CXKtmRjOto' },
      { title: 'Zaalim', artist: 'OG Tehran', url: 'https://www.youtube.com/watch?v=doq3q8symSI' },
      { title: 'Rakhlo Tum Chupaake', artist: 'Arpit Bala & Adil', url: 'https://www.youtube.com/watch?v=slN2QlYr_-c' },
    ],
    playlist: '',
  },
};

// Drafts can be reviewed on localhost, but never enter production listings.
export const articles = [candidatesArticle];
export const publishedArticles = articles.filter(a =>
  (a.draft === false || (import.meta.env.DEV && a.draft === true)) && a.title && a.summary && a.slug &&
  Array.isArray(a.sections) && a.sections.length > 0
);
export const caseDetails = {
  plysense: { architecture: 'React / TypeScript interface → Spring Boot API → custom Java search engine. Browser-local Stockfish WebAssembly, Web Workers and IndexedDB support analysis and practice.', limitation: 'The search benchmark covers three positions at depth 2. It does not establish deeper-search performance or an increase in player rating. Browser-local analysis is not cross-device synchronization.' },
  campusai: { architecture: 'Document ingestion → embeddings → PostgreSQL / pgvector hybrid retrieval → reciprocal rank fusion → cross-encoder reranking → streamed LLM response.', limitation: 'The retrieval evaluation is limited to 24 labeled queries. The recorded CI and controlled reliability checks do not establish production capacity or answer quality on all documents.' },
  'hotel-management-platform': { architecture: 'React Native client → Express REST API → service and repository layers → Prisma / PostgreSQL. JWT authorization and signature-verified Stripe webhooks support the workflow.', limitation: 'Stripe is in test mode. Integration tests support reservation correctness under the tested conditions, not production certification.' },
  ridewise: { architecture: 'Android client → FastAPI service → provider-specific XGBoost models, historical trip features and route/traffic data.', limitation: 'Predictions are historical NYC fare estimates, not live Uber or Lyft quotes. Outside the NYC model coverage, routing is available without fare prediction.' },
};
// Add actual project screenshots when ready. No galleries are shown while empty.
export const screenshots = {};
