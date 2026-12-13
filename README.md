# Varsha #07 — F1 portfolio

A scroll-driven, F1-themed portfolio built with Next.js 15, Motion, and Lenis.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to /out (Vercel picks this up automatically)
```

## Before you deploy

1. **Resume:** put it at `public/resume.pdf`.
2. **Company logos:** copy your logo files into `public/logos/` with these names:
   `kingland.png`, `datamavenz.png`, `d4.png`, `buildertrend.png`, `garmin.png`
   (`iowa-state.png`, `isu-cs.png` and `fashion-show.png` are already there).
   Any missing logo shows an initials badge instead.
3. **Project screenshots:** drop images into `public/projects/` named
   `gfe-bill-auditor.png`, `job-scheduler.png`, `purenest.png`, `finally-cooking.png`,
   `ingredient-analyzer.png`, `mood-journal.png` (16:9 looks best). Missing ones show a placeholder.
4. Optional: add `href` to any project in `lib/content.ts` to show an "Open the garage" button.

All copy lives in `lib/content.ts`.

## Sections

| Lap | Component | What happens on scroll |
| --- | --- | --- |
| Start | `LightsOut.tsx`, `Hero.tsx` | Five start lights, then the car launches in and drives off as you scroll |
| Driver | `DriverCard.tsx` | Card rises and rotates in, tilts with the pointer, flips on click, then dissolves into a spinning chrome helmet |
| Tyres | `Tyres.tsx` | Each skill group is a tyre compound that rolls off the rack, shows its skills, and rolls away |
| Circuit | `Track.tsx` | Racing line draws around the track; the car passes sectors, each opens a role. Click any sector |
| Onboard | `Cockpit.tsx` | Camera drops into the cockpit; each extracurricular shows on the heads-up display, picked by scroll or the steering-wheel buttons |
| Garage | `Garage.tsx` | Horizontal pit lane; each garage door rolls up to reveal a project |
| Finish | `Finale.tsx` | Car crosses the line, chequered flag, podium with Resume / LinkedIn / GitHub, confetti |

`components/primitives.tsx` has small Motion Primitives–style helpers (TextEffect, Tilt, Magnetic).
Reduced-motion users get no smooth scroll, no intro and no looping effects.

## Other project-section ideas (swap in later)

- **Telemetry dashboard**: each project as a race-engineer screen with stack shown as tyre compounds and stats as gauges.
- **Grand Prix calendar**: projects as race weekends with a flip-open "race report".
- **Pit board flip cards**: swinging pit-wall boards that flip to show each project.
- **Onboard camera**: a cockpit view where each project plays as the "lap" on the car's dash screen.
