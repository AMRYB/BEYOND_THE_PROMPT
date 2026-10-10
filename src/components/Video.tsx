import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { media, type MediaKey } from "../data/mediaManifest";
const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
export default function Video({
  name,
  className = "",
  paused = false,
}: {
  name: MediaKey;
  className?: string;
  paused?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);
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
      <video
        ref={ref}
        src={asset(media[name].src)}
        poster={asset(media[name].poster)}
        loop
        muted
        playsInline
        preload="auto"
        onError={() => setFailed(true)}
      />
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
