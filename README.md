# sohampanchal.dev

My personal website for projects, writing, music and chess. Built with React 19 and Vite. The build uses Frappe UI’s light and dark design tokens with native React controls and a locally served Inter font. Netlify serves the static pages and refreshes the chess ratings daily using scheduled functions and Netlify Blobs.

## Run locally

Use Node 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Cmd/Ctrl+K opens search. The theme preference is stored in the browser.

## Content and routes

- `src/data.js` holds experience, education, skills and projects. The numeric `featured` field selects and orders Home projects. Work shows the full list.
- `src/personalContent.js` holds case study details, screenshots, published writing, music and interests. The dated chess milestone lives in `src/chessRatings.js`.
- `src/App.jsx` handles paths, search and theme controls. `src/PersonalPages.jsx` renders articles, case studies and personal sections.
- `src/render.jsx` lists the public routes and metadata. The build runs `scripts/prerender.mjs` after the Vite client build to generate HTML, a sitemap and a 404 page. React hydrates those pages in the browser.
- `public/` contains local images, the favicon, robots.txt and the one-page résumé at `/resume.pdf`.

See [preview notes](PREVIEW.md) for content editing and verification. See the [engineering evidence manifest](docs/evidence.md) for inspected revisions, workload definitions and the distinction between archived experiments and live demos. The portfolio serves static screenshots and links to the demo without contacting the model.
