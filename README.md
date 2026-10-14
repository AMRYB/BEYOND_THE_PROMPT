# BEYOND_THE_PROMPT

## Beyond the Prompt — The Risks of AI

33 cinematic, interactive presentation scenes for a live university talk. Local real footage, Egyptian Arabic notes, GSAP animation, manual nine-second countdown, editable browser settings and offline production build.

**Start the supplied build:** `node serve.cjs`, then open http://127.0.0.1:4173 . On Windows you can double-click `START-OFFLINE.cmd`. Node.js must be installed first; npm packages are not needed to run the prebuilt version.

**Develop:** `npm ci` → `npm run download-media` → `npm run dev` . **Validate/build:** `npm run check` → `npm run build` . **Preview:** `npm run preview` .

Use arrows/Space to navigate, F for fullscreen, G for overview, N for notes, R for replay/reset, and C to start the countdown on scene 17. Names, agenda, headline and notes can be edited using the E keyboard shortcut; permanent defaults are in `src/data`.

Read [the presentation guide](docs/PRESENTATION_GUIDE.md), [media source and license inventory](MEDIA_SOURCES.md), [research notes](docs/RESEARCH.md) and [verification report](docs/VERIFICATION.md). Local preview screenshots are excluded from Git.

Four stock clips are 720p personal, non-commercial Mixkit Restricted assets for this educational presentation. Replace them before commercial use. The PocketOS sequence is a founder-reported case and uses illustrative footage. Original X post identification is documented; automated access was unavailable. No runtime internet dependency or AI-generated video is used.

Updated presentation: Amr Yasser, clean YES/NO choices, 95-second workplace montage, 95-second official PUBG cinematic background, and scenes 5/6 reordered. Footage source records are in docs/WORKPLACE_MEDIA_SOURCES.md and docs/PUBG_SOURCE.md.


New story sequence: scene 7 Figma → scene 8 Moltbook → scene 9 PocketOS. Press C in the PocketOS scene to start the manual countdown. Historical images and two separate 95-second video backgrounds are local. Source records are in docs.


## Five-track version · October 2026

The current presentation has 33 scenes adapted from the supplied 35-slide content deck. Press G for the complete overview. Web Development is scenes 15–18: Figma, Moltbook, PocketOS and Denim. Run START-OFFLINE.cmd after extracting the ZIP. All required footage, images and fonts are bundled. Node.js must already be installed for the local server. The original PowerPoint is used as a content source; this package delivers the cinematic interactive website.

## Low-bandwidth setup

Videos and local preview screenshots are excluded from the current Git tree. Fonts, portraits, posters and the custom university glass logo remain included. The video download manifest points to exact copies already published in this repository at commit `367dd2aa1b1603e863461f1f18c6ec9aa1287f03`; it restores the edited clips without downloading larger source footage or requiring FFmpeg. Licenses and credits remain in MEDIA_SOURCES.md.

```powershell
git clone --depth 1 https://github.com/AMRYB/BEYOND_THE_PROMPT.git
cd BEYOND_THE_PROMPT
npm ci
npm run download-media
npm run build
.\START-OFFLINE.cmd
```

The eight active videos total about 47.2 MiB. Existing verified files are skipped, so rerunning the download command does not download them again. `npm run check-media` verifies local files without network access. `npm run download-media -- --all` also restores the two retired videos (about 72.1 MiB total); the presentation does not require them.

Older Git history still contains about 72.1 MiB of videos and 18.8 MiB of screenshots. Use `--depth 1` for new clones to avoid transferring those historical assets. Removing files from the current tree does not erase repository history. The archived media commit must remain available for the downloader. No force push or history rewrite is needed.

Prompt for another coding assistant: "Set up this presentation using a shallow clone. Run npm ci, npm run download-media, npm run check-media and npm run build. Do not redownload existing verified media, commit public/videos or docs screenshots, or fetch the full Git history."

For a private repository, media downloads require GitHub access. The downloader uses the Git credential helper already used for the clone; it never writes credentials to the repository. Sign in through Git first if credentials are unavailable.


## Current offline presentation

Slide 19 presents XBOW's June 2025 U.S. leaderboard result with a large #1, the original vector wordmark, and a native comparison table. All original values and the unchanged evidence image are retained. See docs/XBOW_SOURCE.md.

33 scenes, four tracks: Customer Service (01), Web Development (02), Cybersecurity (03), Translation / Transcription (04). Former Data Analysis scenes 15–18 are removed. Each of the four tracks has an automatic motion-graphics entrance when entered from another track. These entrances are transitions, not extra scenes. Web Development examples are scenes 15–18.

The first scene has no header control. From scene 2, the original overview grid button is visible. Press G to open the overview. Footer pause and replay buttons are removed. R resets the countdown on scene 17. Keyboard 5 opens scene 28 as a three-track summary: Translation is omitted and the headline reads THREE TRACKS. Normal navigation opens the full four-track summary.

Local video elements are reused by source across scenes, keep their playhead, run at 0.6× speed, and loop at the natural end. Reopening a clip resumes its position. Next-scene preloading uses that same bounded pool.

Projected scene focus outlines are hidden. Web story track headings align on the left, without date labels. Portrait crops on the risk scene center Elon Musk and show a fuller Geoffrey Hinton portrait.


## Denim live example

The current presentation has 33 scenes. Scene 18 follows PocketOS and contains Break That Denim, an original WebGPU fabric-tearing application by Scott. The demo tab runs an adapted, entirely local standalone build. The story tab displays the supplied creator post. The reported 5B token figure is attributed to the creator, without an inferred monetary cost. Two tested dotted QR codes link to the original website and repository.

The application requires a recent browser with WebGPU and a compatible GPU. Its GPL-3.0 license and matching modified source are bundled in public/demos/denim-source.zip. See docs/DENIM_INTEGRATION.md. The original engine is unchanged; deployment paths, local fonts, embedded wordmark visibility and presentation keyboard/visibility bridges differ.

All four tracks have automatic graphic entrances. Web Development retains its assembled interface, devices and camera movement. Cybersecurity now has a scripted network intrusion: unknown source, scan, attack packet, relay anomaly, revoked session and a safe alternate route. Customer Service has a scripted duplicate-charge conversation: irrelevant automated reply, failed resolution, transfer to a human and refund confirmation. These two stories use standalone abstract vector motion, with no browser, device or shield frames. Translation has a distinct text/speech story: a literal translation of Break a leg becomes Good luck / بالتوفيق after the performance context is added. These are illustrative scenarios, not records of actual incidents.

Each entrance reveals the track title and automatically opens the requested content scene after about 10–12 seconds. Header/footer controls are hidden during the entrance; navigation inside the same track does not replay it. Right/Space/Escape can skip it. R replays it while active. G/N/E open overlays and pause it. Direct links receive the entrance and retain their requested slide. Reduced motion briefly shows a stable title. No extra scenes are added.

The three-track summary is a temporary navigation case. It does not delete the Translation track or change saved headline/note defaults. The summary footer, overview and speaker notes match the selected case; ordinary navigation or reloading restores the full summary. The shortcut also works from the embedded Denim demo.
