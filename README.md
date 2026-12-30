# Ferta Junindi — Portfolio

Personal portfolio of **Ferta Junindi**, systems engineer and fullstack developer based in Aceh, Indonesia.

The site is a dark, dashboard-style index of selected systems, collaborations, achievements, and experiments. Content lives in typed data files, so updating the portfolio is mostly editing data, not components.

## Highlights

- **Tampah** — offline-first point of sale for vegetable shops in Meulaboh, live as a PWA with its own API and landing page.
- **NuansBot** — Discord AI agent for Nuanscape, running 24/7 on Railway.
- **MyRep Pulih** — retention solution for the MoraRepublic/MyRepublic use case at Martech Hackathon 2026 (proposal stage), built with team Nuansteam.
- Plus earlier selected work: Vectora, BisaLapor, CyberCommunity Aceh, SL-Detection, MotoCare, AI-Forge, and more.

## Stack

- [Next.js 15](https://nextjs.org) (App Router) + React 19 + TypeScript
- Tailwind CSS 4, shadcn / Base UI components
- Framer Motion and Three.js for motion and 3D touches
- Node's built-in test runner for data tests

## Pages

| Route | Contents |
| --- | --- |
| `/` | Landing |
| `/about` | Profile |
| `/projects` | Selected projects, collaborations, and public archive |
| `/achievements` | Competitions, certifications, education, and engineering milestones |
| `/dashboard` | Portfolio stats and GitHub contribution graph |
| `/gallery` | Curated visual archive |
| `/contact` | Contact and social links |

## Run locally

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

Other scripts:

```bash
npm run build          # production build
npm run start          # serve the production build
npm run test:dashboard # dashboard stats data test
```

## Editing content

| File | What it drives |
| --- | --- |
| `src/lib/projects.ts` | Profile, selected projects, other repos, collaborations, social links |
| `src/lib/achievements.ts` | Achievements timeline and its stats |
| `src/lib/gallery.ts` | Gallery items |
| `src/lib/github-contrib-data.json` | Static GitHub contribution graph data |
| `public/projects/` | Project card artwork |

Project entries follow the `Project` interface in `src/lib/projects.ts`. Entries without a public repository simply omit `link`; entries with a public demo set `demo`. The featured project and latest addition on `/projects` are picked by title in `src/app/projects/page.tsx`.

When project data changes, update the expected counts in `tests/dashboard-stats.test.ts` to match.

## Links

- GitHub: <https://github.com/MyMrshll>
- LinkedIn: <https://www.linkedin.com/in/ferta-junindi>
- Instagram: <https://www.instagram.com/fertajunindi/>
- Email: <ferta.junindi@gmail.com>
