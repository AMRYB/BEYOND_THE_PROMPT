# Manual introduction and hidden controls — current version

The presentation opens with three unnumbered introduction states followed by **26 numbered content slides** (29 navigation states total). The university seal starts alone at 500 px in the exact screen centre. It stays there until Arrow Right is pressed. The first arrow moves it to 360 px above “UNDER THE SUPERVISION OF / Dr. Aya Hesham”. The second arrow keeps the same image element and moves it to the top before revealing the four presenters and IDs. The third arrow opens HELLO. The former team-screen presentation subtitle and the top borders above Amr and Amira are removed; the lower row borders remain.

There is no footer chapter navigation or arrow-button bar anywhere. Introductions have no counter or progress line; HELLO starts at 01 / 26. Sources and Overview buttons are hidden by default, and keyboard **7** shows/hides them, including when the Denim iframe has keyboard focus. Keyboard navigation and the G/N/F/E shortcuts remain available. Overview and notes identify introductions as INTRO, SUPERVISION and TEAM. Reduced motion skips the emblem movement. Saved v14–v19 settings migrate to v20, removing retired scenes and keeping surviving titles/notes; revised Cybersecurity defaults replace the former headings and scenario.

Content numbering: opening/question/aviation 1–3; public views 4–7; Customer Service 8–13; Web Development 14–17; Cybersecurity 18–22; closing 23–26. Translation and the former THREE TRACKS / PREDICTION–EVIDENCE slides are removed. Keyboard **5** opens TASKS CHANGE. JOBS CHANGE TOO. (numbered 23), including from the focused Denim iframe. Cybersecurity ends with the human-oversight question (21) followed by the new-roles flowchart (22). Aviation (3) now has a cockpit video background.

Direct URL positions include all three introductions: `?slide=1` emblem, `?slide=2` supervision, `?slide=3` team, `?slide=4` HELLO, `?slide=17` Figma, `?slide=19` PocketOS, `?slide=20` Denim, `?slide=24` security question, `?slide=25` security roles, and `?slide=26` first closing slide.

The following sections document earlier revisions and are superseded by this section.

# Automatic track entrances and Denim addition

Current total: 33 content scenes. Every track has an automatic motion-graphics entrance, without an extra scene. Figma, Moltbook, PocketOS and Denim are 15–18. Cybersecurity is 19–23, Translation is 24–27, and synthesis is 28–33. Keyboard 5 jumps to scene 28 in a temporary three-track summary case, hiding Translation and showing THREE TRACKS. Normal navigation shows four tracks. Open ?slide=15 to watch Web Development enter Figma automatically, or ?slide=18 for Denim. Earlier maps below describe prior revisions.

The new scene contains a local WebGPU app and the original supplied creator post in separate tabs. Its two tested, branded dotted QR codes link to the public project and its GitHub source. The 5B token figure remains attributed to the creator. The app’s modified GPL source and full license are available in the Sources overlay. Outer Denim case/creator labels and the tab footer have been removed.

# Current presentation

33 scenes and four tracks. This section supersedes the historical content mapping below.

1: presenters. 2: opening. 3: audience question. 4: aviation. 5–8: public views and employer plans. 9–14: Customer Service, track 01. 15–18: Figma, Moltbook, PocketOS, Denim, track 02. 19–23: Cybersecurity, track 03. 24–27: Translation, track 04. 28–33: synthesis and closing.

Former Data Analysis scenes 15–18 are removed, including their row in the synthesis table. Press G for overview, arrows for navigation, N for notes, F for fullscreen. C starts the manual countdown on scene 17. R resets it. The footer pause and replay controls are removed. Keyboard 5 opens the three-track summary on scene 28.

Footage is local, muted, looped and plays at 0.6× speed. A bounded pool retains one actual video element per source, preserving the playhead across scene changes. It pauses during overlays or while another clip is active, then resumes from its prior position. Only reaching the end of the clip wraps to the beginning.

The header icon is absent on scene 1. Subsequent scenes show the original grid overview button. The compact logo exports are retained as unused alternatives.

Customer Service and Cybersecurity have distinct illustrative motion stories: a duplicate-charge customer conversation with human handoff, and a detected/contained network intrusion. Their graphics contain no browser/device/shield frames. The examples are scripted, not factual incident reports.

The ident plays on entering a different track or opening a direct track link, then automatically reveals the requested scene. It does not play on internal track navigation. Header/footer controls are hidden while it plays. Right/Space/Escape skip it; R replays it while active. Overlays pause it. Reduced motion displays a brief stable title.

Translation now uses a separate illustrative story: a sound waveform becomes English text, a literal Arabic rendering appears, then the performance context changes the intended meaning to Good luck / بالتوفيق. It hands off automatically. The three-track summary changes only the current summary view and does not alter stored defaults or remove Translation scenes.

## Historical guide

# Beyond the Prompt

38 scenes for a live university talk, using the established cinematic design and the five-track content supplied by the user.

## Offline playback

Extract the ZIP completely. Open beyond-the-prompt and run START-OFFLINE.cmd. Keep its server window open. Node.js 22.12 or newer must already be installed. No npm install or internet connection is needed for the supplied production build. All fonts, images and videos are local.

## Navigation

Arrow keys or Space move between scenes. Home and End select the first and last scene. G opens the complete scrollable overview. The footer shows nearby scenes and shortcuts to the first and last. F enters fullscreen. N opens speaker notes in the current window; close them before projecting. E edits titles, notes, presenter and agenda. R resets the current scene, and C starts the nine-second countdown on scene 23. Y and B select Yes or No on scene 2. Pause controls the active footage.

## Order

1–6: original interactive introduction, PUBG gyroscope, aviation, accountability and Yes/No.
7–10: different public views, timelines, risk estimates and employer plans.
11–16: Customer Service.
17–20: Data Analysis.
21–23: Web Development, using Figma, Moltbook and PocketOS in the agreed order.
24–28: Cybersecurity.
29–32: Translation / Transcription.
33–38: synthesis, evidence, oversight and the pilot callback.

## Web Development

Figma and Moltbook retain the original comparison and already-redacted evidence images, with two separate local video montages of about 95 seconds. PocketOS uses a manual countdown. The subtitle stays blurred until zero. The countdown never advances the scene. Footage is illustrative, and the incident remains founder-reported. Recovery followed.

## Editing

New content and its narration are in src/data/talkContent.ts. Scene order and legacy opening scenes are in src/data/presentation.ts. The original opening/story narration is in src/data/speakerNotes.ts. Images are in public/images, footage in public/videos, and the media manifest is in src/data/mediaManifest.ts. Run npm install then npm run build to rebuild after permanent source changes. Browser settings override defaults until reset.

Eight- and ten-scene browser settings migrate their opening and story edits into the new 38-scene order. The default agenda becomes the five supplied tracks.

## Sources and rights

The PowerPoint is a content source, not the design template. Its generic Front-End slides are replaced by the previously agreed real stories. Five unchanged portraits are extracted from the source presentation. See FIVE_TRACKS_CONTENT.md for the mapping, and MEDIA_SOURCES.md for existing footage licenses. The 1903 aviation photograph illustrates early flight, not Sperry’s later demonstration. Predictions, survey intentions and company-reported workload estimates retain their scope. These do not count completed layoffs.

The presentation now exceeds the source deck's original 20-minute pacing. Durations are optional presenter suggestions. Nothing advances automatically.
