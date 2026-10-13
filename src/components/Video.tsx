import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { media, type MediaKey } from "../data/mediaManifest";
const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
// Keep one media element per source so scene changes preserve its playhead.
const clips = new Map<string, HTMLVideoElement>();
function clip(name: MediaKey) {
  const src = asset(media[name].src);
  let video = clips.get(src);
  if (!video) {
    video = document.createElement("video");
    video.src = src;
    video.poster = asset(media[name].poster);
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.playbackRate = 0.6;
    clips.set(src, video);
  }
  return video;
}
export function preloadVideo(name: MediaKey) {
  clip(name);
}
export default function Video({
  name,
  className = "",
  paused = false,
}: {
  name: MediaKey;
  className?: string;
  paused?: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement | null>(null);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);
  useLayoutEffect(() => {
    const video = clip(name);
    ref.current = video;
    host.current!.appendChild(video);
    setFailed(Boolean(video.error));
    setBlocked(false);
    return () => {
      video.pause();
      video.remove();
    };
  }, [name]);
  useEffect(() => {
    const video = ref.current!;
    const error = () => setFailed(true);
    video.addEventListener("error", error);
    return () => video.removeEventListener("error", error);
  }, [name]);
  useEffect(() => {
    const v = ref.current!;
    if (paused) {
      v.pause();
      return;
    }
    v.play()
      .then(() => setBlocked(false))
      .catch(() => setBlocked(true));
    return () => v.pause();
  }, [name, paused]);
  return (
    <div className={`film ${className}`}>
      <div className="film-host" ref={host} />
      {failed ? (
        <span className="media-status">
          Footage unavailable · poster fallback
        </span>
      ) : blocked && !paused ? (
        <button
          className="media-play"
          onClick={() =>
            ref.current
              ?.play()
              .then(() => setBlocked(false))
              .catch(() => setFailed(true))
          }
        >
          <Play size={18} /> Play footage
        </button>
      ) : null}
    </div>
  );
}
