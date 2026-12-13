import { getStore } from '@netlify/blobs';
import { readRatings } from '../lib/chess.mjs';

export default async () => {
  const snapshot = await readRatings(getStore('chess-ratings'));
  return Response.json(snapshot, {
    headers: { 'Cache-Control': 'public, max-age=300, s-maxage=900' },
  });
};
