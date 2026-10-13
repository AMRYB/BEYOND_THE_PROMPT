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
