import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  Maximize,
  Minimize,
  Grid2X2,
  NotebookPen,
  RotateCcw,
  BookOpen,
  Settings2,
  X,
  ArrowUpRight,
  Check,
  Pause,
  Play,
} from "lucide-react";
import { Scene } from "./components/Scenes";
import { presentation } from "./data/presentation";
import { speakerNotes } from "./data/speakerNotes";
import { sources } from "./data/sources";
import { media, sceneMedia } from "./data/mediaManifest";
type Config = {
  presenter: string;
  team: string;
  title: string;
  agenda: string[];
  titles: string[];
  notes: string[];
};
const original: Config = {
  presenter: presentation.presenter,
  team: presentation.team,
  title: presentation.title,
  agenda: presentation.agenda,
  titles: presentation.scenes.map((s) => s.title),
  notes: speakerNotes.map((n) => n.text),
};
function loadConfig() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("beyond-the-prompt-v1") || "null",
    );
    if (
      saved &&
      typeof saved.presenter === "string" &&
      typeof saved.team === "string" &&
      typeof saved.title === "string" &&
      Array.isArray(saved.agenda) &&
      saved.agenda.every((x: unknown) => typeof x === "string") &&
      saved.titles?.length === 8 &&
      saved.notes?.length === 8 &&
      [...saved.titles, ...saved.notes].every(
        (x: unknown) => typeof x === "string",
      )
    )
      return saved as Config;
  } catch {}
  return original;
}
type Overlay = "overview" | "notes" | "sources" | "settings" | null;
export default function App() {
  const [config, setConfig] = useState(loadConfig);
  const [slide, setSlide] = useState(0);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [replay, setReplay] = useState(0);
  const [direction, setDirection] = useState(1);
  const [choice, setChoice] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [full, setFull] = useState(false);
  const [seconds, setSeconds] = useState(9);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [notice, setNotice] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const [saved, setSaved] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const started = useRef(performance.now());
  const countdownEnd = useRef(0);
  const savedFocus = useRef<HTMLElement | null>(null);
  const reduced = useRef(
    matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const resize = () =>
      setScale(Math.min(innerWidth / 1920, innerHeight / 1080));
    resize();
    window.addEventListener("resize", resize);
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => {
      reduced.current = mq.matches;
      setReplay((r) => r + 1);
    };
    mq.addEventListener("change", motion);
    const fullscreen = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", fullscreen);
    const timer = setInterval(
      () =>
        setElapsed(Math.floor((performance.now() - started.current) / 1000)),
      1000,
    );
    return () => {
      window.removeEventListener("resize", resize);
      mq.removeEventListener("change", motion);
      document.removeEventListener("fullscreenchange", fullscreen);
      clearInterval(timer);
    };
  }, []);
  const go = useCallback(
    (index: number) => {
      const next = Math.max(0, Math.min(7, index));
      setDirection(next >= slide ? 1 : -1);
      setSlide(next);
      setOverlay(null);
      setRunning(false);
      setSeconds(9);
    },
    [slide],
  );
  const reset = useCallback(() => {
    setSeconds(9);
    setRunning(false);
    setReplay((r) => r + 1);
  }, []);
  const start = useCallback(() => {
    if (running || seconds === 0) return;
    countdownEnd.current = performance.now() + 9000;
    setRunning(true);
  }, [running, seconds]);
  useEffect(() => {
    if (!running) return;
    const tick = () => {
      const remaining = Math.max(
        0,
        Math.ceil((countdownEnd.current - performance.now()) / 1000),
      );
      setSeconds(remaining);
      if (remaining === 0) setRunning(false);
    };
    tick();
    const id = setInterval(tick, 50);
    return () => clearInterval(id);
  }, [running]);
  const fullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await root.current?.requestFullscreen();
    } catch {
      setNotice(
        "Fullscreen unavailable. Maximize your browser window instead.",
      );
    }
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (overlay) setOverlay(null);
        else if (document.fullscreenElement) void document.exitFullscreen();
        return;
      }
      if (
        (e.target as HTMLElement)?.matches(
          'input,textarea,select,[contenteditable="true"]',
        )
      )
        return;
      if (
        (e.key.toLowerCase() === "n" && overlay === "notes") ||
        (e.key.toLowerCase() === "g" && overlay === "overview")
      ) {
        setOverlay(null);
        return;
      }
      if (overlay) return;
      switch (e.key.toLowerCase()) {
        case "arrowright":
        case " ":
          e.preventDefault();
          go(slide + 1);
          break;
        case "arrowleft":
          e.preventDefault();
          go(slide - 1);
          break;
        case "home":
          e.preventDefault();
          go(0);
          break;
        case "end":
          e.preventDefault();
          go(7);
          break;
        case "f":
          void fullscreen();
          break;
        case "g":
          setOverlay("overview");
          break;
        case "n":
          setOverlay("notes");
          break;
        case "r":
          reset();
          break;
        case "c":
          if (slide === 6) start();
          break;
        case "y":
          if (slide === 1) setChoice("YES");
          break;
        case "b":
          if (slide === 1) setChoice("NO");
          break;
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [slide, overlay, go, fullscreen, reset, start]);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (reduced.current) return;
      gsap.fromTo(
        scene.current,
        {
          opacity: 0,
          clipPath: direction > 0 ? "inset(0 0 0 5%)" : "inset(0 5% 0 0)",
        },
        {
          opacity: 1,
          clipPath: "inset(0 0 0 0)",
          duration: 0.65,
          ease: "power3.out",
        },
      );
      const timeline = gsap.timeline({ delay: 0.08 });
      timeline.fromTo(
        "[data-reveal]",
        { y: 65, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.085,
          ease: "power4.out",
        },
      );
    }, scene);
    return () => ctx.revert();
  }, [slide, replay, direction]);
  useEffect(() => {
    if (!overlay) {
      savedFocus.current?.focus();
      return;
    }
    savedFocus.current = document.activeElement as HTMLElement;
    const modal = root.current?.querySelector<HTMLElement>('[role="dialog"]');
    const first = modal?.querySelector<HTMLElement>("button,input,textarea,a");
    first?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !modal) return;
      const all = Array.from(
        modal.querySelectorAll<HTMLElement>(
          "button:not(:disabled),input,textarea,a[href]",
        ),
      );
      const f = all[0],
        l = all.at(-1);
      if (e.shiftKey && document.activeElement === f) {
        e.preventDefault();
        l?.focus();
      } else if (!e.shiftKey && document.activeElement === l) {
        e.preventDefault();
        f?.focus();
      }
    };
    window.addEventListener("keydown", trap);
    return () => window.removeEventListener("keydown", trap);
  }, [overlay]);
  useEffect(() => {
    const next = sceneMedia[slide + 1] || [];
    const preload = next.map((k) => {
      const v = document.createElement("video");
      v.muted = true;
      v.preload = "auto";
      v.src = `${import.meta.env.BASE_URL}${media[k].src.slice(1)}`;
      v.load();
      return v;
    });
    return () =>
      preload.forEach((v) => {
        v.pause();
        v.removeAttribute("src");
        v.load();
      });
  }, [slide]);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 5000);
    return () => clearTimeout(t);
  }, [notice]);
  const save = () => {
    try {
      localStorage.setItem("beyond-the-prompt-v1", JSON.stringify(config));
      setSaved(true);
      setTimeout(() => setSaved(false), 1800);
    } catch {
      setNotice(
        "Browser storage unavailable. Edit src/data files for permanent changes.",
      );
    }
  };
  const time = `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`;
  return (
    <div className="viewport" ref={root}>
      <div
        className={`stage scene-${slide}`}
        style={{ transform: `translate(-50%,-50%) scale(${scale})` }}
      >
        <div className="scene" ref={scene} key={`${slide}-${replay}`}>
          <Scene
            index={slide}
            title={config.titles[slide]}
            presenter={config.presenter}
            team={config.team}
            agenda={config.agenda}
            choice={choice}
            onChoice={setChoice}
            seconds={seconds}
            running={running}
            start={start}
            reset={reset}
            paused={paused || !!overlay}
          />
        </div>
        <div className="texture" />
        <header className="topbar">
          <button
            className="brand"
            onClick={() => go(0)}
            aria-label="Return to opening"
          >
            <span className="brand-mark">
              b<span>p</span>
              <i />
            </span>
            <span>
              {config.title}
              <small>THE RISKS OF AI / 2026</small>
            </span>
          </button>
          <div className="top-right">
            <span className="live-status">
              <i /> LIVE PRESENTATION
            </span>
            <span className="top-divider" />
            <button
              className="icon-button"
              aria-label="Slide overview (G)"
              title="Slide overview · G"
              onClick={() => setOverlay("overview")}
            >
              <Grid2X2 />
            </button>
            <button
              className="icon-button"
              aria-label="Speaker notes (N)"
              title="Speaker notes · N"
              onClick={() => setOverlay("notes")}
            >
              <NotebookPen />
            </button>
            <button
              className="icon-button"
              aria-label="Fullscreen (F)"
              title="Fullscreen · F"
              onClick={() => void fullscreen()}
            >
              {full ? <Minimize /> : <Maximize />}
            </button>
          </div>
        </header>
        <div className="chapter">
          <span className="mono">
            CHAPTER {String(slide + 1).padStart(2, "0")}
          </span>
          <span />
          <span>{presentation.scenes[slide].section}</span>
        </div>
        <footer className="presentation-footer">
          <div className="footer-top">
            <div className="chapter-nav">
              {presentation.scenes.map((s, i) => (
                <button
                  key={s.label}
                  aria-label={`Scene ${i + 1}: ${s.label}`}
                  aria-current={i === slide ? "step" : undefined}
                  className={
                    i === slide ? "active" : i < slide ? "visited" : ""
                  }
                  onClick={() => go(i)}
                >
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  {i === slide ? (
                    <span className="nav-label">{s.label}</span>
                  ) : null}
                </button>
              ))}
            </div>
            <div className="footer-actions">
              <button
                className="icon-button"
                aria-label={paused ? "Resume footage" : "Pause footage"}
                onClick={() => setPaused((p) => !p)}
              >
                {paused ? <Play size={19} /> : <Pause size={19} />}
              </button>
              <button
                className="icon-button"
                aria-label="Replay scene (R)"
                title="Replay · R"
                onClick={reset}
              >
                <RotateCcw size={21} />
              </button>
              <button
                className="nav-arrow"
                aria-label="Previous scene"
                disabled={slide === 0}
                onClick={() => go(slide - 1)}
              >
                <ArrowLeft />
              </button>
              <button
                className="nav-arrow next"
                aria-label="Next scene"
                disabled={slide === 7}
                onClick={() => go(slide + 1)}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
          <div className="footer-bottom">
            <span className="mono">
              {String(slide + 1).padStart(2, "0")} <span>/ 08</span>
            </span>
            <span className="key-help">
              <kbd>←</kbd>
              <kbd>→</kbd> TO NAVIGATE <span>·</span> <kbd>F</kbd> FULLSCREEN
            </span>
            <div>
              <button onClick={() => setOverlay("sources")}>
                <BookOpen size={15} /> SOURCES
              </button>
              <button
                aria-label="Edit presentation"
                onClick={() => setOverlay("settings")}
              >
                <Settings2 size={17} />
              </button>
            </div>
          </div>
          <div className="progress-line">
            <i style={{ width: `${(slide + 1) * 12.5}%` }} />
          </div>
        </footer>
        {notice ? (
          <div role="status" className="toast">
            {notice}
          </div>
        ) : null}
        {overlay ? (
          <div className="overlay" onClick={() => setOverlay(null)}>
            <section
              className={`modal ${overlay}`}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <span className="eyebrow">
                    BEYOND THE PROMPT /{" "}
                    {overlay === "notes" ? "PRESENTER VIEW" : "CONTROL ROOM"}
                  </span>
                  <h2 id="modal-title">
                    {overlay === "overview"
                      ? "Choose a chapter."
                      : overlay === "notes"
                        ? "Your words. Your pace."
                        : overlay === "sources"
                          ? "Grounded in reality."
                          : "Make it yours."}
                  </h2>
                </div>
                <button
                  className="icon-button"
                  aria-label="Close overlay"
                  onClick={() => setOverlay(null)}
                >
                  <X />
                </button>
              </div>
              {overlay === "overview" ? (
                <div className="overview-grid">
                  {presentation.scenes.map((s, i) => (
                    <button
                      key={s.label}
                      className={i === slide ? "current" : ""}
                      onClick={() => go(i)}
                      style={{
                        backgroundImage: `linear-gradient(0deg,#080a0fee,#080a0f44),url(${import.meta.env.BASE_URL}${media[sceneMedia[i][0]].poster.slice(1)})`,
                      }}
                    >
                      <span className="mono">
                        {String(i + 1).padStart(2, "0")} / {s.duration}
                      </span>
                      <strong>{s.label}</strong>
                      <ArrowUpRight />
                    </button>
                  ))}
                </div>
              ) : null}
              {overlay === "notes" ? (
                <div className="notes-layout">
                  <div className="notes-copy">
                    <div className="notes-meta">
                      <span>
                        {String(slide + 1).padStart(2, "0")} /{" "}
                        {config.titles[slide]}
                      </span>
                      <span className="mono">ELAPSED {time}</span>
                    </div>
                    <div className="arabic-notes" dir="rtl" lang="ar">
                      {config.notes[slide]
                        .split("\n")
                        .filter(Boolean)
                        .map((t, i) => (
                          <p key={i} className={t.includes("[") ? "cue" : ""}>
                            {t}
                          </p>
                        ))}
                    </div>
                  </div>
                  <aside>
                    <span className="small-label">SUGGESTED TIME</span>
                    <strong className="notes-time">
                      {presentation.scenes[slide].duration}
                    </strong>
                    <p>{speakerNotes[slide].reminder}</p>
                    <div className="next-preview">
                      <span className="small-label">
                        {slide < 7 ? "UP NEXT" : "FINAL SCENE"}
                      </span>
                      <strong>
                        {slide < 7
                          ? config.titles[slide + 1]
                          : "Hand over to the team."}
                      </strong>
                    </div>
                    <button
                      className="primary"
                      disabled={slide === 7}
                      onClick={() => go(slide + 1)}
                    >
                      NEXT CHAPTER <ArrowRight />
                    </button>
                    <p className="caption">
                      Notes are visible in this window.
                      <br />
                      Close before projecting. Press Escape.
                    </p>
                  </aside>
                </div>
              ) : null}
              {overlay === "sources" ? (
                <div className="source-list">
                  {sources.map((s) => (
                    <a
                      key={s.url}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="small-label">{s.publisher}</span>
                      <h3>
                        {s.title}
                        <ArrowUpRight />
                      </h3>
                      <p>{s.note}</p>
                    </a>
                  ))}
                  <p className="source-footnote">
                    Footage is illustrative. Full asset licenses, candidate
                    research and download records are included in
                    MEDIA_SOURCES.md. No footage depicts the PocketOS incident.
                  </p>
                </div>
              ) : null}
              {overlay === "settings" ? (
                <div className="settings-layout">
                  <div>
                    <label>
                      Presentation title
                      <input
                        value={config.title}
                        onChange={(e) =>
                          setConfig({ ...config, title: e.target.value })
                        }
                      />
                    </label>
                    <label>
                      Presenter name
                      <input
                        value={config.presenter}
                        onChange={(e) =>
                          setConfig({ ...config, presenter: e.target.value })
                        }
                      />
                    </label>
                    <label>
                      Team name
                      <input
                        value={config.team}
                        onChange={(e) =>
                          setConfig({ ...config, team: e.target.value })
                        }
                      />
                    </label>
                    <label>
                      Team agenda · one item per line
                      <textarea
                        rows={5}
                        value={config.agenda.join("\n")}
                        onChange={(e) =>
                          setConfig({
                            ...config,
                            agenda: e.target.value.split("\n"),
                          })
                        }
                      />
                    </label>
                  </div>
                  <div>
                    <label>
                      Current scene headline
                      <textarea
                        rows={3}
                        value={config.titles[slide]}
                        onChange={(e) =>
                          setConfig({
                            ...config,
                            titles: config.titles.map((v, i) =>
                              i === slide ? e.target.value : v,
                            ),
                          })
                        }
                      />
                    </label>
                    <label>
                      Current scene speaker notes
                      <textarea
                        dir="rtl"
                        lang="ar"
                        rows={8}
                        value={config.notes[slide]}
                        onChange={(e) =>
                          setConfig({
                            ...config,
                            notes: config.notes.map((v, i) =>
                              i === slide ? e.target.value : v,
                            ),
                          })
                        }
                      />
                    </label>
                    <div className="settings-save">
                      <button className="primary" onClick={save}>
                        {saved ? <Check /> : null}
                        {saved ? "SAVED" : "SAVE ON THIS DEVICE"}
                      </button>
                      <button
                        onClick={() => {
                          setConfig(original);
                          try {
                            localStorage.removeItem("beyond-the-prompt-v1");
                          } catch {}
                        }}
                      >
                        Restore defaults
                      </button>
                    </div>
                    <p className="caption">
                      Changes appear immediately. Save to persist in this
                      browser.
                      <br />
                      Source configuration remains editable in src/data.
                    </p>
                  </div>
                </div>
              ) : null}
            </section>
          </div>
        ) : null}
      </div>
    </div>
  );
}
