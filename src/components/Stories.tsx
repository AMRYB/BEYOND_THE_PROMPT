import { ArrowRight, ArrowUpRight } from "lucide-react";
import Video from "./Video";

const asset = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;

export function Story({ kind, title, paused }: {
  kind: "figma" | "moltbook";
  title: string;
  paused: boolean;
}) {
  const figma = kind === "figma";
  const text = title === "FIRST DRAFT. FAMILIAR UI."
    ? "FIRST DRAFT.\nFAMILIAR UI."
    : title === "BUILT FAST. EXPOSED FAST."
      ? "BUILT FAST.\nEXPOSED FAST."
      : title;
  return (
    <>
      <Video name={kind} className={`story-film ${kind}-film`} paused={paused} />
      <div className={`scene-body story-body ${kind}-story`}>
        <div className="story-heading eyebrow" data-reveal>
          <span>{figma ? "FIGMA" : "MOLTBOOK"}</span>
          <span>{figma ? "JULY 2024 / UI DESIGN" : "FEBRUARY 2026 / DATA ACCESS"}</span>
        </div>
        <div className="story-layout">
          <div className="story-copy">
            <h1>{text.split("\n").map((line, i) => (
              <span className="title-line" key={i}><span data-reveal>{line}</span></span>
            ))}</h1>
            {figma ? (
              <>
                <p className="story-lead" data-reveal>A weather-app prompt.<br />A design that looked familiar.</p>
                <div className="story-result" data-reveal>
                  <span className="small-label">MAKE DESIGNS</span>
                  <strong>PAUSED.</strong>
                  <p>Similar assets. Insufficient review.</p>
                </div>
                <p className="story-note" data-reveal>Returned later as First Draft.</p>
              </>
            ) : (
              <>
                <div className="exposure-metrics">
                  <div data-reveal><strong>1.5<span>M</span></strong><span className="small-label">AGENT AUTHENTICATION TOKENS EXPOSED</span></div>
                  <div data-reveal><strong>35<span>K</span></strong><span className="small-label">EMAIL ADDRESSES EXPOSED</span></div>
                </div>
                <p className="story-note" data-reveal>Missing database access controls.<br />Researchers disclosed it; the team patched it.</p>
              </>
            )}
          </div>
          {figma ? (
            <figure className="evidence figma-evidence" data-reveal>
              <div className="evidence-labels"><span>APPLE WEATHER</span><span>FIGMA AI OUTPUTS <ArrowUpRight size={17} /></span></div>
              <div className="evidence-window"><img src={asset("figma-weather-original.jpg")} alt="Andy Allen's original comparison: Apple Weather on the left and three generated Figma weather layouts on the right" /></div>
              <figcaption>Original comparison · Andy Allen · 1 July 2024</figcaption>
            </figure>
          ) : (
            <div className="moltbook-evidence">
              <figure className="evidence homepage-evidence" data-reveal>
                <div className="evidence-labels"><span>THE PUBLIC INTERFACE</span><span>MOLTBOOK</span></div>
                <img src={asset("moltbook-homepage.png")} alt="Moltbook homepage as captured in the Wiz investigation" />
              </figure>
              <figure className="evidence keys-evidence" data-reveal>
                <div className="evidence-labels"><span>THE RESEARCH FINDING</span><span>REDACTED</span></div>
                <img src={asset("moltbook-redacted-keys.png")} alt="Wiz's evidence of accessible agent authentication tokens, with key values redacted by the researchers" />
                <figcaption>Wiz investigation · published 2 February 2026</figcaption>
              </figure>
            </div>
          )}
        </div>
        <div className="story-process" data-reveal>
          {(figma ? ["PROMPT", "GENERATED UI", "HUMAN REVIEW", "FEATURE PAUSED"] : ["FRONTEND", "PUBLIC API", "MISSING ACCESS RULES", "DATA EXPOSED"]).map((step, i) => (
            <span key={step}>{step}{i < 3 ? <ArrowRight size={20} /> : null}</span>
          ))}
        </div>
      </div>
    </>
  );
}
