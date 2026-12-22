# Editing and previewing the site

Run `npm run dev` for live edits. Check the current branch and local changes before making a release.

## Personal updates

Edit `personal` in `src/personalContent.js`. Set `building` to null to hide the Building note. Add a song with title, artist and YouTube URL to tracks or favorites. Set `archivedAt` to a date in YYYY-MM-DD format to archive a track or interest. The finds section appears only when populated. Update the streak and its date manually in `streakMilestone` in `src/chessRatings.js`.

## Chess ratings

The published Netlify site checks Chess.com at 12:17 UTC daily. The scheduled function saves all three ratings together in Netlify Blobs only after a successful response. Home and Lately read that snapshot on load and hourly while open. Keep the Chess.com non-affiliation statement in the footer on both pages.

The Vite dev server and initial HTML use `fallbackRatings` from `src/chessRatings.js`. Update that snapshot and its date together if changing the fallback. The Netlify deploy preview can read the shared store but does not run the scheduled job. After publishing, check the update-chess-ratings function log and `/.netlify/functions/chess-ratings` after the first scheduled run.

## Writing

Create a default export in `src/drafts/my-note.js` with the article fields used in `src/articles/candidates.js` and set `draft: true`. The development server loads this ignored directory. Keep sensitive material out of the workspace and off public development servers.

For publication, move the approved article into `src/articles/`, set `draft: false` and add its import to the articles array in `src/personalContent.js`. Keep slugs stable. Check media sources, author credits and licenses. A static import can include text in the bundle even when the article is filtered from listings.

## Verification

```sh
npm run lint
npm run build
npm test
npm run preview
```

Local tests use installed Google Chrome. CI installs Playwright Chromium and adds a draft fixture before building. The tests check initial HTML, internal links, mobile navigation, keyboard search, dark mode, overflow, axe results and draft exclusion. External requests are blocked in the browser suite. Check outside links, video playback, logos and demos separately with a clean browser session.

Preview the generated pages and PDF, including direct project URLs, the chess essay, the /now redirect and a missing route. Netlify should publish `dist` with the redirects in `netlify.toml`. Verify HTTPS and canonical URLs on the deployed domain after release.
