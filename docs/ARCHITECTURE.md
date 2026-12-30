# Architecture

## Planned layout

Folders are created when their first real file arrives.

| Folder | Holds |
| --- | --- |
| `src/engine` | Engine start-up, quality levels, frame loop |
| `src/player` | Input, movement, camera |
| `src/weapons` | Firing, recoil, reloading, weapon data |
| `src/ai` | Enemies, teammates, pathfinding |
| `src/world` | Level loading, weather, lighting |
| `src/story` | Chapters, objectives, checkpoints, film scenes |
| `src/settings` | Player settings, and how they are stored |
| `src/save` | Local and online saves |
| `src/ui` | Menus and on-screen information |
| `public` | Small files served as they are |

`src/weapons`, `src/settings`, `src/save` and the decision logic in `src/ai` must work without Babylon.js, so that they can be tested quickly.

## Order of work in one frame

1. Read input
2. Turn the camera
3. Move the player
4. Fire weapons
5. Update enemies and teammates
6. Update effects and sound
7. Draw

Input comes first, so a mouse movement appears in the very next picture.

## Performance limits

These are starting limits. Confirm them on real computers in phase 1.

| | Low | High |
| --- | --- | --- |
| Time per frame | 16.6 ms | 16.6 ms |
| Draw calls | 600 | 1,500 |
| Triangles on screen | 500,000 | 2,500,000 |
| Texture memory | 500 MB | 2 GB |
| Moving lights with shadows | 1 | 3 |
| Enemies active at once | 8 | 8 |

Enemy count is the same everywhere, because difficulty must not depend on the computer.

## Saving

1. Save on the device at every checkpoint.
2. Copy the save online when the player is signed in.
3. If two saves disagree, show both and let the player choose.

Every save has a version number, so older saves can be converted after an update. Row-level security in the database must stop players from reading or changing other people's saves.
