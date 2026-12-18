# Demandora — Corporate Website

Single-page marketing site for Demandora, a U.S. performance marketing and consumer lead generation company.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide icons

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server at http://localhost:3000 |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | Generate route types and run `tsc --noEmit` |
| `npm run lint` | ESLint |

## Structure

```
src/
  app/                 layout, home page, /privacy, /terms, globals.css (design tokens)
  components/          one file per page section (Hero, About, Services, …)
    hero/ services/ media/ leads/ contact/ legal/   section-specific sub-components
    ui/                shared primitives (Container, Reveal, ButtonLink, Logo, SampleTag…)
  lib/                 site constants (nav, contact details) and SVG chart helpers
```

Sections are Server Components; only interactive pieces (navbar, dashboards, contact form, reveal animations) are Client Components. Motion respects `prefers-reduced-motion`.

## Notes

- All dashboard figures are illustrative and labeled **Sample data**.
- Contact details in `src/lib/site.ts` are placeholders — replace before launch.
- The contact form is front-end only (validation + demo success state); no data is sent.
