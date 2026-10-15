import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import {
  ArrowRight,
  Grid2X2,
  BookOpen,
  X,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { Scene } from "./components/Scenes";
import { UniversityLogo } from "./components/Presenters";
import { TrackIntro } from "./components/TrackIntro";
import {trackForScene,type Track} from './data/tracks';
import { presentation } from "./data/presentation";
import { speakerNotes } from "./data/speakerNotes";
import { sources } from "./data/sources";
import { media, sceneMedia } from "./data/mediaManifest";
import { preloadVideo } from "./components/Video";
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
const STORAGE_KEY = "beyond-the-prompt-v20";
const legacyScenes=presentation.scenes.slice(2);
const legacyOriginal={...original,titles:original.titles.slice(2),notes:original.notes.slice(2)};
const LAST_SCENE = presentation.scenes.length - 1;
const INTRO_SCENES=3;
const CONTENT_SCENES=presentation.scenes.length-INTRO_SCENES;
const sceneNumber=(index:number)=>index<INTRO_SCENES?['INTRO','SUPERVISION','TEAM'][index]:String(index-INTRO_SCENES+1).padStart(2,'0');
const INCIDENT_SCENE = presentation.scenes.findIndex((scene) => scene.kind === "incident");
const CLOSING_SCENE = presentation.scenes.findIndex((scene) => scene.sourceSlide === 31);
function loadLegacyConfig() {
  const presentation={scenes:legacyScenes};
  const original=legacyOriginal;
  try {
    const current = localStorage.getItem('beyond-the-prompt-v14');
    const previousV13 = localStorage.getItem('beyond-the-prompt-v13');
    const previousV12 = localStorage.getItem('beyond-the-prompt-v12');
    const previousV11 = localStorage.getItem('beyond-the-prompt-v11');
    const previousV10 = localStorage.getItem('beyond-the-prompt-v10');
    const previousV9 = localStorage.getItem('beyond-the-prompt-v9');
    const previousV8 = localStorage.getItem('beyond-the-prompt-v8');
    const previous = previousV13 || previousV12 || previousV11 || previousV10 || previousV9 || previousV8 || localStorage.getItem('beyond-the-prompt-v6');
    const saved = JSON.parse(current || previous || 'null');
    const expected = current ? presentation.scenes.length : previousV13 ? 34 : previousV12 ? 33 : previousV11 ? 32 : previousV10 || previousV9 ? 36 : previousV8 ? 39 : 38;
    if (saved && typeof saved.presenter === 'string' && typeof saved.team === 'string' && typeof saved.title === 'string' && Array.isArray(saved.agenda) && saved.agenda.every((x: unknown) => typeof x === 'string') && saved.titles?.length === expected && saved.notes?.length === expected && [...saved.titles, ...saved.notes].every((x: unknown) => typeof x === 'string')) {
      if (!current && previousV13) {
        saved.titles.splice(14,1);
        saved.notes.splice(14,1);
      }
      if (!current && !previousV13 && !previousV12 && !previousV11 && !previousV10 && !previousV9) {
        const removed = previousV8 ? [3,5,6] : [2,4,5];
        saved.titles = saved.titles.filter((_: string, i: number) => !removed.includes(i));
        saved.notes = saved.notes.filter((_: string, i: number) => !removed.includes(i));
        if (!previousV8) {
          saved.titles = [original.titles[0], ...saved.titles];
          saved.notes = [original.notes[0], ...saved.notes];
        }
      }
      const aviationIndex = presentation.scenes.findIndex(scene => scene.kind === 'opening' && scene.legacyIndex === 3);
      if (!current && !previousV13 && !previousV12 && !previousV11) {
        // Remove the former Data Analysis scenes while preserving surviving edits.
        saved.titles = saved.titles.filter((_: string, i: number) => i < 14 || i > 17);
        saved.notes = saved.notes.filter((_: string, i: number) => i < 14 || i > 17);
        saved.agenda = saved.agenda.filter((t: string) => t.trim().toLowerCase() !== 'data analysis');
      }
      if (!current) {
        if (!previousV13 && !previousV12) {
          const denimIndex = presentation.scenes.findIndex(s => s.kind === 'denim');
          saved.titles.splice(17, 0, original.titles[denimIndex]);
          saved.notes.splice(17, 0, original.notes[denimIndex]);
        }
        const summary = presentation.scenes.findIndex(s => s.sourceSlide === 30);
        if (saved.titles[summary] === 'FIVE TRACKS.\nDIFFERENT EVIDENCE.') {
          saved.titles[summary] = original.titles[summary];
          saved.notes[summary] = original.notes[summary];
        }
      }
      if (aviationIndex !== -1 && saved.titles[aviationIndex] === 'OVER 110 YEARS OF AUTOMATION.') {
        saved.titles[aviationIndex] = original.titles[aviationIndex];
      }
      const secRolesIndex = presentation.scenes.findIndex(scene => scene.sourceSlide === 24);
      if (secRolesIndex !== -1 && (saved.titles[secRolesIndex] === 'SECURITY\nFOR AI.' || saved.titles[secRolesIndex] === 'SECURITY FOR AI.')) {
        saved.titles[secRolesIndex] = original.titles[secRolesIndex];
        saved.notes[secRolesIndex] = original.notes[secRolesIndex];
      }
      const secShiftIndex = presentation.scenes.findIndex(scene => scene.sourceSlide === 23);
      if (secShiftIndex !== -1 && (saved.titles[secShiftIndex] === 'SECURITY WORK\nIS SHIFTING.' || saved.titles[secShiftIndex] === 'SECURITY WORK IS SHIFTING.')) {
        saved.titles[secShiftIndex] = original.titles[secShiftIndex];
        saved.notes[secShiftIndex] = original.notes[secShiftIndex];
      }
      return saved as Config;
    }
  } catch {}
  return original;
}
function loadConfig():Config {
  try {
    for (const key of [STORAGE_KEY, 'beyond-the-prompt-v19', 'beyond-the-prompt-v18', 'beyond-the-prompt-v17', 'beyond-the-prompt-v16', 'beyond-the-prompt-v15', 'beyond-the-prompt-v14']) {
      const saved = JSON.parse(localStorage.getItem(key) || 'null');
      if (!(saved && typeof saved.presenter === 'string' && typeof saved.team === 'string' && typeof saved.title === 'string' && Array.isArray(saved.agenda) && saved.agenda.every((x:unknown) => typeof x === 'string') && Array.isArray(saved.titles) && Array.isArray(saved.notes) && saved.titles.length === saved.notes.length && [...saved.titles,...saved.notes].every((x:unknown) => typeof x === 'string'))) continue;
      if (key !== STORAGE_KEY) {
        // Normalize old layouts before removing the two closing slides.
        if (key.endsWith('v14') && saved.titles.length === presentation.scenes.length + 4) {
          saved.titles.unshift(...original.titles.slice(0, 2));
          saved.notes.unshift(...original.notes.slice(0, 2));
        }
        if (key.endsWith('v15') && saved.titles.length === presentation.scenes.length + 5) {
          saved.titles.unshift(original.titles[0]);
          saved.notes.unshift(original.notes[0]);
        }
        if (saved.titles.length === presentation.scenes.length + 6) {
          saved.titles.splice(CLOSING_SCENE, 4);
          saved.notes.splice(CLOSING_SCENE, 4);
        }
        if (saved.titles.length !== presentation.scenes.length + 2) continue;
        const keep = (_:string, index:number) => index !== CLOSING_SCENE && index !== CLOSING_SCENE + 2;
        saved.titles = saved.titles.filter(keep);
        saved.notes = saved.notes.filter(keep);
        saved.agenda = saved.agenda.filter((item:string) => !/translation|transcription/i.test(item));
        saved.notes = saved.notes.map((note:string) => note.replaceAll('أربع مجالات','ثلاث مجالات'));
        // These slides have revised content and order in the merged presentation.
        for (const sourceSlide of key.endsWith('v19') ? [] : [23,24,25]) {
          const index = presentation.scenes.findIndex(scene => scene.sourceSlide === sourceSlide);
          if (index !== -1) {
            saved.titles[index] = original.titles[index];
            saved.notes[index] = original.notes[index];
          }
        }
      }
      if (saved.titles.length === presentation.scenes.length) return saved as Config;
    }
  } catch {}
  const legacy = loadLegacyConfig();
  const migrated = {...legacy,titles:[...original.titles.slice(0,2),...legacy.titles],notes:[...original.notes.slice(0,2),...legacy.notes]};
  return migrated.titles.length === original.titles.length && migrated.notes.length === original.notes.length ? migrated : original;
}

type Overlay = "overview" | "notes" | "sources" | "settings" | null;
export default function App() {
  const [config, setConfig] = useState(loadConfig);
  const [slide, setSlide] = useState(() => {
    const number=Number(new URL(location.href).searchParams.get("slide"));
    return Number.isInteger(number)&&number>=1&&number<=presentation.scenes.length ? number-1 : 0;
  });
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [utilitiesVisible,setUtilitiesVisible]=useState(false);
  const [trackEntry,setTrackEntry]=useState<{track:Track}|null>(()=>{
    const track=trackForScene(presentation.scenes[slide]);
    return track?{track}:null;
  });
  const completeTrack=useCallback(()=>setTrackEntry(null),[]);
  const [replay, setReplay] = useState(0);
  const [direction, setDirection] = useState(1);
  const [choice, setChoice] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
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
    const timer = setInterval(
      () =>
        setElapsed(Math.floor((performance.now() - started.current) / 1000)),
      1000,
    );
    return () => {
      window.removeEventListener("resize", resize);
      mq.removeEventListener("change", motion);
      clearInterval(timer);
    };
  }, []);
  const go = useCallback(
    (index: number) => {
      const next = Math.max(0, Math.min(LAST_SCENE, index));
      const nextTrack=trackForScene(presentation.scenes[next]);
      const currentTrack=trackForScene(presentation.scenes[slide]);
      setTrackEntry(nextTrack&&nextTrack.id!==currentTrack?.id?{track:nextTrack}:null);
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
        else if (trackEntry) completeTrack();
        else if (document.fullscreenElement) void document.exitFullscreen();
        return;
      }
      if (
        e.target instanceof HTMLElement && e.target.matches(
          'input,textarea,select,[contenteditable="true"]',
        )
      )
        return;
      if(e.key==='7'){
        e.preventDefault();if(!e.repeat){setUtilitiesVisible(visible=>!visible);setOverlay(null);}return;
      }
      if (
        (e.key.toLowerCase() === "n" && overlay === "notes") ||
        (e.key.toLowerCase() === "g" && overlay === "overview")
      ) {
        setOverlay(null);
        return;
      }
      if (overlay) return;
      switch (e.key.toLowerCase()) {
        case "5":
          e.preventDefault();
          go(CLOSING_SCENE);
          break;
        case "arrowright":
        case " ":
          e.preventDefault();
          if(trackEntry) completeTrack();
          else go(slide + 1);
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
          go(LAST_SCENE);
          break;
        case "f":
          void fullscreen();
          break;
        case "g":
          setOverlay("overview");
          break;
        case "e":
          setOverlay("settings");
          break;
        case "n":
          setOverlay("notes");
          break;
        case "r":
          reset();
          break;
        case "c":
          if (slide === INCIDENT_SCENE) start();
          break;
        case "y":
          if (presentation.scenes[slide].kind === 'opening' && presentation.scenes[slide].legacyIndex === 1) setChoice("YES");
          break;
        case "b":
          if (presentation.scenes[slide].kind === 'opening' && presentation.scenes[slide].legacyIndex === 1) setChoice("NO");
          break;
      }
    };
    const message = (event: MessageEvent) => {
      const frame = root.current?.querySelector('iframe');
      if (event.origin !== location.origin || event.source !== frame?.contentWindow || event.data?.type !== 'denim-navigation') return;
      if (!['ArrowLeft','ArrowRight','Home','End','g','G','n','N','f','F','5','7'].includes(event.data.key)) return;
      key(new KeyboardEvent('keydown', {key:event.data.key}));
    };
    window.addEventListener('message', message);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener('message', message);
    };
  }, [slide, overlay, trackEntry, completeTrack, go, fullscreen, reset, start]);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (reduced.current || trackEntry) return;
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
      const kind=presentation.scenes[slide].kind;
      const timeline = gsap.timeline({ delay: kind==='supervision'||kind==='presenters'?0.85:0.08 });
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
  }, [slide, replay, direction, trackEntry]);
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
    const next = sceneMedia[slide + (trackEntry?0:1)] || [];
    next.forEach(preloadVideo);
  }, [slide,trackEntry]);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 5000);
    return () => clearTimeout(t);
  }, [notice]);
  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
      setSaved(true);
      setTimeout(() => setSaved(false), 1800);
    } catch {
      setNotice(
        "Browser storage unavailable. Edit src/data files for permanent changes.",
      );
    }
  };
  const time = `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`;
  const shownTitle=config.titles[slide];
  const sceneLabel=(index:number)=>presentation.scenes[index].label;
  const shownNotes=config.notes[slide];
  return (
    <div className="viewport" ref={root}>
      <div
        className={`stage scene-${slide} ${trackEntry ? "track-transitioning" : ""} ${presentation.scenes[slide].kind === "incident" ? "incident-stage" : ""}`}
        style={{ transform: `translate(-50%,-50%) scale(${scale})` }}
      >
        <div className="scene" ref={scene} key={`${slide}-${replay}-${trackEntry?'intro':'content'}`}>
          {trackEntry ? <TrackIntro track={trackEntry.track} paused={paused||!!overlay} onComplete={completeTrack}/> : <Scene
            index={slide}
            title={shownTitle}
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
          />}
        </div>
        {slide<INTRO_SCENES&&<UniversityLogo position={presentation.scenes[slide].kind==='logo'?'center':presentation.scenes[slide].kind==='supervision'?'supervision':'top'}/>}
        <div className="texture" />
        {utilitiesVisible&&<div className="presentation-utilities">
            <button className="sources-button" aria-label="Sources" onClick={()=>setOverlay('sources')}><BookOpen size={15}/> SOURCES</button>
            <button className="icon-button"
              aria-label="Slide overview (G)" title="Slide overview · G"
              onClick={() => setOverlay("overview")}>
              <Grid2X2 />
            </button>
        </div>}
        {slide>=INTRO_SCENES&&<footer className="presentation-footer">
          <div className="footer-bottom">
            <span className="mono">
              {sceneNumber(slide)} <span>/ {String(CONTENT_SCENES).padStart(2, "0")}</span>
            </span>
          </div>
          <div className="progress-line">
            <i style={{ width: `${((slide-INTRO_SCENES+1) / CONTENT_SCENES) * 100}%` }} />
          </div>
        </footer>}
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
                        {sceneNumber(i)} / {s.section}
                      </span>
                      <strong>{sceneLabel(i)}</strong>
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
                        {sceneNumber(slide)} /{" "}
                        {shownTitle}
                      </span>
                      <span className="mono">ELAPSED {time}</span>
                    </div>
                    <div className="arabic-notes" dir="rtl" lang="ar">
                      {shownNotes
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
                        {slide < LAST_SCENE ? "UP NEXT" : "FINAL SCENE"}
                      </span>
                      <strong>
                        {slide < LAST_SCENE
                          ? config.titles[slide + 1]
                          : "Hand over to the team."}
                      </strong>
                    </div>
                    <button
                      className="primary"
                      disabled={slide === LAST_SCENE}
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
                            localStorage.removeItem("beyond-the-prompt-v3");
                            localStorage.removeItem("beyond-the-prompt-v5");
                            localStorage.removeItem("beyond-the-prompt-v6");
                            localStorage.removeItem("beyond-the-prompt-v8");
                            localStorage.removeItem("beyond-the-prompt-v9");
                            localStorage.removeItem("beyond-the-prompt-v10");
                            localStorage.removeItem("beyond-the-prompt-v11");
                            localStorage.removeItem("beyond-the-prompt-v12");
                            localStorage.removeItem("beyond-the-prompt-v13");
                            localStorage.removeItem(STORAGE_KEY);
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
