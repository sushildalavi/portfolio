# sushildalavi.dev

My portfolio, built with React, TypeScript and Vite.

```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # lint, type-check and build
npm run preview  # serve the production build
```

Pushing to `main` lints, builds and deploys to GitHub Pages.

## Editing

| What | Where |
|---|---|
| Name, location, links, education, About text | `src/data/profile.ts` |
| Experience, publications, tech stack | `src/data/` |
| Projects and their case studies | `src/data/projects.ts` |
| Resume versions (SWE, AI SWE, Applied AI): PDF, headline, intro, featured projects | `src/data/roles.ts`, PDFs in `public/` |
| Colours, type and spacing | `src/index.css` |

`?role=swe`, `?role=ai-swe` or `?role=applied-ai` opens a version directly.
Each project with a `caseStudy` gets its own page at `/projects/<slug>/`,
written as a separate HTML file at build time (see `vite.config.ts`).

## Credits

The Geist font is licensed under the SIL Open Font License (`public/fonts/OFL.txt`).
