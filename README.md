# sushildalavi.dev

Personal portfolio built with React, TypeScript, Vite, GSAP and Three.js.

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
| Experience, projects, publications | `src/data/` |
| Landing headline | `src/components/Landing.tsx` |
| Skill cards | `src/components/WhatIDo.tsx` |
| Character colors | `src/components/Character/utils/character.ts` |
| Character model | `node scripts/pack-model.mjs model.glb` |
| Tech stack logos | `public/images/` and `src/components/TechStack.tsx` |

## Performance notes

- Both 3D scenes stop drawing when off screen.
- The tech stack code loads after the page has settled, and only on desktop.
- Spheres use the small simulation in `src/components/utils/spherePhysics.ts`.
- Judge smoothness on the production build, with the computer charging.

## Credits

The design, animation code and 3D model come from
[MoncyDev's portfolio](https://github.com/MoncyDev/portfolio-website).
The Geist font is licensed under the SIL Open Font License (`public/fonts/OFL.txt`).
