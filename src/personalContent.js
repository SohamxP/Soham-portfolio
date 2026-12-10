export const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const projectPath = p => '/work/' + slug(p.name);
export const articlePath = a => '/writing/' + a.slug;
// Edit this file to update personal interests and add approved writing.
// No account credentials, fabricated listening activity, or placeholder usernames.
export const personal = {
  chess: {
    username: '',
    following: 'Chess tournament streams',
    note: '',
  },
  music: {
    // A normal YouTube video URL or playlist URL works. Nothing is auto-played.
    tracks: [], // { title: '...', artist: '...', url: 'https://www.youtube.com/watch?v=...' }
    playlist: '',
  },
};

// Drafts appear in the local redesign preview only; review before publishing.
export const articles = [
  {
    slug: 'chess-engine-search-optimization', category: 'Engineering', draft: true,
    title: 'Making a Chess Engine Faster Without Changing Its Decisions',
    summary: 'Removing redundant legal-move generation and checking that the engine still makes the same decisions.',
    project: 'plysense',
    sections: [
      { title: 'The problem', paragraphs: ['PlySense uses a custom Java engine. During search, legal moves were generated redundantly. Removing repeated work is an optimization that does not require changing the search heuristics.'] },
      { title: 'Measuring the change', paragraphs: ['The documented benchmark compares three depth-2 positions using seven measured runs per position. Median search latency fell by 24–29%, while moves, evaluation scores and search statistics remained identical.'] },
      { title: 'What this proves — and what it does not', paragraphs: ['The measurements support an improvement for the tested positions and depth. They are not evidence of the same speedup at every depth, nor of improved playing strength. Correctness checks matter just as much as timing.'] },
    ],
  },
  {
    slug: 'rag-retrieval-latency', category: 'Engineering', draft: true,
    title: 'When More Is Not Better: Optimizing RAG Retrieval',
    summary: 'What happened when CampusAI cut the number of reranking candidates in half.',
    project: 'campusai',
    sections: [
      { title: 'The problem', paragraphs: ['CampusAI combines semantic and keyword retrieval, reciprocal rank fusion and cross-encoder reranking. Reranking can improve candidate ordering, but scoring more candidates also has a computational cost.'] },
      { title: 'The experiment', paragraphs: ['The documented comparison reduced the reranking candidate pool from 20 to 10. Median retrieval latency decreased from 99.2 ms to 56.4 ms, while Recall@5 remained 100% across 24 labeled queries.'] },
      { title: 'The limitation', paragraphs: ['This is a controlled retrieval benchmark, not an end-to-end response-latency result. A smaller candidate pool could miss relevant passages on other collections. A broader evaluation would be needed before generalizing the result.'] },
    ],
  },
  {
    slug: 'preventing-double-bookings', category: 'Engineering', draft: true,
    title: 'What Happens When Two Guests Book the Same Room?',
    summary: 'Reservation overlap, race conditions, and the role of database transactions.',
    project: 'hotel-management-platform',
    sections: [
      { title: 'The problem', paragraphs: ['Two concurrent requests may both observe an available room before either writes a reservation. A check performed separately from the write cannot guarantee correctness.'] },
      { title: 'The booking rule', paragraphs: ['Two half-open intervals overlap when the existing check-in is before the requested checkout and the existing checkout is after the requested check-in. Back-to-back reservations are allowed.'], code: 'existingCheckIn < requestedCheckOut\n&& existingCheckOut > requestedCheckIn' },
      { title: 'The transaction boundary', paragraphs: ['The hotel management project uses serializable PostgreSQL transactions and overlap detection. The availability check and booking write belong in the same transaction. Serialization conflicts must be handled, rather than treating a failed transaction as a successful booking. The project documents integration checks for conflicts and rollback.'] },
    ],
  },
];
export const caseDetails = {
  plysense: { architecture: 'React / TypeScript interface → Spring Boot API → custom Java search engine. Browser-local Stockfish WebAssembly, Web Workers and IndexedDB support analysis and practice.', limitation: 'The search benchmark covers three positions at depth 2. It does not establish deeper-search performance or an increase in player rating. Browser-local analysis is not cross-device synchronization.' },
  campusai: { architecture: 'Document ingestion → embeddings → PostgreSQL / pgvector hybrid retrieval → reciprocal rank fusion → cross-encoder reranking → streamed LLM response.', limitation: 'The retrieval evaluation is limited to 24 labeled queries. The recorded CI and controlled reliability checks do not establish production capacity or answer quality on all documents.' },
  'hotel-management-platform': { architecture: 'React Native client → Express REST API → service and repository layers → Prisma / PostgreSQL. JWT authorization and signature-verified Stripe webhooks support the workflow.', limitation: 'Stripe is in test mode. Integration tests support reservation correctness under the tested conditions, not production certification.' },
  ridewise: { architecture: 'Android client → FastAPI service → provider-specific XGBoost models, historical trip features and route/traffic data.', limitation: 'Predictions are historical NYC fare estimates, not live Uber or Lyft quotes. Outside the NYC model coverage, routing is available without fare prediction.' },
};
const ridewiseBase = 'https://raw.githubusercontent.com/SohamxP/RideWise/main/screenshots/';
export const screenshots = {
  ridewise: [
    { src: ridewiseBase + 'Compare%20Rides%20-%20NYC.png', alt: 'RideWise comparing predicted fares in NYC' },
    { src: ridewiseBase + 'Wait%20And%20Save.png', alt: 'RideWise departure-time recommendations' },
    { src: ridewiseBase + 'Walk%20Nearby.png', alt: 'RideWise alternative pickup recommendations' },
  ],
};
