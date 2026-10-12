# Research and implementation choices

Research date: 10 October 2026.

## Capabilities reviewed

- Installed Sites skill: static hosting, source synchronization, private deployment and local preview workflow. Used for registration and publication.
- Installed React best-practices skill: effect cleanup, lazy loading, typed inputs, keyboard accessibility and browser storage validation.
- Installed verification skill: follow the complete presenter flow through local assets and rendered output.
- Computer-use skill inspected; native desktop automation was unnecessary. Playwright browser tests were explicitly requested in the supplied brief and the bundled runtime was available.
- [Skills catalog](https://skills.sh/) reviewed without installing third-party skills or running unknown scripts.

## Visual references and libraries

- [Awwwards](https://www.awwwards.com/) and [Codrops](https://tympanus.net/codrops/): editorial scale, intentional scene composition, restrained technical lines and cinematic masking informed an original design. No template or existing site was copied.
- [GSAP timelines](https://gsap.com/docs/v3/GSAP/gsap.timeline/): used scoped contexts, sequencing and staggering for replayable type reveals; context cleanup prevents accumulated timelines.
- [Three.js](https://threejs.org/docs/): used only for the pointer/keyboard-driven phone simulation. Loaded when the gyroscope scene opens; geometry, material, texture, renderer and animation loop are cleaned up on departure. CSS fallback remains available if WebGL fails.
- [Motion](https://motion.dev/) and [React Bits](https://www.reactbits.dev/) reviewed. No additional animation library was needed alongside GSAP and CSS; avoiding redundant dependencies supports reliability.
- Typography: local Space Grotesk and Noto Sans Arabic. Black, white, restrained cyan and incident red connect all scenes.

## Factual references

- [Smithsonian — The Secret History of Drones](https://airandspace.si.edu/air-and-space-quarterly/issue-12/secret-history-of-drones): supports Sperry gyrostabilizer development in 1913 and the 18 June 1914 demonstration. The headline's 1912–14 range reflects the early period, while the precise supporting claim uses the source's dates.
- [Airbus — Automatic Landings in Daily Operation](https://safetyfirst.airbus.com/automatic-landings-in-daily-operation/) and [Airbus's source PDF, issue 12](https://safetyfirst.airbus.com/app/themes/mh_newsdesk/pdf/safety_first_12.pdf): certified autoland capability and operational prerequisites. No claim that autopilots cannot land.
- [PocketOS incident record](https://ai-incident.org/incidents/pocketos-agent-deletes-production-database-and-volume-backups): clearly attributes details to the founder; reports recovery, rather than permanent cessation. It points to the original account.
- [Founder’s original post](https://x.com/lifeof_jer/status/2048103471019434248): identified through the incident record. Automated retrieval returned 403; the exact original text was not independently retrieved.
- [The Guardian — April 2026 report](https://www.theguardian.com/technology/2026/apr/29/claude-ai-deletes-firm-database): secondary corroboration that this was publicly reported. Presentation wording distinguishes reported details from independently reproduced evidence. No article text is reproduced.

The slide incident chain is a paraphrased narrative reconstruction, not a forensic trace. The real lesson is the blast radius made possible by credentials, environment isolation and deletion/backup controls. The employment comparison avoids predictions that humans or AI will permanently own any particular category of task.

See MEDIA_SOURCES.md for media candidates, downloads, licenses, exact dimensions and known limitations.


## Added stories

Figma: company retrospective, 17 July 2024: https://www.figma.com/blog/inside-figma-a-retrospective-on-make-designs/ ; original comparison by Andy Allen, 1 July 2024: https://x.com/asallen/status/1807675146020454808 . Cause is attributed to Figma's review of its design-system assets. No lawsuit or permanent feature closure is asserted.

Moltbook: primary responsible-disclosure report, 2 February 2026: https://www.wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys . The presentation distinguishes agent tokens from human victims, exposure from confirmed theft, and publishable keys from missing access controls. The founder's AI development claim is attributed in notes.
