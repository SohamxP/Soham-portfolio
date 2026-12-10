# Personal website V2 — preview branch

Run `npm ci` then `npm run dev`. Open the URL Vite prints (usually http://localhost:5173).
Test `npm run lint` and `npm run build` before merging.

## Updating personal content

Edit `src/personalContent.js`:
- Music: replace the first entry in `personal.music.tracks` with a song title, artist and normal YouTube URL. Vite reloads when saved. The official video thumbnail is derived automatically. Add optional all-time favorites to `personal.music.favorites` using the same shape; an optional `image` overrides the thumbnail.
- Chess: update `personal.chess.username` if needed. The 217-day streak is a dated historical milestone shown on Home and Lately, not a live statistic. No automatic counter is used.
- Interests: edit `personal.interests` to change the Currently hooked on section. It is separate from the chess profile and can include any topic, not only chess. The optional `image`, `imageAlt`, `imageCredit`, and `imageSource` fields control the picture. Add journal entries to the interest's `updates` array. Home automatically shows the newest short excerpt; Lately shows all entries in reverse date order. Empty updates are hidden.
- Writing: add your own article to `articles` using the shape below. The navigation, homepage section, search results and article routes only expose published articles. Nothing is shown while there are none.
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

No colophon, music tracking API or new dependencies. Main is not modified.
