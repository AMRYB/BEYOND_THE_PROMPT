import { lazy, Suspense } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Play,
  RotateCcw,
  ShieldCheck,
  MoveUpRight,
} from "lucide-react";
import Video from "./Video";
const Phone = lazy(() => import("./Phone"));
export type SceneProps = {
  index: number;
  title: string;
  presenter: string;
  team: string;
  agenda: string[];
  choice: string | null;
  onChoice: (choice: string) => void;
  seconds: number;
  running: boolean;
  start: () => void;
  reset: () => void;
  paused: boolean;
};
function Title({ text, className = "" }: { text: string; className?: string }) {
  return (
    <h1 className={className}>
      {text.split("\n").map((line, i) => (
        <span className="title-line" key={i}>
          <span data-reveal>{line}</span>
        </span>
      ))}
    </h1>
  );
}
const defaults = [
  "HELLO.",
  "WILL AI\nREPLACE US?",
  "DO YOU KNOW\nTHE GYROSCOPE?",
  "OVER 110 YEARS\nOF AUTOMATION.",
  "YES.\nAND NO.",
  "AUTOMATION\nIS NOT\nACCOUNTABILITY.",
  "09\nSECONDS.",
  "SO…\nWHAT’S NEXT?",
];
export function Scene(p: SceneProps) {
  const title =
    p.title ===
    [
      "HELLO.",
      "WILL AI REPLACE US?",
      "DO YOU KNOW THE GYROSCOPE?",
      "OVER 110 YEARS OF AUTOMATION.",
      "YES. AND NO.",
      "AUTOMATION IS NOT ACCOUNTABILITY.",
      "09 SECONDS.",
      "SO… WHAT’S NEXT?",
    ][p.index]
      ? defaults[p.index]
      : p.title;
  switch (p.index) {
    case 0:
      return (
        <>
          <Video name="hardware" className="hero-film" paused={p.paused} />
          <div className="hero-grid" />
          <div className="hero-coordinate mono">
            40° 44′ 55.1″ N<br />A NEW PERSPECTIVE
          </div>
          <div className="scene-body hello">
            <div className="eyebrow" data-reveal>
              <i /> A CONVERSATION ABOUT OUR FUTURE
            </div>
            <Title text={title} />
            <div className="hello-bottom">
              <div data-reveal>
                <p className="feature-title">
                  BEYOND THE
                  <br />
                  PROMPT<span className="cyan">_</span>
                </p>
                <p className="small-label">
                  THE RISKS OF ARTIFICIAL INTELLIGENCE
                </p>
              </div>
              <div className="hello-credits" data-reveal>
                <div>
                  <span className="small-label">PRESENTED BY</span>
                  <p>{p.presenter}</p>
                </div>
                <div>
                  <span className="small-label">IN COLLABORATION WITH</span>
                  <p>{p.team}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-side-label mono">
            HUMAN INTELLIGENCE / ARTIFICIAL INTELLIGENCE
          </div>
          <div className="opening-tag">
            <span className="orbit-icon">↗</span>
            <span>
              Every new technology begins
              <br />
              with a question.
            </span>
          </div>
        </>
      );
    case 1:
      return (
        <>
          <Video name="developer" className="question-film" paused={p.paused} />
          <div className="scene-body question">
            <div className="eyebrow" data-reveal>
              01 / THE QUESTION EVERYONE IS ASKING
            </div>
            <Title text={title} />
            <p className="support" data-reveal>
              Let’s start with what you think.
            </p>
            <div className="choices" data-reveal>
              {["YES", "NO"].map((c, i) => (
                <button
                  key={c}
                  className={p.choice === c ? "selected" : ""}
                  aria-pressed={p.choice === c}
                  onClick={() => p.onChoice(c)}
                >
                  <span className="mono">0{i + 1}</span>
                  {c}
                  <ArrowUpRight />
                </button>
              ))}
            </div>
            <p className="caption" data-reveal>
              {p.choice
                ? `You chose ${p.choice.toLowerCase()}. Hold that thought.`
                : "A show of hands. A starting point."}{" "}
              <span>Press Y or B to choose</span>
            </p>
          </div>
          <div className="film-caption">REAL PEOPLE. A CHANGING WORKPLACE.</div>
        </>
      );
    case 2:
      return (
        <>
          <div className="scene-body gyroscope">
            <div className="eyebrow" data-reveal>
              02 / SOMETHING YOU ALREADY KNOW
            </div>
            <Title text={title} />
            <p className="support" data-reveal>
              PUBG players definitely do.
            </p>
            <div className="gyro-layout">
              <div className="gyro-explain" data-reveal>
                <div className="technical-item">
                  <span className="mono">01</span>
                  <div>
                    MOTION SENSING
                    <small>A sensor measures rotation rate.</small>
                  </div>
                </div>
                <div className="technical-item">
                  <span className="mono">02</span>
                  <div>
                    ROTATION<small>Tilt the device. Change the input.</small>
                  </div>
                </div>
                <div className="technical-item">
                  <span className="mono">03</span>
                  <div>
                    AIM CONTROL<small>Movement becomes a command.</small>
                  </div>
                </div>
                <Video
                  name="gaming"
                  className="gaming-film"
                  paused={p.paused}
                />
                <span className="caption">
                  Real mobile gaming footage · not official PUBG gameplay
                </span>
              </div>
              <Suspense
                fallback={<div className="gyro-demo">Loading simulation…</div>}
              >
                <Phone />
              </Suspense>
            </div>
          </div>
        </>
      );
    case 3:
      return (
        <>
          <div className="scene-body aviation">
            <div className="eyebrow" data-reveal>
              03 / THE LONG VIEW
            </div>
            <Title text={title} />
            <div className="aviation-comparison">
              <div className="archive-panel">
                <img
                  src={`${import.meta.env.BASE_URL}images/early-aviation.jpg`}
                  alt="The Wright brothers' first flight, Kitty Hawk, 1903"
                />
                <div className="archive-tag mono">
                  ARCHIVE / EARLY AVIATION · 1903
                </div>
                <div className="era">
                  <strong data-reveal>1912–14</strong>
                  <p data-reveal>AUTOMATION BEGINS.</p>
                </div>
              </div>
              <div className="modern-panel">
                <Video name="aviation" paused={p.paused} />
                <div className="archive-tag mono">
                  MODERN COMMERCIAL AVIATION
                </div>
                <div className="era">
                  <strong data-reveal>2026</strong>
                  <p data-reveal>PILOTS STILL MATTER.</p>
                </div>
              </div>
            </div>
            <div className="history-axis">
              <span>GYROSCOPIC STABILIZATION</span>
              <i />
              <ArrowRight />
              <span>SUPERVISION & RESPONSIBILITY</span>
            </div>
            <p className="fact-note" data-reveal>
              Sperry stabilization: developed in 1913, demonstrated in 1914.
              Some certified systems can land automatically; pilots retain
              oversight.
            </p>
          </div>
        </>
      );
    case 4:
      return (
        <>
          <Video
            name="collaboration"
            className="comparison-film"
            paused={p.paused}
          />
          <div className="scene-body comparison">
            <div className="eyebrow" data-reveal>
              04 / A BETTER ANSWER
            </div>
            <div className="comparison-title">
              <Title text={title} />
              <p className="support" data-reveal>
                AI can replace tasks.
                <br />
                Jobs are more complex.
              </p>
            </div>
            <div className="comparison-columns">
              <div>
                <span className="small-label cyan" data-reveal>
                  YES / AI CAN AUTOMATE
                </span>
                {[
                  "Repetitive coding",
                  "Routine testing",
                  "Documentation",
                  "Data processing",
                  "Some job roles",
                ].map((t, i) => (
                  <div className="comparison-row" data-reveal key={t}>
                    <span className="mono">0{i + 1}</span>
                    {t}
                    <ArrowUpRight size={22} />
                  </div>
                ))}
              </div>
              <div>
                <span className="small-label" data-reveal>
                  NO / RESPONSIBILITY STILL MATTERS
                </span>
                {[
                  "Accountability",
                  "Critical judgment",
                  "Business context",
                  "System ownership",
                  "Risk management",
                ].map((t, i) => (
                  <div className="comparison-row" data-reveal key={t}>
                    <span className="mono">0{i + 1}</span>
                    {t}
                    <ShieldCheck size={22} />
                  </div>
                ))}
              </div>
            </div>
            <p className="fact-note">
              AI can support complex decisions. Independent responsibility for a
              production system requires more than task execution.
            </p>
          </div>
        </>
      );
    case 5:
      return (
        <>
          <div className="scene-body automation">
            <div className="eyebrow" data-reveal>
              05 / WHO HOLDS THE CONTROLS?
            </div>
            <Title text={title} />
            <div className="system-pair">
              <div className="system">
                <Video name="cockpit" paused={p.paused} />
                <span className="small-label">AIRCRAFT</span>
                <div className="system-line" data-reveal>
                  <span>AUTOPILOT</span>
                  <ArrowRight />
                  <p>Automated assistance</p>
                </div>
                <div className="system-line" data-reveal>
                  <span>PILOT</span>
                  <ArrowRight />
                  <p>Supervision & decisions</p>
                </div>
              </div>
              <div className="system">
                <Video name="developer" paused={p.paused} />
                <span className="small-label cyan">SOFTWARE</span>
                <div className="system-line" data-reveal>
                  <span>AI AGENT</span>
                  <ArrowRight />
                  <p>Automated execution</p>
                </div>
                <div className="system-line" data-reveal>
                  <span>ENGINEER</span>
                  <ArrowRight />
                  <p>Review & responsibility</p>
                </div>
              </div>
            </div>
            <span className="fact-note">
              Different systems. A shared principle: consequential actions need
              independent controls.
            </span>
          </div>
        </>
      );
    case 6:
      return (
        <>
          <Video name="server" className="incident-film" paused={p.paused} />
          <div className="scene-body incident">
            <div className="eyebrow danger" data-reveal>
              <i /> 06 / THE CONSEQUENCE
            </div>
            <div className="incident-layout">
              <div className="countdown-side">
                <div className="count-number" key={p.seconds} aria-live="off">
                  {String(p.seconds).padStart(2, "0")}
                  <span className="count-unit">SECONDS.</span>
                </div>
                <div className="timer-track">
                  <i style={{ width: `${(p.seconds / 9) * 100}%` }} />
                </div>
                <p className="incident-sub" data-reveal>
                  ONE AI AGENT.
                  <br />
                  ONE DESTRUCTIVE ACTION.
                </p>
                <div className="timer-actions">
                  <button
                    className="primary danger-button"
                    onClick={p.start}
                    disabled={p.running || p.seconds === 0}
                  >
                    <Play size={20} />
                    {p.running
                      ? "COUNTDOWN RUNNING"
                      : p.seconds === 0
                        ? "SEQUENCE COMPLETE"
                        : "START 9-SECOND COUNTDOWN"}
                    <kbd>C</kbd>
                  </button>
                  <button
                    className="icon-button"
                    aria-label="Reset countdown"
                    onClick={p.reset}
                  >
                    <RotateCcw size={24} />
                  </button>
                </div>
                <span className="caption">
                  Presenter-triggered reconstruction · reset with R
                </span>
              </div>
              <div
                className={`incident-detail ${p.seconds === 0 ? "revealed" : ""}`}
              >
                <div className="incident-outcome">
                  PRODUCTION DATABASE
                  <br />
                  <strong>DELETED.</strong>
                </div>
                <div className="incident-chain">
                  {[
                    "STAGING TASK",
                    "CREDENTIAL PROBLEM",
                    "OVER-PRIVILEGED API TOKEN",
                    "PRODUCTION ACCESS",
                    "DESTRUCTIVE API CALL",
                    "DATABASE + VOLUME BACKUPS DELETED",
                  ].map((t, i) => (
                    <div key={t} style={{ transitionDelay: `${i * 0.1}s` }}>
                      <span className="mono">0{i + 1}</span>
                      {t}
                      {i < 5 ? <span className="chain-arrow">↓</span> : null}
                    </div>
                  ))}
                </div>
                <div className="incident-case">
                  <b>POCKETOS</b>
                  <span>
                    CURSOR + CLAUDE OPUS 4.6
                    <br />
                    APRIL 2026 / FOUNDER-REPORTED
                  </span>
                </div>
              </div>
            </div>
            <div
              className={`incident-lesson ${p.seconds === 0 ? "revealed" : ""}`}
            >
              THE PROBLEM WASN’T JUST AI.
              <br />
              <strong>IT WAS THE ACCESS WE GAVE IT.</strong>
            </div>
            <p className="incident-disclaimer">
              Illustrative server footage. Reported by Jeremy Crane; not an
              independently reproduced incident. Recovery followed.
            </p>
          </div>
        </>
      );
    default:
      return (
        <>
          <Video name="future" className="future-film" paused={p.paused} />
          <div className="scene-body future">
            <div className="eyebrow" data-reveal>
              07 / THE NEXT CHAPTER
            </div>
            <Title text={title} />
            <div className="future-layout">
              <div data-reveal>
                <span className="small-label cyan">
                  THE FUTURE OF SOFTWARE DEVELOPMENT
                </span>
                <p className="future-statement">
                  AI IS POWERFUL.
                  <br />
                  BUT POWER WITHOUT
                  <br />
                  <em>CONTROL IS A RISK.</em>
                </p>
                <div className="handoff">
                  <MoveUpRight />
                  <p>
                    A new perspective.
                    <br />A better question.
                  </p>
                </div>
              </div>
              <div className="agenda">
                {p.agenda.map((a, i) => (
                  <div key={`${i}-${a}`} data-reveal>
                    <span className="mono">0{i + 1}</span>
                    <span>{a}</span>
                    <ArrowUpRight />
                  </div>
                ))}
              </div>
            </div>
            <p className="final-line" data-reveal>
              Will AI replace us? <span>Let’s look beyond the prompt.</span>
            </p>
          </div>
        </>
      );
  }
}
