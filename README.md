# Winterlight

Three winter scenes in real time. Follow the skaters through the Alpine village, join friends around a campfire among the firs or settle into an armchair by the hearth on Christmas Eve. All three run in a WebGL 2 browser and as Windows live wallpapers through Lively. Android has a standalone live wallpaper app with all three.

**[Explore Forest camp](https://drhexium.github.io/winterlight/?scene=camp)** · **[Explore the village](https://drhexium.github.io/winterlight/)** · **[Sit by the fire](https://drhexium.github.io/winterlight/?scene=fireside)** · **[Download for Android](https://github.com/drhexium/winterlight/releases/download/android-v1.4.1/Winterlight.apk)** · **[Download for Windows](https://github.com/drhexium/winterlight/releases/latest)** · [Build instructions](#build-and-verification)

[![Friends by the fire with three expedition vehicles beneath the moon](docs/camp.png)](https://drhexium.github.io/winterlight/?scene=camp)

## Android live wallpaper

Install the [signed Android APK](https://github.com/drhexium/winterlight/releases/download/android-v1.4.1/Winterlight.apk) on Android 9 or later with live wallpaper support. Open **Winterlight**, choose a scene, tap **Preview home wallpaper** and choose **Home screen** in Android’s picker. Reopen Winterlight to change settings.

For a clear view, put the **Winterlight Showcase** widget on a new far-right home page. Tap **Fullscreen** to hide the dock and system bars. Tap again or swipe right to return. You can adjust brightness, contrast and saturation separately for Home and Showcase.

The home screen animates while the wallpaper is visible and stops drawing when it is hidden or the screen is off. To save power, choose 10, 20 or 60 seconds under **Rest after**. Battery Saver uses a still image. For lighter motion choose **Snow only**. See [Android settings, privacy, testing and build instructions](android/README.md).

## Switching scenes

Open **Start → Winterlight Settings → Basic → Scene** and slide from **Village** through **Forest camp** to **Fireside**. In the browser, use the **Scene** dropdown under **Basic**. Use `index.html?scene=camp` to open the camp directly, or `index.html?scene=camp&campers=6&ui=0` for a clean preview. Press **H** for settings.

Each scene has its own starting camera and human population. Choose 0–9 campers or 0–48 villagers. Forest camp has its own controls for one optional dog and up to three squirrels. It has no cats. Try `index.html?scene=camp&campDog=0&squirrels=2`. Snowfall, soft focus, camera adjustments, quality, clock and music are shared. Use **Advanced → Reset camera** to see the intended framing if you previously changed zoom or pan. The forest camp includes three original expedition vehicles, dome tents, a canvas shelter, a camp kitchen and a fire with drifting smoke and sparks.

**Fireside** opens with `index.html?scene=fireside`: a log cabin with a slow fire in a stone hearth, stockings under a garland, a lit tree and snow falling behind frosted panes. It opens on the furnished room: sofa, bookcase, gingerbread house, a chandelier and a grandfather clock that shows the scene's hour. Scroll in to sit close to the fire. Click the fire to stoke it, the tree or wreath to switch the lights, the window for a flurry. The hour changes the light outside. **Snowfall**, **Soft focus**, the lighting sliders and quality apply here too.

![A stone fireplace with stockings, a Christmas tree and a snowy window](docs/fireside.png)

[![Winterlight at night with a Christmas market, skating pond and illuminated tree](docs/preview.png)](https://drhexium.github.io/winterlight/)

[See the village in daylight](https://drhexium.github.io/winterlight/?hour=12) · [See the camp in daylight](https://drhexium.github.io/winterlight/?scene=camp&hour=12)

## Snow and focus

In **Basic**, **Soft focus** softens the distant landscape and nearby foreground in either scene. It starts at 40%. Set it to 0% to skip the blur passes. **Snow on ground** controls the village snowpack from bare paving to 200% depth, starting at 100%. It leaves falling snow and roof snow alone. Walkers and pets leave tracks that fade in about 2.6 seconds.

Try [the village with sharp focus and deeper snow](https://drhexium.github.io/winterlight/?dof=0&cover=150). In Lively and Wallpaper Engine the controls are named `softFocus` and `snowCover`. The latter applies only in the village. Low-end and Economy use quarter-size blur buffers in each dimension and update the footprint texture at most ten times per second.

## Windows desktop

Run [Winterlight-Setup.exe](https://github.com/drhexium/winterlight/releases/latest/download/Winterlight-Setup.exe) on x64 Windows 10 or 11 and choose **Install**. Setup restarts Lively and applies Winterlight to your primary display. Close Winterlight Settings before updating. Setup preserves saved wallpaper controls.

The installer is unsigned. Missing components require an internet connection and WinGet from Microsoft App Installer. Setup checks for Lively Wallpaper, Edge WebView2, Visual C++ x64 and .NET Desktop Runtime 9. Windows may ask for approval. Finish any first-run prompts in Lively.

Open **Start → Winterlight Settings**. Changes apply automatically. Close with **Esc**, **Close** or **×**.

- **Basic** has graphics quality, render style, slow sway, northern lights, population, snowfall and carols. New installations start with **1×** rendering and **Slow sway** enabled. Updates keep existing choices.
- **Advanced** has frame limits, adaptive performance, battery saver, camera rotation, tilt, zoom, panning, sway speed, time, lighting, wind and shooting stars. **Reset camera** restores the manual camera sliders.
- Under **Advanced → Time of day**, choose Night, Dawn, Day, Dusk or Live. Moving the clock slider selects a fixed time in six-minute increments. Live follows the system clock.
- Scroll to **Advanced → Lighting and tone** for exposure, contrast, sun and moon intensity, ambient fill, shadow depth, windows and tents, lamps, light spill, bloom and sky haze. **Reset lighting** restores all ten defaults.

Desktop mode has no mouse or keyboard controls. The installer leaves global input preferences in Lively unchanged.

## Graphics quality

Open **Winterlight Settings → Basic**. Move **Graphics quality** to change the preset immediately. For an older laptop, try **Economy** with **Render style → Auto** first. All presets keep the same snow density, population, camera and clock settings.

| Slider | Preset | FPS ceiling | Static shadow map | Main differences |
|---|---|---:|---:|---|
| 0 | Low-end | 30 | 512² | Coarser Auto pixels, simpler ice highlights and two bloom scales |
| 1 | Economy | 30 | 1024² | Original pixel size, reduced bloom resolution and simpler distant trees |
| 2 | Balanced (default) | 60 | 1536² | Detailed tree silhouettes, half-resolution bloom and full ice shading |
| 3 | Ultra | 60 | 2048² | Original tree detail, full-resolution bloom and the softest shadow edges |

**Max FPS** and the wallpaper host can lower the preset's ceiling. **Render style** stays independent. An explicit pixel scale overrides the automatic resolution change on Low-end. At 1080p, Auto renders at 960×540 on Economy and above, or 640×360 on Low-end.

**Adaptive performance** is off by default. When enabled it treats the selection as a ceiling. After a two-second warm-up, a four-second sample below 85% of the current target lowers quality one step. At least 24 seconds near the target are needed before trying a higher step. Repeated failed attempts extend the delay up to four minutes. The browser shows the active preset. Switching off Adaptive restores the selected preset subject to battery saving.

**Battery saver** starts enabled and limits quality to Economy when the browser reports that the machine is unplugged. This requires battery status support in the host. For hosts without this signal, use the host's on-battery playback rules. Hidden pages and host pause requests stop rendering and music. In Lively, use the fullscreen pause rule for games. Windows covering the desktop are detected by the host. The installer leaves those global rules alone.

Try [Economy](https://drhexium.github.io/winterlight/?quality=1) or [adaptive Balanced](https://drhexium.github.io/winterlight/?quality=2&adaptive=1&batterySaver=1) in the browser. [Compare the four captures](proofs/compare.html) or inspect the [timing samples](proofs/quality-runs.json).

## Interactive browser preview

For an offline preview open `index.html` in the extracted ZIP directly in a WebGL 2 browser. The offline controls open automatically. Click **Settings** at the top right or press **H** to toggle them. Use `index.html?ui=0` for a clean view. Drag to orbit, scroll to zoom, double-click to return home. The keys **1–7** select the village, market, pond, town hall, bridge, church and Merchant Row. Click the tree for a sparkle burst or ring the bell at the church. Sound starts off. Slow sway starts on.

[Preview with carols](proofs/Christmas.mp4) · [Silent preview](proofs/winterlight.mp4) · [1080p](proofs/1080p.png) · [4K](proofs/4k.png) · [Ultrawide](proofs/wide.png)

## Village life

Under **Village life**, choose 0–48 people, 0–9 cats and 0–9 dogs. Defaults are 36, 5 and 4. People includes skaters (one per five people up to five) and shoppers while they are inside. Lowering a count removes those actors from navigation too. Set all three to zero for an empty village. Try `index.html?view=shops&people=42&cats=7&dogs=6` to bookmark a busy street.

Press **7** for a [close-up of Merchant Row](proofs/shops.mp4). Six villagers visit the two rows of shops. Other homes stay closed. Click a dog or cat for a leap. Press **5** for the [river bridges](proofs/gate.png).

## Snow and music

**Carols** plays nine choral recordings by the U.S. Air Force Band's Singing Sergeants and the U.S. Army Band chorus: Silent Night, O Tannenbaum, O Little Town of Bethlehem, Hark! The Herald Angels Sing, Lo, How a Rose, Good King Wenceslas, It Came Upon a Midnight Clear, Deck the Halls and I Saw Three Ships with O Come, All Ye Faithful. They run about 16 minutes, then repeat, and play offline from the `carols` folder. The recordings are in the public domain; see [the credits](carols/CREDITS.txt). It starts off. Use its own volume slider or bookmark `index.html?music=1&volume=32`. Some browsers require a click before playing. Music pauses with the wallpaper. **Effects** controls interactive sounds independently.

The snow control goes from clear skies to [heavy snow](proofs/blizzard.png). 100% matches the earlier 30% particle density, 220% is the default, 333% approximates the previous maximum and 1100% reaches 3.3 times that maximum. Set snow to zero to see the [clear skating pond](proofs/clear-ice.png).

Adults walk. Only the two children occasionally run. Pets walk for 4–10 seconds between rests. Dogs can sit for 6–14 seconds and cats for 6–20 seconds. A blocked pedestrian can prompt them to get up sooner.

## Manual installation

Both hosts load wallpaper.html. The separate Start menu settings window requires the Windows installer and Lively.

- In Lively, import [Winterlight.zip](https://github.com/drhexium/winterlight/releases/latest/download/Winterlight.zip) and use Customise to adjust the scene.
- For Wallpaper Engine, extract [Winterlight.zip](https://github.com/drhexium/winterlight/releases/latest/download/Winterlight.zip) to a new folder under `wallpaper_engine/projects/myprojects/` with project.json beside index.html. The property bridge has browser coverage. Native Wallpaper Engine playback still needs testing.
- Standalone settings can be bookmarked. Try `index.html?view=rink&snow=45&events=3&fps=30`. Events sets the number of shooting stars per four minutes from 0 to 8. The FPS control supports 15–60. Set `auto=0` for a still camera, `px=0` for automatic pixel sizing, `cycle=1` for a time lapse or `realtime=1` for local time.

## Build and verification

Run `node proofs/performance.cjs` to test preset switching, battery simulation, recovery, caps and playback controls. For benchmarking, run `node proofs/quality.cjs 3 2 1 0` with Chrome and playwright-core. To include a previous build, set `WINTERLIGHT_BASELINE` to its absolute wallpaper.html path and add `baseline` to the arguments. The script replaces the captures and measurement log. WebGL timer queries are enabled only in the test browser.

The installer embeds `installer/Winterlight.ico`. Run `node installer/icon.cjs` with playwright-core and Chrome after editing the SVG. Run `node proofs/settings.cjs` to compare browser and wallpaper controls.

After `npm ci`, run `.\installer\build.ps1` from PowerShell on x64 Windows with .NET Framework 4.8 to rebuild the browser bundle, ZIP and installer. Run `node proofs/desktop.cjs` with playwright-core and Chrome to check input isolation, rendering controls and character poses. See the [walk](proofs/shops.mp4) and [skating](proofs/glide.mp4) captures.

Run `npm ci` and `npm run build` here after editing src. The checked-in bundle runs offline. Run `node pages.mjs` after building to regenerate the GitHub Pages site in `docs/`. The source was adapted from the original xmas_live_gemini/three village project. Winterlight adds a separate emission pass, three scales of bloom, viewer-dependent ice reflections, a snow-covered street material, revised cameras and sky, continuous wind displacement, spatially batched woods, on-demand object picking and wallpaper controls.

At 1× the renderer uses the display resolution. Auto aims for a 960×540 grid at 16:9. It expands the visible world at wider aspect ratios using whole-pixel scaling. This is a continuously simulated 3D scene. The six-second preview is an excerpt. The camera and object motion can change the coverage of single pixels.

The scripts in proofs require playwright-core and Chrome. streets.cjs exercises the sliders and runs two simulated minutes at maximum population. winter.cjs checks the music signal, pause and resume, pet behavior, child runs, and snow density. music.cjs plays all nine carols and measures their loudness. Both music.cjs and movie.cjs use FFmpeg. Pass --shops to capture Merchant Row. lively.cjs uses the executable specified by LIVELY_PLAYER. The 30-second browser sample in [warmed.json](proofs/warmed.json) counts rendered animation ticks at 960×540 after five seconds of warm-up. It does not establish sustained performance on another display or a one-hour memory baseline for this build.

