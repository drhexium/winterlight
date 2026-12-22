# Winterlight • Alpine village revision

This WebGL edition builds on the original 3D Christmas village prototype.

## Art direction

Use the [Wengen winter guide, pages 1 and 21](https://wengen.swiss/files/websites/wengen.swiss/Brosch%C3%BCren/Infoguide%20Wengen%20Winter.pdf) as a photographic guide to the high meadow, lit timber balconies, bands of conifers and snow beyond the roofs. Keep the rink level. Let the road and houses rise in two stages behind it, keeping the tree star separate from the steeple. Frame the near bridge and stalls along the lower edge.

Render the sky and mountains behind the forest, then the upper hamlet, terrace, market, pond and river, with actual camera parallax. Use a 960×540 base with integer enlargement and additional coverage at intermediate or wide resolutions. Keep geometry edges crisp. Use continuous color ramps and smooth bloom with cold snow (#526ac2, #c2d3fa), dark timber (#3b2214, #7e5032), blue stone (#3a3c62, #868ab0), midnight sky (#06081e, #2d3d82), and amber windows (#ffd658, #fff4b0). Model geometry procedurally and use seeded placement to reproduce reviews. Animate by elapsed seconds and avoid synchronizing the village to a short repeating clip.

## Milestones and review

1. **Terrain and stream.** Keep open sightlines to the church, rink, tree and market in Town Vista. Verify open water below the stone bridges in Bridge & Tower. The first pass cropped most of the stream and the wider trial hid the moon behind the ridge. Adjusted camera framing and moon elevation. Replaced solid road blocks with sampled ground surfaces and gave the stream continuous water coordinates, foam, bank stones and broken reflections.
2. **Street life.** Allow 0–48 people including skaters and 0–9 of each pet. Check all six doors with two simulated minutes at maximum occupancy. Replace permanently standing pedestrians with walking circuits, use brief stops, keep an exclusive visitor per shop and reserve the threshold during each visit. Use independent paw phases, head motion, and a curling cat tail. A maximum-density test caught a pedestrian stalled for six seconds. Added a clearance check in 16 directions so walkers can take a short sidestep in a crowded lane. The next two-minute simulation completed 24 exits across six doors with no recorded idle period above four seconds. Review the [entrance sequence](proofs/shops.mp4) for a hand reach, eased hinge swing, raised step, indoor occlusion and return. [Simulation results](proofs/streets.json) list door XY, street target XY, occupied steps and completed exits per shop. Delays records idle periods exceeding four seconds outside visits.
3. **Runtime and delivery.** Target 60 fps, pause when hidden, check controls in both bridges and capture 960×540, 1080p, 1440p, 4K and ultrawide. An initial ten-second test averaged 32.97 fps. Retained mesh indices, restored useful bounding spheres and reduced forest batch extents. The first optimization sample averaged 59.96 fps. The [ten-second sample](proofs/sample.json) after the crowd fix averaged 58.26 fps. A longer sample fell to 46.12 fps. Replaced branch-level meshes beyond 480 world units with layered crowns at fixed locations to avoid visible detail switches. The [warmed repeat](proofs/warmed.json) recorded 1,800 frames in 30.002 seconds at 960×540. [Lively CEF](proofs/lively-test.json) received population changes on two launches. Native Wallpaper Engine, an hour of memory monitoring and sustained CPU/GPU utilization remain unverified.

## Steeper valley and quieter streets

- Raised the church terrace from 16 to 29 units and the high meadow from 41 to 77. Reframed Town Vista to separate the star and the church. Adjusted courtyard walls, presents, bridge decks and foundations to follow the new slope.
- Matched the river bed and steering clearance to the same sampled curves as the water. Extended the headwater under a rocky shelf and the outlet into a wooded ravine. Added snow-capped culverts at the rink. Removed all 95 blinking point sprites after the close-up showed the ice clipping their lower halves. The [clear-ice view](proofs/clear-ice.png) retains blade trails and lamp reflections.
- Reduced adult walking speeds by 43%, limited sprints to the two children and added seated rests with distinct feline and canine timing. In crowded tests the outlet bridge was a bottleneck. Removed midspan stops and extended walkable approaches beyond the bank clearance. The [repeat run](proofs/streets.json) shows all six doors used and no logged pedestrian delay above four seconds.
- Added three traditional carol arrangements using Web Audio. Verified nonzero output, suspension, resume, separate volume and both Lively launches. [Music and behavior checks](proofs/winter.json) show nine pets walking and resting, two children running and no adult runners.
- Extended the snow volume below the lower market. Adjusted counts for its new height so 100% produces the former 30% density. Added tumbling ellipses and a small proportion of six-armed flakes. Checked clear, 100% and [1100%](proofs/blizzard.png). The [30-second default-view run](proofs/warmed.json) measured 1,801 frames before the final bridge route adjustment. The preview includes a louder excerpt for audibility. Music defaults to off.

## Snow visibility

The long sightline above the rooftops made the upper third dominate. Reassigned one in sixteen particles to a foreground layer with variable speed, wind response, view-dependent parallax and offscreen wrapping. Softened the far field. Retained the existing slider, depth test and draw budget. Checked the [native view](proofs/native.png), [maximum snow](proofs/blizzard.png) and [foreground sequence](proofs/snow-motion.png).

The snow.cjs test compares eight paired frames per view, counting pixels that brighten by more than 24 green levels with snow enabled. The lists run from top to bottom. In Town Vista the top-to-bottom ratio moved from 8.39 to 1.04. At maximum snow the ratio moved from 8.36 to 1.15. Zero snow produced zero changed pixels. This measures visible coverage, not individual flakes. [Before](proofs/snow-before.json) · [After](proofs/snow-after.json)

## 14 December 2026 · Desktop and motion revision

- Walking looked like a slowed run. Shortened the stride, paired the arm swing with the opposite leg, and solved the knees from planted boots. Only children can break into a run. In the final browser check all 9,210 adult walking samples had a grounded boot within tolerance.
- Corrected the skaters’ backward pitch. Each skater varies the forward lean, arms, bent knees and blade angle through push-off and glide. Reviewed the Merchant Row and rink clips in proofs/shops.mp4 and proofs/glide.mp4.
- Removed desktop input registration. Kept browser debugging in index.html and moved camera controls and scene actions into external settings. Replaced the render dropdown with an Auto to 6× slider. The desktop test found no registered input handlers or browser errors. Tested live 4× rendering, 15° rotation and 125% zoom through Lively settings storage and restored the prior values.
- Added a Windows x64 setup and Start menu settings window. A disconnected display record could falsely indicate playback, so setup now also checks for a web player. Verified the update on this PC, matched the installed bundle and settings executable hashes, and confirmed WebView2 logged a successful load. All prerequisite IDs resolved through WinGet. A clean-machine installation with missing dependencies remains untested.

## 14 December 2026 · Graphics quality and adaptive performance

- Added four live performance presets across the viewer, Windows settings and both host property bridges. Balanced is the default. Adaptive is optional and battery saving starts enabled. Explicit pixel scale and lower user or host frame caps take priority.
- Cache terrain, village and still-canopy shadows until light direction or quality changes. Wind still moves trees in the color pass. A second depth map updates people, doors and moving props. The shadow of a swaying branch stays stationary. World-space light tiles exclude unreachable lamps. Bloom runs at reduced resolution below Ultra. Lower presets simplify ice highlights. Reject invisible flakes early, skip distant limb updates between pose samples and cull spatial blocks of static geometry.
- Initial Balanced trees had too-simple crowns beside the church. Kept the branching pattern with fewer sides and simplified snow clusters at medium detail. Compared the revised 1080p captures in proofs/compare.html. Low-end visibly coarsens small details with Auto. No reductions in population or weather settings.
- Three interleaved six-second measurements per build on Radeon RX 6600 in headless Chrome with a 1920×1080 viewport, Auto scale and default scene. The timer query spans all render passes. Values are medians of run means, with ranges in parentheses. Measurements include variability from scheduling and other GPU activity.

| Mode | GPU ms/frame | Rendered FPS | Triangles/frame |
|---|---:|---:|---:|
| Previous | 16.82 (15.97–17.58) | 31.96 | 3.59 M |
| Ultra | 12.56 (8.00–21.71) | 31.96 | 2.12 M |
| Balanced | 8.36 (7.67–19.14) | 31.96 | 1.55 M |
| Economy | 5.28 (5.12–5.28) | 29.94 | 1.43 M |
| Low-end | 4.23 (4.19–4.61) | 29.94 | 1.43 M |

The uncapped-by-preset 60 FPS modes reached about 32 FPS here. These are elapsed GPU query times, not power readings or guarantees for integrated GPUs. Raw samples are in proofs/quality-runs.json. This test did not cover a one-hour soak, a physical laptop battery, fullscreen game detection or Wallpaper Engine playback.

- Passed browser performance controls, adaptive recovery and backoff, simulated battery switching, manual pixel override, pause/resume, shader checks and desktop input isolation. Tested the Windows update and confirmed settings migration and WebView2 success. Changed the installed slider to Economy, confirmed Lively persisted it and restored Balanced. Existing 1× render scale remained unchanged.

## 2.2.0 · Settings and chamber arrangements

- Basic now groups display, village life and music. Advanced contains performance, manual camera settings, lighting and weather. Removed camera preset buttons and village action buttons. Browser shortcuts and direct scene clicks still work.
- Default to 1× and slow sway across browser, Lively and Wallpaper Engine. Retain saved settings during upgrades. Benchmarks above used Auto and no sway, which the benchmark script now requests explicitly.
- Rearranged the three traditional melodies for synthesized strings, winds, harp, celesta and bells. Checked excerpt peaks, live audio output, pause and resume. Verified that the Windows settings window switches panels and persists changes through Lively.

## 2.3.0 · Forest camp

- Added a second selectable world with a raised view across a campfire. The long-wheelbase Defender, short silver Land Cruiser and orange Raptor are built from geometry. The blue dome, orange dome, canvas awning, folding furniture and expedition equipment draw on the campsite photos. No source photography is included.
- Adjusted the foreground tree line after branches obscured the trucks. Changed the trees to use snow instead of the chalet roof material. Added wind-blown sparks, warmer bounce light, independent cup pivots, a kettle walk and a separate 0–9 camper setting.
- Tested the initial camp load, round trips through both scenes, host property changes, music continuity, 1080p output and a wider saved camera view with proofs/camp.cjs. Three successive scene round trips showed stable renderer geometry and texture counts. The inactive world remains cached. The first switch may take a moment to build it. No one-hour memory claim.
- Run node proofs/movie.cjs --camp to capture a 12-second sequence at 24 fps. Verified desktop input isolation, quality controls, saved Windows settings and local Lively startup.

## 2.3.1 · Forest camp refinement

- Removed grille lettering and separated the three tent pitches. Measured gaps of 2.61 and 1.69 world units between their full bounding boxes, including guy ropes. Checked the main view and a raised daylight view.
- Replaced shared camp pets with one optional dog and three squirrels at the forest edge. Two bound between resting places and one watches from a stump. Village counts remain independent.
- Replaced rigid flame meshes with wind-blown slices of a rising three-dimensional noise field. Split the first single-column result into jets around the logs. Checked the changing shapes, glow and coal bed across a 12-second capture.
- Browser and wallpaper tests passed. Three scene round trips held at 864 geometries and 9 textures. Verified the installed Lively bundle, preserved preferences and Windows scene switching.

## 2.4.0 · Snow, river and soft focus

- Integrated the village snow surface, fading footprints, roof blankets, tree boughs, street details, paving, river and day-to-dusk lighting from the compatible 2.3.1 derivative. Kept the camp actors, fire, vehicles and soundtrack. Set the shared tree snow material even when Forest camp loads first.
- Set soft focus to 40% on a direct 0–100% slider. The village snowpack starts at 100% and is independent of snowfall. Tested the browser, both host property interfaces and the Windows sliders. Ran proofs/cover.cjs, performance.cjs, desktop.cjs and camp.cjs. Repeated switches held at 866 geometries and 13 textures.
- Measured six-second runs at 1080p on a Radeon RX 6600 with Auto scaling. Low-end and Economy reached 30 FPS, Balanced 59.9 and Ultra 59.5. Balanced at 1× averaged 60.1 FPS in a separate six-second run. These are short local measurements. No low-end hardware or one-hour run was tested.
- Captured both scenes, including the village at native, 1080p, ultrawide and 4K. Verified the installer update on Lively at 3440×1440 and restored saved controls and the previous stopped state. Wallpaper Engine was tested through its property interface only.

## 2.4.1 · Daylight snow

- Brightened the snow on village streets, roofs, trees, mountains and camp terrain before tone mapping. The adjustment fades through dawn and dusk and is zero at night. Smooth snow has its own material identifier so timber, stone and ice keep their exposure.
- Compared midday frames at 960×540 with falling snow disabled. The village sample at (374,310) rose from RGB 188/192/201 to 223/226/232. The camp sample at (500,480) rose from 176/180/189 to 216/220/225. Checked the night view and verified Lively startup at 3440×1440 with saved preferences preserved.

## 2.5.0 · Scene picker and settings

- Replaced the second row of browser tabs with a labeled scene dropdown. Kept the Windows scene slider and Basic and Advanced tabs.
- Matched the Windows controls with all 40 browser inputs and live time. Added seven lighting properties to both wallpaper manifests, matched slider increments, and tested the lighting reset and time presets. Checked fractional hours in Lively.
- Embedded an original chalet and star icon at ten sizes in the setup and settings executable and assigned it to the Start shortcut.
- Tested the browser control mapping, scene switches, snow cover and both property bridges. Verified the Windows installation, saved preferences and real Lively control changes. Wallpaper Engine was tested through its property interface only.

## Android 1.0.0

- Built an offline WallpaperService with native settings, mobile camera framing and the packaged Winterlight renderer. Added a lighter snow renderer and still mode. Power management uses wallpaper visibility, physical display state, interaction, Battery Saver and thermal status.
- Verified release signing, manifest permissions, Android lint, install, Android picker and home-screen rendering on an Android 14 x86_64 emulator. Recorded counters and limitations in android/README.md. Windows v2.5.0 remains the desktop release.


## Android 1.1.0 · Showcase

Separated Home and Showcase color adjustments to keep icons legible without washing out the scene. The transparent widget keeps a dedicated launcher page available. Fullscreen displays the existing wallpaper surface to avoid a second renderer. Verified profile changes on page swipes and fullscreen on the emulator and OnePlus 13R. Checked Android lint and release signature.

## Android 1.2.0 · Fullscreen presentation

Added a visible Fullscreen control to the existing widget and removed the Showcase warmup delay. Three launches on OnePlus 13R took 89, 65 and 46 ms to first activity draw. The system launcher adds its own transition.

## Android 1.3.0 · Home wallpaper

Verified the signed APK and home wallpaper setup on Android 14.

## Android 1.3.1 · Installed version

Show the installed version in the settings header so users can verify an update.

## 3.0.0 · Storybook redesign and Fireside

- Repainted the village and camp: storybook colors, moonlit sky and clouds, mountains, new trees and snow, varied houses, new faces and clothing, redrawn cars and logs. Replaced the synthesized music with nine public-domain choral recordings. DESIGN.md describes the system.
- Added Fireside, a log cabin interior with its own renderer, baked light and a ray-marched fire. Zooming out shows the whole furnished room.
- Measured Fireside at 1080p on a Radeon RX 6600: about 8 ms per frame on Balanced, close up and zoomed out. At 3440×1440 on Ultra: Fireside 12 ms, camp 14 ms (16 before), village 18 ms (13 before). Checked in Lively’s own player and as the installed wallpaper.

## Android 1.4.0 · Fireside

- Added the Fireside view and current artwork for all scenes.
- Loading time no longer counts toward Rest after, whose default is now While visible. A failed 3D start is tried again on later visits and after a settings change. Before, slow phones could stay on still artwork.
- Ran the packaged page in desktop Chrome at phone size: all three scenes became ready, moved, paused and resumed. Built with lint and signed with the same key as 1.3.1. Not run on a phone or emulator before release.
- Fireside opened at 100% zoom in portrait, like the browser and Windows.

## 3.0.1 and Android 1.4.1 · Fireside view

- Fireside opens stepped back, at the framing the zoom slider used to show at 60%. The slider, shared by all scenes, still reads 100% there and spans from the fire close up (250%) to the widest view (50%).
- Viewed at 1080p, 3440×1440 and phone size.
