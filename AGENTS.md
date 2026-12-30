# Rules for AI coding agents

No Ransom is a realistic first-person shooter for the browser, built with TypeScript and Babylon.js. Read `docs/ARCHITECTURE.md` before changing code, and `docs/ROADMAP.md` to see which phase we are in.

## Priorities, in order

1. Aim and input response
2. Steady frame rate
3. Correct behaviour
4. Visual quality

Never trade a higher item for a lower one.

## How to work

- Do one small task at a time. If a request is large, propose steps first.
- Work only on the current phase. Do not build later features early.
- Run `npm run check` before saying a task is done.
- Report what you tested and what you could not test. Passing checks does not prove that a gun feels good; a person must play it.
- Ask before adding a dependency. Say what it does and how much it adds to the download.

## Code

- TypeScript in strict mode. No `any` without a comment explaining why.
- Import from specific `@babylonjs/core` paths, never the package root, so that unused engine code stays out of the download.
- Keep game rules (damage, recoil, saves, settings) free of Babylon.js imports so that they can be tested without a browser.
- Put tunable numbers in data files, not inside logic.

## Every-frame code

- Do not create objects, arrays or closures. Reuse them.
- Reuse bullets, shells, sparks and marks from pools.
- Multiply movement by elapsed time. Never assume 60 frames per second.
- Read mouse movement once per frame, just before the camera is updated. Never smooth it.

## Never commit

- Keys, tokens or `.env` files.
- Purchased or licensed asset files. **This repository is public.** See `docs/ASSETS.md`.
- Story spoilers: twists, betrayals or endings. Keep them out of code comments, commit messages and issues too.
- Names, logos, maps, weapons or sounds copied from other games.
