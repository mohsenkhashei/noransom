# No Ransom

**A cinematic first-person shooter that runs in the browser.** Five chapters, five days, five kinds of weather, and one friend to bring home.

> They named a price. We sent a team.

![Status: pre-production](https://img.shields.io/badge/status-pre--production-orange) [![CI](https://github.com/mohsenkhashei/noransom/actions/workflows/ci.yml/badge.svg)](https://github.com/mohsenkhashei/noransom/actions/workflows/ci.yml)

**Current state:** planning is done and the project is set up. There is nothing to play yet. The first playable piece will be a shooting range, used to get the aiming right.

## The game

A cartel takes your friend and names a price. Four people decide not to pay. You play Kai, and three computer-controlled teammates fight with you: Mara (marksman), Tomas (breacher) and Juno (drones and radio).

| Chapter | Place | Weather | How it changes the fight |
| --- | --- | --- | --- |
| 1. Proof of Life | Desert border town | Burning midday, then a dust storm | Glare hides shooters, dust cuts your sight |
| 2. Storm Season | Container port | Night, heavy rain, lightning | Rain covers footsteps, lightning exposes you |
| 3. Canopy | Jungle river | Foggy dawn | You hear the enemy before you see them |
| 4. Whiteout | Mountain railway | Snow, then a blizzard | Footprints give away paths, wind moves long shots |
| 5. No Ransom | Clifftop estate | Sunset, fire and ash, then sunrise | Fire spreads and closes routes |

## What we care about

1. **Aim that feels right.** Raw mouse input where the browser supports it, no camera smoothing, and recoil you can learn.
2. **No lag.** The target is a steady 60 frames per second. If beauty and smoothness conflict, smoothness wins.
3. **Realistic graphics.** A grounded, modern military look. See [art direction](docs/ART_DIRECTION.md).
4. **Your setup.** Sensitivity per sight, every key, field of view, crosshair, graphics, sound and controller.
5. **Free for everyone.** Playable on an ordinary laptop, with better visuals on stronger computers.

You can start as a guest. Signing in with Google saves your progress so you can continue on another computer.

## Technology

| Part | Choice | Status |
| --- | --- | --- |
| Language | TypeScript | Set up |
| Build | Vite | Set up |
| 3D engine | Babylon.js 9 (WebGPU, with WebGL 2 as fallback) | Set up |
| Code checks | ESLint, Prettier, Vitest, GitHub Actions | Set up |
| Physics | Havok for Babylon.js | Planned |
| Pathfinding | Babylon.js navigation mesh (Recast) | Planned |
| 3D content | Blender, glTF, KTX2 textures, Meshopt geometry | Planned |
| Sound | Babylon.js audio engine | Planned |
| Login and saves | Supabase (Google sign-in, Postgres) | Planned |
| File delivery | Cloudflare R2 and CDN | Planned |
| Browser tests | Playwright | Planned |

## Run it locally

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/mohsenkhashei/noransom.git
cd noransom
npm install
npm run dev
```

Open the address shown in the terminal. For now you will see a title screen that confirms the 3D engine starts.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Check types and make the production build |
| `npm run preview` | Serve the production build locally |
| `npm run check` | Run every check that GitHub runs |
| `npm run format` | Format all files |

## Documents

- [Architecture](docs/ARCHITECTURE.md): how the code is organised, and its performance limits
- [Art direction](docs/ART_DIRECTION.md): how we reach a realistic look
- [Assets](docs/ASSETS.md): where 3D models, textures and sounds go, and licence rules
- [Roadmap](docs/ROADMAP.md): phases, and the gate each one must pass
- [AGENTS.md](AGENTS.md): rules for AI coding tools working in this repository

## Licence

No licence has been chosen yet, so all rights are reserved. You may read the code, but please ask before reusing it.
