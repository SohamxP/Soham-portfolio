export const username = 'ReheSoham';

// The app streak includes puzzle activity as well as completed games.
export const streakMilestone = { days: 229, asOf: 'Dec 22, 2026' };

// Used in pre-rendered HTML, offline, and before the first scheduled run.
export const fallbackRatings = {
  asOf: '2026-12-13',
  ratings: { Rapid: 1935, Blitz: 1680, Bullet: 1892 },
};

export function isSnapshot(value) {
  return typeof value?.asOf === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.asOf)
    && Number.isFinite(Date.parse(value.asOf))
    && Object.keys(fallbackRatings.ratings).every(label => {
      const rating = value.ratings?.[label];
      return Number.isInteger(rating) && rating > 0;
    });
}
