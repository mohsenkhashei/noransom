# Art direction

**Target: realistic and grounded, like a modern big-budget military shooter.** Real materials, real light, believable people. No cartoon shapes, flat colours or visible low-poly edges.

This is the look, not a promise to match studios with hundreds of artists. We get close by making small areas extremely well.

## What makes a scene look real

In order of importance:

1. **Baked light.** Sunlight and bounced light are calculated in Blender and stored in lightmaps. This gives rich light at low cost, including on weak laptops.
2. **Scanned materials.** Concrete, metal, mud and bark come from photo-scanned sources with colour, normal, roughness and occlusion maps.
3. **Captured motion.** Characters use motion capture that is cleaned by hand. Bad movement ruins a good model.
4. **Wear and mess.** Dirt, rust, puddles, cables, litter and water stains. Nothing is new, straight or empty.
5. **Weather that touches things.** Wet surfaces turn darker and shinier. Snow settles on top. Dust collects in corners.
6. **Camera and grading.** Film-like tone mapping, light grain and a clear colour mood for each chapter.

## Quality levels

| | Low | Medium | High | Ultra |
| --- | --- | --- | --- | --- |
| Baked light | Yes | Yes | Yes | Yes |
| Live shadows | Player's torch or sun | Sharper | Several lights | Several, highest detail |
| Reflections | Stored | Stored | Screen-space added | Screen-space, full detail |
| Light shafts and fog | Simple fog | Simple fog | Volumetric | Volumetric, dense |
| Rain, snow and dust | Light | Medium | Dense | Dense |
| Textures | 1K | 2K | 2K | 4K for the weapon and faces |

Baked light is what lets a weak laptop keep the realistic look.

## Detail budget

| Asset | Triangles, closest view | Textures |
| --- | --- | --- |
| First-person weapon and hands | 60,000–100,000 | 4K |
| Main character | 50,000–80,000 | 4K face, 2K body |
| Enemy | 25,000–40,000 | 2K |
| Large prop, such as a car | 20,000–40,000 | 2K |
| Small prop | 500–5,000 | 1K or shared |

Everything except the first-person weapon needs simpler versions for distance.

## Colour mood

| Chapter | Mood |
| --- | --- |
| 1. Proof of Life | Bleached white and sand, hard shadows |
| 2. Storm Season | Cold blue night, orange work lights, wet reflections |
| 3. Canopy | Grey-green mist, soft light from above |
| 4. Whiteout | White and steel, almost no colour |
| 5. No Ransom | Deep red and gold, black smoke, then clean morning light |

## The test before anything else is built

Make **one corner of the container port** at final quality: a few containers, wet ground, one work light, rain, one soldier and the first-person weapon. Compare it side by side with reference photos of real ports. Approve this corner before making more art.
