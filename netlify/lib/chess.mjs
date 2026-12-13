import { fallbackRatings, isSnapshot, username } from '../../src/chessRatings.js';

export async function refreshRatings(store, request = fetch) {
  const response = await request('https://api.chess.com/pub/player/' + username.toLowerCase() + '/stats', {
    headers: { 'User-Agent': 'SohamPanchalPortfolio/1.0 (https://sohampanchal.dev)' },
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error('Chess.com returned HTTP ' + response.status);
  const stats = await response.json();
  const snapshot = {
    asOf: new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(new Date()),
    ratings: {
      Rapid: stats.chess_rapid?.last?.rating,
      Blitz: stats.chess_blitz?.last?.rating,
      Bullet: stats.chess_bullet?.last?.rating,
    },
  };
  if (!isSnapshot(snapshot)) throw new Error('Incomplete Chess.com ratings');
  await store.setJSON(username, snapshot);
}

export async function readRatings(store) {
  const saved = await store.get(username, { type: 'json' });
  return isSnapshot(saved) && saved.asOf >= fallbackRatings.asOf ? saved : fallbackRatings;
}
