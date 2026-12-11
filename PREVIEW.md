# Personal website V2 — preview branch

Run `npm ci` then `npm run dev`. Open the URL Vite prints (usually http://localhost:5173).
Test `npm run lint` and `npm run build` before merging.

## Updating personal content

Edit `src/personalContent.js`:
- Status: edit `personal.status` for the short homepage update; use an empty string to hide it.
- Music: add a new current track at the start of `personal.music.tracks` with title, artist and YouTube URL. Set `archivedAt: 'YYYY-MM-DD'` on an old track instead of deleting it. The record collection derives thumbnails automatically; optional `image` overrides them. All-time favorites use the same song shape in `personal.music.favorites`.
- Worth a Look: add `{ title, url, category, note, date: 'YYYY-MM-DD' }` objects to `personal.finds`; note, category and date are optional. The section stays hidden until there is a real link.
- Chess: update `personal.chess.username` if needed. The public API provides avatar and available rapid/blitz/bullet ratings, fetched sequentially with a 12-hour browser cache and fallback. The 217-day streak remains a dated historical milestone. If API requests fail, last cached ratings are shown if available; otherwise the basic profile remains. No automatic streak counter. The site footer carries the Chess.com non-affiliation notice.
- Interests: edit `personal.interests` to change the Currently hooked on section. It is separate from the chess profile and can include any topic, not only chess. The optional `image`, `imageAlt`, `imageCredit`, and `imageSource` fields control the picture. Add journal entries to the interest's `updates` array. Home automatically shows the newest short excerpt; Lately shows all entries in reverse date order. Empty updates are hidden. To archive an interest, add `archivedAt: 'YYYY-MM-DD'` without deleting it; its full commentary remains accessible in the archive. The archive appears only when it contains real past items.
- Writing: add your own article to `articles` using the shape below. Production navigation, homepage section, search results and article routes only expose published articles. Local Vite development mode also shows drafts for review.
- Screenshots: empty for now. Add real images later using the `screenshots` mapping keyed by project slug.

```js
{
  slug: 'my-first-article',
  title: 'My first article',
  category: 'Engineering',
  summary: 'A short description.',
  draft: false,
  project: 'plysense', // optional related project slug
  sections: [{ title: 'Introduction', paragraphs: ['Your own text.'] }],
}
```

## Example journal entry

Inside the championship object's `updates` array, add an entry using your own words:

```js
{
  date: '2026-12-10',
  title: 'Game 13', // optional
  summary: 'Your short take for the homepage.', // optional; otherwise excerpted
  text: 'Your complete thoughts for the Lately page.',
},
```

This is an example only; no sample opinion is published. Save the file for local preview and commit/deploy when ready. The `/now` path remains compatible; navigation points to `/lately`. The thumbnail images are externally hosted by YouTube and fall back to text if unavailable.

No colophon, music tracking API or new dependencies. Review locally and run the build before merging or deploying.

## Local article preview

The first article is in `src/articles/candidates.js`. It has `draft: true`, so `npm run dev` exposes Writing, its Home card, and `/writing/rise-of-indian-chess` only on the development server. A production build omits the article from routes, listings and search. After approval, set `draft: false` and merge to publish. The article uses credited Wikimedia Commons photographs and click-to-play YouTube embeds. Images and videos are remote; captions and links remain accessible if loading fails.
