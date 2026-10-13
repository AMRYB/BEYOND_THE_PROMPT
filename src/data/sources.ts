import {talkContent} from './talkContent';
const originalSources = [
  {title:'XBOW: original U.S. leaderboard snapshot',publisher:'XBOW · June 2025',url:import.meta.env.BASE_URL+'images/xbow-us-leaderboard-original.jpg',note:'Unmodified image from the original XBOW article. The slide retains all three reputation, signal and impact values, with a native vector wordmark from the same site. Findings were reviewed by the XBOW security team before submission.'},
  {title:'Offline adaptation: matching source and GPL license',publisher:'Local source archive',url:import.meta.env.BASE_URL+'demos/denim-source.zip',note:'Full modified source, original GPL-3.0 license, bundled assets and font licenses for the offline demo.'},
  {title:'Break That Denim: original project and source',publisher:'Scott / scottstts',url:'https://github.com/scottstts/Break-That-Denim',note:'The original GPL-3.0 WebGPU simulation. An adapted standalone offline build and matching source archive are included.'},
  {title:'Creator post supplied with the presentation',publisher:'Scott / @scottstts',url:import.meta.env.BASE_URL+'images/denim-creator-post.png',note:'User-supplied screenshot: the creator reports 5 billion Opus 5.5 tokens. This is a reported usage figure; no cost or token-category breakdown was supplied.'},
  {
    title: "Figma: what went wrong with Make Designs",
    publisher: "Figma · Noah Levin · 17 July 2024",
    url: "https://www.figma.com/blog/inside-figma-a-retrospective-on-make-designs/",
    note: "Figma attributed the similarity to insufficiently reviewed design-system assets. The feature was paused, then returned as First Draft.",
  },
  {
    title: "Original weather-app comparison",
    publisher: "Andy Allen · 1 July 2024",
    url: "https://x.com/asallen/status/1807675146020454808",
    note: "Original public comparison: Apple Weather on the left; generated Figma layouts on the right.",
  },
  {
    title: "Moltbook: exposure and responsible disclosure",
    publisher: "Wiz · Gal Nagli · 2 February 2026",
    url: "https://www.wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys",
    note: "Researchers verified missing database access controls. A publishable key in a frontend is not itself a secret leak; permissions determine what it can access. The issue was patched.",
  },
  {
    title: "PUBG cinematic footage and creator guidelines",
    publisher: "PUBG: BATTLEGROUNDS · © KRAFTON, Inc.",
    url: "https://pubg.com/en/clause/content_creation_guideline",
    note: "An excerpt from the official 2022 cinematic trailer is used as a muted educational background. This independent presentation is not an official PUBG production. The interactive phone demonstrates a sensor; it is a separate simulation.",
  },
  {
    title: "Sperry & the origins of aircraft stabilization",
    publisher: "Smithsonian · National Air and Space Museum",
    url: "https://airandspace.si.edu/air-and-space-quarterly/issue-12/secret-history-of-drones",
    note: "Gyrostabilizer developed in 1913; demonstration on 18 June 1914.",
  },
  {
    title: "Automatic landing and flight crew responsibilities",
    publisher: "Airbus · Safety First",
    url: "https://safetyfirst.airbus.com/automatic-landings-in-daily-operation/",
    note: "Certified automatic landing depends on aircraft, airport and operational conditions.",
  },
  {
    title: "PocketOS production incident",
    publisher: "Jeremy Crane · founder’s public account",
    url: "https://x.com/lifeof_jer/status/2048103471019434248",
    note: "Founder-reported incident, April 2026. Original post identified; automated retrieval unavailable. The nine-second sequence is a presentation reconstruction, not a measured incident replay.",
  },
  {
    title: "PocketOS report and recovery",
    publisher: "The Guardian · 29 April 2026",
    url: "https://www.theguardian.com/technology/2026/apr/29/claude-ai-deletes-firm-database",
    note: "Secondary reporting of the founder’s account. No claim that PocketOS permanently ceased operating.",
  },
];

export const sources=[...originalSources,...Array.from(new Set(talkContent.flatMap(c=>c.links))).filter(url=>!originalSources.some(s=>s.url===url)).map(url=>({title:new URL(url).hostname.replace(/^www\./,''),publisher:'Five-track research',url,note:'Source retained from the supplied presentation or verified during adaptation. See the relevant speaker notes for context.'}))];
