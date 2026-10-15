# Verification report

## Three-track release — 15 October 2026

Integrated teammates' commits through 300cd4a. Production build and all seven active local video hashes passed. Browser verification rendered all 29 navigation states (three unnumbered introductions and 26 content slides), checked counters and the overview, and confirmed the removed Translation and summary/evidence slides are absent. Cybersecurity is now XBOW, DARPA, the revised comparison, the human-oversight question, then the new-roles flowchart. Aviation plays the cockpit background. Keyboard 5 reaches the first closing slide; keyboard 7 toggles hidden controls, and both work from the focused Denim iframe. Saved formats v14–v20 were exercised, preserving custom surviving team/Figma/closing titles and closing notes while applying revised Cybersecurity defaults to older versions. Added the missing v14 introduction normalization. No page errors or failed local requests. Screenshots of content 3 and 20–23 were visually inspected at 1920×1080. Evidence: `release-oct15-qa-results.json`. Earlier reports below describe previous releases.

## Translation story and shortcut summary case — 14 October 2026

Production build passed. 26 focused browser checks passed with external runtime requests blocked. Translation has standalone text/speech graphics; its literal rendering changes to the intended meaning after context, pauses with notes and automatically reveals slide 24. Keyboard 5 selects slide 28 with THREE TRACKS and exactly the three non-Translation rows. Footer, overview and notes match; replay retains the case, ordinary navigation/reload restores the full four-track summary, and typing 5 in the editor does not navigate. The same case works from the focused Denim iframe. Reduced-motion handoff remains automatic. No external requests, missing assets or runtime errors. Translation and summary screenshots visually reviewed. Evidence: translation-case-qa-results.json.

## Final XBOW redesign — 14 October 2026

Production build passed. 19 focused checks passed with external runtime requests blocked. Slide 19 emphasizes rank #1 and uses the original site's vector wordmark; all three leaderboard ranks and nine metric values match the published snapshot. Historical U.S. context and human review are visible. Official report and local original evidence are linked. Headline editing, notes, next/previous navigation, keyboard 5, local continuous footage and layout at 1920×1080 and 1280×720 passed. Text/scoreboard do not overlap and remain above the footer. Screenshots visually reviewed. No missing assets, external requests or runtime errors. Evidence: xbow-final-qa-results.json.

## Cybersecurity and Customer Service scenarios — 14 October 2026

Production build passed. 21 focused browser checks passed: each scenario mounts distinct graphics with no browser/device/shield art; the attack packet travels, pauses with notes, is revoked and isolated before the core, and the safe route activates; the customer request and wrong automated reply lead to a visible human handoff and refund confirmation. Both entries automatically reveal their destination slides. The Web scene, keyboard 5 and reduced-motion handoff remain working. No external runtime requests, missing local files or page errors. Timed screenshots reviewed for attack/containment and automated/human conversation phases. Evidence: workspace work/track-stories-qa/report.json.

## Automatic track entrances — 14 October 2026

Production build passed. 48 focused browser checks passed with external runtime requests blocked. The overview contains 33 content scenes and no separate intro chapter. All four tracks display their matching entrance, hide header/footer controls, then automatically reveal the exact destination scene. Internal navigation does not replay the entrance. Overlays pause it; skipping, R replay, cancellation without a late callback, direct links and reduced-motion handoff work. Keyboard 5 still selects scene 28. Saved v13/v12/v11 titles and notes migrate to v14 with 33 scenes. No external runtime requests, missing local files or page errors. All track graphic variants visually reviewed. Evidence: workspace work/track-transitions-qa/report.json.

## Motion graphics revision — 14 October 2026

The earlier title effect was replaced with a sequenced graphic ident. Production build passed; 18 focused browser checks passed. Code glyph, assembled browser, responsive devices and camera depth were observed at separate moments; screenshot states were visually reviewed. The sequence pauses and resumes with notes, completes with a centered readable title, and replays on revisiting or R. Figma still follows it, and keyboard 5 still reaches slide 28. Reduced-motion mode shows a stable title. No external runtime requests or page errors. Evidence: workspace work/motion-ident-qa/report.json and timed screenshots.


## Web Development intro and Denim cleanup — 14 October 2026

Production build passed. 31 focused browser checks passed with external runtime requests blocked: centered intro immediately after scene 14, readable animated title, overlay animation pause and reduced-motion behavior, the same background video continuing into Figma, 34-scene ordering, requested Denim labels removed, both QR assets retained, the enlarged local WebGPU demo rendering, original post tab retained, source archive accessible in Sources, and keyboard 5 selecting scene 28 from both the presentation and the focused iframe. Saved v11/v12 titles and notes migrated correctly to v13 with the inserted scenes. No missing local assets or runtime errors. Visual screenshots checked for intro and Denim layout. Evidence: workspace work/web-intro-qa/report.json.

## Ten-scene update — 12 October 2026

38 checks passed on the built presentation with all external runtime requests blocked. Evidence: `update-v5-qa-results.json`. All ten scenes played local footage. Each new story background exceeds 90 seconds. Documentary images loaded; story diagrams stayed above the footer. Overview and progress use ten scenes. End reaches scene 10. C triggers the manual countdown in scene 9; its subtitle blur clears at zero and resets. New Egyptian Arabic notes and older eight-scene browser settings were checked for correct ordering and preservation of custom fields. No browser errors were recorded. Screenshots show all ten scenes, the incident reveal, the overview and Figma at 1280×720.

The new stock-video masters passed complete ffmpeg decode checks. Their sources, licenses and exact probes are in `STORY_VIDEO_SOURCES.md` and `story-video-provenance.json`. Original documentary image attribution is in `STORY_IMAGE_SOURCES.md`.

## Update checked 11 October 2026

34 focused browser checks passed on the updated production build, including real media duration and playback beyond 90 seconds, full-stage question/PUBG footage, clean choices, requested text removal, all eight scenes, scene 5/6 content and notes order, unchanged scene 4 source, overview order, keyboard gyroscope input, manual countdown, migration of older saved names/titles/notes, preservation of custom agenda, save/reset behavior, zero external requests in the blocked-network context, and zero browser errors. Raw evidence: `update-v3-qa-results.json`. Both new MP4 files passed complete ffmpeg decode checks. Exact media probes and provenance are retained alongside this report. A final brightness-only CSS adjustment was visually checked on scene 3 after this run.

The earlier checks below document the original presentation before subsequent requested visual edits. The current video inventory has four remaining native 720p Restricted clips, plus the new 1080p workplace montage and PUBG cinematic background.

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


## Revision4 offline verification

Focused checks in update-v4-qa-results.json verify95-second trimmed footage, removed labels, retained45px spacing, phone input, idle/running/completed/reset blur states, accessibility state, and offline operation with no external requests. Updated screenshots show scenes3/4 and incident before/after.
