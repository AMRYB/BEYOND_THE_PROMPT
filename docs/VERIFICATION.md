# Verification report

Executed 10 October 2026 on the production build served by the included local HTTP server, using bundled Playwright with installed Chrome. The presenter story is: open a local cinematic scene → advance by mouse/keyboard → play local media → interact with a question/phone/countdown → read deliberately opened notes → hand off to the team.

## Results

- Dependency installation completed (82 packages); TypeScript and Vite production build passed.
- 31 presentation checks passed. Raw evidence: `qa-results.json`.
- 21 offline/fallback checks passed. Raw evidence: `offline-qa-results.json`.
- Latest normal run: 0 browser errors. Offline flow: 0 page errors.
- All eight scenes loaded their local video(s); readiness state 4, nonzero video dimensions, muted, unpaused and advancing currentTime were observed.
- Manual countdown reached zero after 9016ms; the scene remained on chapter 7. Reset returned to 09 and hid the revealed result.
- Keyboard Home, End, arrows, Space, Y/B, fullscreen F, overview G, notes N and replay/reset R were exercised.
- Fullscreen entry and exit succeeded in this Chrome environment. Failure handling remains for unsupported environments.
- Overview navigation, backwards navigation, Arabic RTL notes, notes dismissal, persisted name editing, pause/resume and next-scene transitions passed.
- Simulation keyboard and pointer input worked. Forced WebGL context loss exposed the CSS phone fallback.
- A deliberately blocked video retained its poster/failure label and did not prevent navigation.
- A simulated autoplay rejection exposed a Play footage control; restoring browser playback and clicking it started playback.
- Reduced-motion content rendered, and the scene fit 1920×1080, 1280×720 and a 390×844 portrait viewport. Portrait fitting is letterboxed and intended for access, not projector readability.

## Offline methodology

A fresh browser context blocked every request whose hostname was not 127.0.0.1. The built site and all eight scenes rendered and played footage from the local server, with **zero external requests**. This tests operation without internet while the local server remains accessible. It does not claim an operating-system network adapter was physically disconnected. Source-reference links require internet when clicked; they are not involved in rendering.

## Visual review

Screenshots of all eight scenes were captured at 1920×1080. Scenes 2–8, the opening, and the incident reveal were visually inspected. Initial footer overlap in scenes 3, 5 and 8 was corrected and screenshots refreshed. A missing favicon initially produced a browser 404; the local SVG favicon resolved it. Additional images show notes, 1280×720 fitting, portrait letterboxing and WebGL fallback.

## Limits

This is a single-window presenter-notes implementation, deliberately opened with N; it is visible in the projection window if opened there. Close it before speaking to the audience. The physical university projector, dual-window operation and low-end device frame rate were not measured. No unsupported claim of guaranteed 60 FPS is made. Three.js is lazy-loaded; Vite reports its chunk above 500 KB (about 181 KB compressed), kept outside the opening bundle. Five licensed personal-use videos are 720p rather than 1080p. The original PocketOS X post was identified but automated retrieval returned 403; details remain attributed to the founder's reported account.
