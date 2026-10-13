# BEYOND_THE_PROMPT

## Beyond the Prompt — The Risks of AI

36 cinematic, interactive presentation scenes for a live university talk. Local real footage, Egyptian Arabic notes, GSAP animation, manual nine-second countdown, editable browser settings and offline production build.

**Start the supplied build:** `node serve.cjs`, then open http://127.0.0.1:4173 . On Windows you can double-click `START-OFFLINE.cmd`. Node.js must be installed first; npm packages are not needed to run the prebuilt version.

**Develop:** `npm ci` → `npm run download-media` → `npm run dev` . **Validate/build:** `npm run check` → `npm run build` . **Preview:** `npm run preview` .

Use arrows/Space to navigate, F for fullscreen, G for overview, N for notes, R for replay/reset, and C to start the countdown on scene 23. Names, agenda, headline and notes can be edited using the E keyboard shortcut; permanent defaults are in `src/data`.

Read [the presentation guide](docs/PRESENTATION_GUIDE.md), [media source and license inventory](MEDIA_SOURCES.md), [research notes](docs/RESEARCH.md) and [verification report](docs/VERIFICATION.md). Local preview screenshots are excluded from Git.

Four stock clips are 720p personal, non-commercial Mixkit Restricted assets for this educational presentation. Replace them before commercial use. The PocketOS sequence is a founder-reported case and uses illustrative footage. Original X post identification is documented; automated access was unavailable. No runtime internet dependency or AI-generated video is used.

Updated presentation: Amr Yasser, clean YES/NO choices, 95-second workplace montage, 95-second official PUBG cinematic background, and scenes 5/6 reordered. Footage source records are in docs/WORKPLACE_MEDIA_SOURCES.md and docs/PUBG_SOURCE.md.


New story sequence: scene 7 Figma → scene 8 Moltbook → scene 9 PocketOS. Press C in the PocketOS scene to start the manual countdown. Historical images and two separate 95-second video backgrounds are local. Source records are in docs.


## Five-track version · October 2026

The current presentation has 36 scenes adapted from the supplied 35-slide content deck. Press G for the complete overview. Web Development is scenes 19–21: Figma, Moltbook, PocketOS. Run START-OFFLINE.cmd after extracting the ZIP. All required footage, images and fonts are bundled. Node.js must already be installed for the local server. The original PowerPoint is used as a content source; this package delivers the cinematic interactive website.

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
