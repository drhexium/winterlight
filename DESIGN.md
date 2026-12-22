# Winterlight: "Storybook Christmas card" design system

One idea: a Christmas card of a snowy evening, lit like a film, seen from a warm room. Cold ink blues outside, amber light wherever people are.

## Palette
| Role | Name | Hex |
| --- | --- | --- |
| Linework, deepest shade | Ink | `#1d1a33` |
| Night sky top | Midnight | `#111b3b` |
| Night sky low, snow shade | Prussian | `#2c4470` |
| Snow half-tone | Frost | `#7f9bbd` |
| Snow light | Moonsnow | `#cfd9df` |
| Snow highlight, paper | Cream | `#fbf1dc` |
| Lamplight | Butter | `#ffc766` |
| Hearth | Ember | `#e2702f` |
| Accent | Cranberry | `#a62a3c` |
| Greenery | Holly | `#245441` |
| Metal, rules | Gilt | `#c9993f` |
| Panel wood | Walnut | `#3a2318` |

Shadows shift in hue (toward blue-violet outdoors, plum-brown on wood). Nothing is pure black or pure white.

## Type
- Headings: **Berkshire Swash** (card-shop lettering), only at 15 px and up.
- Everything else: **Alegreya** (bookish, readable). Body 14 px on desktop, 15 px on phones.

## Light
- At night the key comes from the moon behind the hills, so roofs and drifts are edged in cold light and shadows fall toward the viewer. By day the sun is in front, to the left. The light moves between the two at dawn and dusk.
- Warm light comes only from real sources: windows, lamps, stalls, fire. It falls off smoothly, brightens the side of things that faces it, and hangs as a faint glow in the air around each lamp (`src/air.js`).
- Shadows are crisp where an object touches the snow and soften with distance. Contact shade gathers under eaves, trees and feet, always tinted blue-violet.
- Low mist drifts along the treeline, thinner by day, never over the square.
- Daytime snow stays white. Its shadows are sky blue, not grey.
- Lying snow has form: long drifts against walls, wind-combed swells in the open. Slopes turned from the sun go sky blue. Footprints and tyre tracks are pressed in with a raised rim, never painted on. Ice crystals flash as the view moves.

## Illustration
- Continuous tones, with only a breath of surface unevenness. No tone steps and no outlines: shapes separate by light and contact shade.
- A trace of film grain keeps gradients smooth.
- Evergreens are grown, not stacked (`src/trees.js`): drooping boughs wound around a trunk, each a fan of needled twigs, dark at the heart and light at the tips, with its own uneven load of snow on top. Some boughs have shed theirs. Three levels of detail share the same growth.
- The Christmas tree is lit by the candles on its own boughs. The snowman has a crook lantern in front of him, so he stays bright at night.
- Shapes are rounded and a little uneven: tailored winter coats, curled iron, scalloped snow eaves.
- Stars are drawn four-point sparks; flakes are drawn dots and six-arm crystals.
- The frame is a printed card: cream deckle edge, gilt rule, holly at the corners.

## Contrast
Panel text is Ink on Cream (about 13:1). Secondary text `#5b4334` on Cream is above 7:1.

## Native screens
The Windows installer and settings (`installer/Theme.cs`) and the Android settings, widget and snow-only view (`Storybook.java`) use the same palette, fonts, holly frame, fireplace and candy-stripe controls. Their TTF fonts are unpacked from the @fontsource WOFF files.

## Sky and mountains

- The ranges are built from crest lines with spurs (`src/mountains.js`). The village has a horn left of the church, the camp two summits either side of the moon. Rock shows only where snow cannot hold, and every ridge throws its own shadow.
- Everything in the sky sits at its true angle and turns with the hills.
- The sun sets at five. 17:00 is the golden moment, 18:00 rose and violet with the last light on the summits. The shadow climbs the peaks as the sun goes.
- The moon carries its real seas. Clouds thin out across its face.

## Fireside

The third scene is an interior, so it has its own renderer (`src/fireside.js`) with real materials and light instead of the painted look outdoors.

- `src/fireside-geo.js` builds the room in metres. `src/fireside-shaders.js` paints the materials once at start and draws the fire, the garden, the frosted glass and the lens.
- Soft light is worked out ahead of time by tracing rays: where the fire is seen from its left and right side, light bounced from the walls, the window, and every candle and bulb. The left and right values let shadows sway with the flames.
- The fire is a small volume of moving noise, drawn in front of and behind the logs. Red at the edges, yellow in the middle.
- `src/fireside-decor.js` furnishes the parts seen when zoomed out. The walls are single round logs with mortar pressed into the joints; the side walls sit half a course lower so the corners interlock. Furthest zoom is `ZOOM_OUT` in `src/fireside.js`, a little less on tall screens.
- **After any change to `src/fireside-geo.js` or `src/fireside-decor.js`, run `node fireside-bake.mjs 1`** and then the build. It drapes the blanket and writes `src/fireside-cloth.bin` and `src/fireside-light.bin`. Use `0.3` for a quick draft. If the files do not match the room, the console says so and a flat light is used.

## Sound

Real choirs, no synthesized instruments. Nine public-domain recordings, matched in loudness, with a short quiet between carols and soft fades.
