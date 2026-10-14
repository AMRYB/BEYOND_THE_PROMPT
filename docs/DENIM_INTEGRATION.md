# Break That Denim integration

Content slide: 17, directly after PocketOS; URL position `?slide=20` includes the three unnumbered introductions. Total: 32 content slides. Part of Web Development track 02.

Original website: https://denim.scottsun.io/
Original repository: https://github.com/scottstts/Break-That-Denim
Pinned revision: 3d25411c2c9d32bbc1d0dc1328822b1b4019639a
License: GPL-3.0-only. Copy in public/demos/denim/LICENSE.txt.
Matching adapted source: public/demos/denim-source.zip.

The local standalone app is in public/demos/denim and copied into dist by the main build. No runtime CDN or online service is required. Assets include drape data, floor textures, the staged creature model, authored clip, audio samples, fonts and their OFL notices. The model was absent from the repository and restored from the original public deployment. Local fonts come from the official google/fonts repository.

Modifications: /demos/denim/ base path, corrected worker/stage asset URLs, local Anton and Oswald fonts, pause/resume messages and navigation key forwarding. The original wordmark is hidden only in presentation embeds. Original simulation and rendering algorithms are unchanged. The embedded app stops work while its story tab or the presentation overlays are visible, and unloads when leaving the scene.

The 5B Opus 5.5 token claim comes from the user's attached creator-post screenshot, copied unchanged to public/images/denim-creator-post.png. No detailed usage log or monetary cost is available. Speaker notes, Sources and the original story screenshot identify the figure as creator-reported.

QR design: valid high-error-correction matrices, dotted dark modules with the logo silhouette expressed through module color, preserved finder patterns and quiet zones, and a central original project/GitHub mark. Both links are decoded with jsQR at 600, 260, 210 and 200 pixels. Original site icon: repository public/logo.png. GitHub mark: https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png.

Presentation controls: arrows, Home/End, G, N, F, 5 and 7 are forwarded from the embedded canvas to the parent presentation. Key 7 toggles the otherwise hidden Sources and Overview buttons; holding it does not toggle repeatedly. The matching modified `src/main.ts` is included in the GPL source archive. The original application's reset and staged experience controls remain. Desktop Chrome with WebGPU is the intended environment.

The tab footer and outer case/creator labels are removed. The source archive and license remain available in the Sources overlay. Keyboard 5 jumps to the three-track summary (content slide 27), including from inside the demo.
