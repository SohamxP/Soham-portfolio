# Personal website V2 — preview branch

Run `npm ci` then `npm run dev`. Open the URL Vite prints (usually http://localhost:5173).
Test `npm run lint` and `npm run build` before merging. Direct routes work with Vite's SPA fallback; the Netlify redirect configuration also includes a fallback.

- Existing theme, profile photo, resume, education, experience and project data are retained.
- Main navigation: Home, Work, Writing, Now, About. Project details and articles have direct URLs.
- Three short article drafts are for Soham's review, not approved copy.
- Edit `src/personalContent.js` for actual music selections, chess username, and article content. No private watch history is collected. Music is curated YouTube links, not live listening.
- RideWise uses its real repository screenshots. PlySense, CampusAI and Hotel Management need genuine screenshots; add them to public and map them in personalContent.js.
- No colophon. No new dependencies. Main is not modified.
