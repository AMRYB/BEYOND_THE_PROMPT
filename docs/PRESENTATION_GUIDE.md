# Beyond the Prompt

A ten-scene presenter-controlled presentation. React, TypeScript, Vite, GSAP, Three.js and local HTML5 footage. No runtime CDN, external API, generated video, sound or automatic slide advancement.

## Run

Install Node.js 22.12+ before classroom use. From this project folder:

```powershell
npm install
npm run dev
```

The development URL is printed in the terminal. To prepare production:

```powershell
npm run check
npm run build
node serve.cjs
```

Open http://127.0.0.1:4173 in Chrome or Edge. The included `dist` folder is already built. On Windows, `START-OFFLINE.cmd` starts the local server and opens that URL. Keep its terminal open. Do not open `dist/index.html` directly: ES modules need an HTTP server.

## Present

The website opens directly in presentation mode. Press F for fullscreen, or maximize the browser if fullscreen is unavailable. Use a 16:9 projector for the intended composition. Other aspect ratios preserve the entire scene with letterboxing. Small portrait screens fit the scene; landscape is recommended for readable presentation controls.

| Key | Action |
| --- | --- |
| Right / Space | Next scene |
| Left | Previous scene |
| Home / End | First / last scene |
| F | Toggle fullscreen |
| G | Chapter overview |
| N | Open speaker notes |
| E | Edit presentation |
| R | Replay animation; reset incident countdown |
| C | Start nine-second countdown in scene 9 |
| Y / B | Select Yes / No in scene 2 |
| Escape | Close overlay; exit fullscreen |

The bottom arrows and numbered chapter controls provide mouse navigation. Pause/resume footage and replay controls are beside them. In scene 3, move the pointer over the phone or focus it and use arrow keys. Those keys tilt the simulation while it has focus; Tab returns to other controls.

The countdown is a manually triggered narrative reconstruction. It holds the current scene at zero. Press R to reset, then C to start again. It never advances the presentation.

## Notes

Notes contain the Egyptian Arabic script from the supplied brief, English terminology, pause cues, suggested timing, reminders, a next-scene label and elapsed presentation time. N deliberately opens a single-window presenter overlay. Close it before projecting: these notes are visible in that window. They never open automatically. The elapsed clock starts when the page loads. Reload before delivery to reset it.

## Edit

Press E to edit title, presenter name, team name, agenda, current scene headline and current scene notes. Save on this device stores changes in that browser. Restore defaults removes saved browser edits. For portable permanent edits:

- `src/data/presentation.ts`: title, names, team agenda, scene titles, suggested durations.
- `src/data/speakerNotes.ts`: narration and reminders, kept separately from scene markup.
- `src/data/mediaManifest.ts`: video/poster mappings.
- `src/data/sources.ts`: factual references.
- `src/components/Scenes.tsx`: scene-specific supporting copy and diagrams.

Use short headlines; line breaks are supported. Agenda is designed for five entries. Substantial content length changes should be checked on the projector. Rebuild after source edits. Saved browser edits take precedence until Restore defaults is used.

## Replace footage

Put a legally licensed H.264 MP4 in `public/videos` and a JPEG poster in `public/posters`. Update the manifest or retain the existing filenames. Muted, looped playback starts only on the active scene. Inactive scene components unmount and pause; only the next scene's media is preloaded. The same server clip supports scenes 7 and 8. Use a local file, record its source/license and rebuild. Mixkit Restricted files in this version are for this personal, non-commercial educational project; replace them before commercial repurposing.

Example optimization:

```powershell
ffmpeg -i input.mp4 -t 95 -an -vf "scale=1920:-2,fps=24" -c:v libx264 -crf 24 -movflags +faststart public/videos/replacement.mp4
ffmpeg -ss 2 -i public/videos/replacement.mp4 -frames:v 1 public/posters/replacement.jpg
```

Some supplied clips are native 720p. They are not advertised as 1080p. See `MEDIA_SOURCES.md` for exact dimensions, licenses and sources.

## Offline classroom preparation

1. Copy this project or the offline ZIP to the classroom computer; extract it.
2. Ensure Node.js is installed before disconnecting. The prebuilt app needs no npm installation to run with `node serve.cjs`.
3. Disconnect internet, start `START-OFFLINE.cmd`, and visit all ten scenes once.
4. Check the videos, choose fullscreen and rehearse the countdown.
5. Set your name/team and save. Close notes before the audience sees the screen.

Fonts, videos, posters, scripts, styles and the archive image are local. A WebGL failure switches the phone to a CSS perspective simulation. Playback failures retain the poster and expose a manual play control or failure label. Reduced-motion preferences disable transition animation; manual phone input remains available. Source links naturally need internet, but presentation rendering does not.

## Factual scope

The aviation footage and 1903 photograph illustrate aviation history; the photo is not a photograph of Sperry's 1914 demonstration. The Smithsonian source supports 1913 development and 1914 demonstration. Certified autoland exists under appropriate conditions.

The PocketOS sequence is attributed to its founder's account, with secondary reporting and an incident record. The original X post was identified but could not be retrieved automatically. The server footage is illustrative; the countdown is not a recording or independently measured replay. Recovery followed. The lesson concerns permissions, isolation, destructive-action review and backup safeguards.


Opening cleanup: branding header, live label, chapter heading, team credit, side caption, opening quote, keyboard hint, and settings/notes/fullscreen buttons have been removed. Keyboard shortcuts remain available; E opens editing, N opens notes, F toggles fullscreen.


## Latest update

The presenter is Amr Yasser. Scene 2 uses a 95.124349-second montage of eight distinct real programmer shots; YES/NO choices have no numeric prefixes or response caption. Scene 3 has a full-stage 98-second official PUBG cinematic background with no gameplay HUD; the removed footage disclaimer is replaced by source credits in the Sources overlay and docs/PUBG_SOURCE.md. Scene 4 is unchanged. Scene 5 now covers automation/accountability and scene 6 covers Yes and No. Notes, titles, overview thumbnails and media preloading follow that order. Older browser settings are migrated to the new name/order; subsequent edits use a new browser storage key.


Revision4: PUBG footage now starts3seconds later and lasts95seconds. Gyroscope numeric readouts, aim caption and decorative dot are removed; their vertical space is retained. Aviation footage/archive labels are removed. The incident subtitle stays blurred until the nine-second countdown completes; Reset re-blurs it. Reconstruction/disclaimer text and the founder-reported date suffix are removed from the projected scene. Factual source attribution remains in Sources and research documentation.


## Current story order

1. Hello
2. AI replacement question
3. Gyroscope
4. Aviation
5. Automation/accountability
6. Yes and No
7. Figma
8. Moltbook
9. PocketOS / manual nine-second countdown
10. Handoff / agenda

Older eight-scene settings are migrated by inserting the new stories before PocketOS. Custom names, agenda, titles and notes remain associated with their original scenes. Notes include Egyptian Arabic narration for both new stories. C starts the countdown only on scene 9. Home/End, arrows, overview, progress and next-scene preview all follow the ten-scene order.
