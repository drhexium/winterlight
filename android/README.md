# Winterlight for Android

[Download Winterlight.apk](https://github.com/drhexium/winterlight/releases/download/android-v1.2.0/Winterlight.apk) · [Release and checksum](https://github.com/drhexium/winterlight/releases/tag/android-v1.2.0)

Requires Android 9 or newer and a launcher with live wallpaper support. Install the APK, open Winterlight, choose Village or Forest camp and tap **Preview & set wallpaper**. Android asks where to apply the wallpaper. Lock screen support depends on the device. Open the app again to adjust the active wallpaper.

## Lock screen

Android's live wallpaper picker controls the available destinations. Some phones apply a live lock screen to both screens. On Android 14 and later Winterlight displays the reported destination when available.

**Lock screen only · still image** opens a confirmation before applying the selected scene and time as a fixed portrait image. This uses the Set Wallpaper permission with the lock flag only. It leaves the existing home wallpaper in place, even if it is already Winterlight. To change the home screen separately, choose another home wallpaper in your launcher.

## Home and Showcase

Long-press an empty space on the home screen, choose **Widgets** and drag **Winterlight Showcase** to a new page at the far right. Tap **Fullscreen** on the widget to hide the dock, search bar and system bars. Tap again or swipe right to return.

On launchers that report page positions, Winterlight switches profiles automatically on the last page while the widget is installed and automatic switching is enabled. If you add more pages, move the widget to the last one. On other launchers, tap the widget or open fullscreen from Winterlight settings.

| Profile | Brightness | Contrast | Saturation |
| --- | ---: | ---: | ---: |
| Home | 90% | 110% | 100% |
| Showcase | 100% | 120% | 110% |

These defaults are independently adjustable. Home shades the upper and lower edges to help icons stand out. Showcase removes that shading and keeps motion going while visible, subject to Still mode, battery and thermal limits. Fullscreen uses the active system wallpaper.

## Motion and power

- **Adaptive 3D** uses a private virtual display and an offline WebView. A snow scene appears first. After 750 ms of visibility on Home (immediately in Showcase), the 3D scene begins loading. A capable WebGL 2 renderer with floating-point color support is required for 3D. Android System WebView should be up to date. The app falls back to animated snow if 3D cannot start.
- **Snow only** animates snow and optional camera sway over artwork rendered from Winterlight. It runs at up to 15 FPS. **Still** disables continuous animation. The lightweight views have day, dusk and night images. Local clock chooses one on activation. Full 3D updates sunlight continuously while playing.
- On regular home pages, **Rest after** freezes the frame after 10, 20 or 60 seconds. The default is 20. Choose **While visible** for continuous playback on the visible home screen. A new visibility event, wake or home-screen touch reported by the launcher restarts motion. The 3D frame limit is 15, 30 (default) or 60 FPS. Thermal and adaptive limits can reduce it.
- Android visibility, interactive state and physical display state gate playback. Hiding cancels animation, pauses WebView and detaches the display surface. A paused scene can remain in memory for quick resume. Android can reclaim it under memory pressure. Battery Saver and severe thermal pressure (Android 10+) switch to still artwork.
- An app or launcher that leaves the wallpaper visible, including a transparent overlay, can keep it playing until the inactivity timeout. Some launchers do not forward touches. No camera, microphone, usage access, wake locks, network, analytics or background polling. The web renderer only receives bundled content. The mobile app is silent.

## Verification

The signed release was installed and selected through Android's live wallpaper picker on an Android 14 x86_64 emulator at 720×1560. The installed village resumed drawing after a tap and after returning from Android Settings. After the 20-second timeout, the app's Android gfxinfo frame count held at 1368 across a four-second check and stayed unchanged over a further six-second check behind Settings. In the hidden sample the app process accumulated zero CPU ticks and its WebView renderer accumulated two. A development build also held its frame count steady during screen-off and Battery Saver checks and rendered the 3D camp. These samples measure frame submissions and process time. Physical-device battery drain and GPU power were not measured.

To repeat, use `adb shell dumpsys gfxinfo io.github.drhexium.winterlight` and compare **Total frames rendered** while active, after resting, behind another opaque app and after wake. Keep the settings activity closed while taking samples. Check `adb logcat -s Winterlight:I` for renderer transitions.

## Build

Use JDK 17, Android SDK 34 with build tools 34.0.0 and Gradle 8.9. Set ANDROID_HOME to the SDK location. From the repository root run `npm ci`, `npm run build` and `gradle -p android assembleDebug lintDebug`. Install the APK under `android/build/outputs/apk/debug`. The app packages the existing wallpaper HTML and JavaScript. Rebuild the static artwork with `node android/art.cjs` using Chrome and playwright-core when changing scene art.

For a signed build, set WINTERLIGHT_KEYSTORE to a private keystore path and WINTERLIGHT_PASSWORD to the store and key password in the build environment. Use the key alias `winterlight`. Run `gradle -p android assembleRelease lintRelease`. Keep the signing key private and backed up. Android requires the original signing identity for updates.
