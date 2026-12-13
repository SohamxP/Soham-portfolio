import { getStore } from '@netlify/blobs';
import { refreshRatings } from '../lib/chess.mjs';

// Runs once a day on the published site. Visitors never trigger upstream calls.
export const config = { schedule: '17 12 * * *' };

export default async () => {
  await refreshRatings(getStore('chess-ratings'));
};
