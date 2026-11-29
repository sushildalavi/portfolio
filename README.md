# sushildalavi.dev

My portfolio, built with React, TypeScript, Vite, GSAP and Three.js.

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
| Name, location, links, education | `src/data/profile.ts` |
| Experience, projects, publications, tech stack | `src/data/` |
| Landing headline | `src/components/Landing.tsx` |
| Skill cards | `src/components/WhatIDo.tsx` |
| Accent and background colours | `src/index.css` |
| Character colours | `src/components/Character/utils/character.ts` |
| Shirt, glasses, desk | `jersey.ts`, `glasses.ts` and `desk.ts` beside it |
| Character model | `node scripts/pack-model.mjs model.glb` |

## Credits

The design, animation code and 3D model come from
[MoncyDev's portfolio](https://github.com/MoncyDev/portfolio-website).
The Geist font is licensed under the SIL Open Font License (`public/fonts/OFL.txt`).
Real Madrid and Apple marks belong to their owners and appear as personal
touches, with no affiliation.
