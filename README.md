# Aditya Shukla — Portfolio

Blueprint-styled single-page portfolio for a robotics & AI hardware innovator.
Built with **React 18 + Vite + Tailwind CSS + Framer Motion**.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in /dist
npm run preview  # serve the production build
```

## Deploy

**Vercel** — import the repo, framework preset "Vite". Build command `npm run build`, output `dist`. No extra config needed (single page, no routing).

**Netlify** — build command `npm run build`, publish directory `dist`.

## Structure

```
├── index.html                  # Fonts (Rajdhani / IBM Plex), meta
├── tailwind.config.js          # Palette + type tokens
└── src/
    ├── App.jsx                 # Section flow
    ├── index.css               # Grid ground plane, LiDAR sweep CSS, a11y
    ├── data/content.js         # ALL content — edit here only
    ├── hooks/useBootSequence.js# Terminal typewriter
    └── components/
        ├── StatusBar.jsx       # Fixed bar: nav, live IST clock, status
        ├── Hero.jsx            # Identity + boot terminal + CTAs
        ├── RoverBlueprint.jsx  # Self-drafting KrishiMitra schematic (signature)
        ├── Arsenal.jsx         # Skills as a Bill of Materials
        ├── Lab.jsx             # Project cards
        ├── TrackRecord.jsx     # Awards mission log + education
        ├── Transmission.jsx    # Contact channels
        ├── Footer.jsx
        └── ui.jsx              # Section shell, headers, corner brackets
```

## Design system

| Token    | Hex       | Use                                  |
| -------- | --------- | ------------------------------------ |
| `void`   | `#070B12` | Page background (blueprint paper)    |
| `carbon` | `#0B1220` | Panels                               |
| `line`   | `#1B2A3F` | Borders / rules                      |
| `steel`  | `#8DA1B6` | Secondary text, dimension lines      |
| `chalk`  | `#E9EFF6` | Primary text                         |
| `trace`  | `#57B8FF` | Blueprint geometry, line work        |
| `signal` | `#FFAB2E` | Live status, interaction, highlights |

Motion: spring-physics reveals (Framer Motion), CSS-compositor LiDAR sweep,
typewriter boot logs. `prefers-reduced-motion` renders everything pre-drawn.
