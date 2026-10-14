import {presentation} from './presentation';
import {talkContent} from './talkContent';
export const media = {
  hardware: { src: "/videos/hardware.mp4", poster: "/posters/hardware.jpg" },
  developer: { src: "/videos/developer.mp4", poster: "/posters/developer.jpg" },
  question: { src: "/videos/workplace-95.mp4", poster: "/posters/workplace-95.jpg" },
  gaming: { src: "/videos/gaming.mp4?v=4", poster: "/posters/gaming.jpg?v=4" },
  aviation: { src: "/videos/aviation.mp4", poster: "/posters/aviation.jpg" },
  cockpit: { src: "/videos/cockpit.mp4", poster: "/posters/cockpit.jpg" },
  collaboration: {
    src: "/videos/collaboration.mp4",
    poster: "/posters/collaboration.jpg",
  },
  server: { src: "/videos/server.mp4", poster: "/posters/server.jpg" },
  future: { src: "/videos/server.mp4", poster: "/posters/server.jpg" },
  figma: { src: "/videos/figma-background.mp4", poster: "/posters/figma-background.jpg" },
  moltbook: { src: "/videos/moltbook-background.mp4", poster: "/posters/moltbook-background.jpg" },
};
export type MediaKey = keyof typeof media;

const openingMedia:MediaKey[][]=[['hardware'],['question'],['gaming'],['cockpit','aviation'],['collaboration'],['cockpit','developer']];
export const sceneMedia:MediaKey[][]=presentation.scenes.map(s=>s.kind==='denim'?['figma']:s.kind==='presenters'||s.kind==='supervision'||s.kind==='logo'?['hardware']:s.kind==='talk'?[talkContent.find(c=>c.sourceSlide===s.sourceSlide)!.video]:s.kind==='figma'?['figma']:s.kind==='moltbook'?['moltbook']:s.kind==='incident'?['server']:openingMedia[s.legacyIndex!]);
