export const media = {
  hardware: { src: "/videos/hardware.mp4", poster: "/posters/hardware.jpg" },
  developer: { src: "/videos/developer.mp4", poster: "/posters/developer.jpg" },
  gaming: { src: "/videos/gaming.mp4", poster: "/posters/gaming.jpg" },
  aviation: { src: "/videos/aviation.mp4", poster: "/posters/aviation.jpg" },
  cockpit: { src: "/videos/cockpit.mp4", poster: "/posters/cockpit.jpg" },
  collaboration: {
    src: "/videos/collaboration.mp4",
    poster: "/posters/collaboration.jpg",
  },
  server: { src: "/videos/server.mp4", poster: "/posters/server.jpg" },
  future: { src: "/videos/server.mp4", poster: "/posters/server.jpg" },
};
export type MediaKey = keyof typeof media;
export const sceneMedia: MediaKey[][] = [
  ["hardware"],
  ["developer"],
  ["gaming"],
  ["aviation"],
  ["collaboration"],
  ["cockpit", "developer"],
  ["server"],
  ["future"],
];
