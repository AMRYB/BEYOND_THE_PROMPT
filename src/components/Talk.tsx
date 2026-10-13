import Video from "./Video";
import type { TalkContent } from "../data/talkContent";

const portraits = [
  ["Elon Musk", "elon-musk.jpg"],
  ["Jensen Huang", "jensen-huang.webp"],
  ["Dario Amodei", "dario-amodei.avif"],
  ["Geoffrey Hinton", "geoffrey-hinton.jpg"],
  ["Bill Gates", "bill-gates.jpg"],
];

export function Talk({ content: c, title, paused }: {
  content: TalkContent; title: string; paused: boolean;
}) {
  return (
    <>
      <Video name={c.video} className="talk-film" paused={paused} />
      <div className={"scene-body talk-body talk-" + c.layout + (c.sourceSlide === 5 ? " talk-metric-portraits" : "") + (c.sourceSlide === 21 ? " talk-has-xbow" : "")}>
        {c.section ?
          <div className="eyebrow" data-reveal>{c.section}</div> : null}
        {c.sourceSlide === 21 && (
          <div className="talk-xbow-card" data-reveal>
            <div className="xbow-card-header">
              <div className="xbow-card-tag">
                <span className="xbow-live-dot" />
                <span>HACKERONE U.S. LEADERBOARD</span>
              </div>
              <span className="xbow-card-period">JUNE 2025</span>
            </div>
            <div className="xbow-podium">
              <div className="xbow-player xbow-player-runnerup">
                <div className="xbow-avatar-wrap">
                  <img
                    src={import.meta.env.BASE_URL + "images/r3aper-avatar.png"}
                    alt="r3aper___"
                    className="xbow-avatar-img"
                  />
                </div>
                <div className="xbow-player-name">r3aper___</div>
                <div className="xbow-stats">
                  <div className="xbow-stat-row">
                    <span className="xbow-stat-label">Reputation</span>
                    <span className="xbow-stat-val">1927</span>
                  </div>
                  <div className="xbow-stat-row">
                    <span className="xbow-stat-label">Signal</span>
                    <span className="xbow-stat-val">7.00</span>
                  </div>
                  <div className="xbow-stat-row">
                    <span className="xbow-stat-label">Impact</span>
                    <span className="xbow-stat-val">35.16</span>
                  </div>
                </div>
              </div>

              <div className="xbow-player xbow-player-winner">
                <div className="xbow-avatar-wrap xbow-avatar-winner">
                  <img
                    src={import.meta.env.BASE_URL + "images/xbow-avatar.png"}
                    alt="xbow"
                    className="xbow-avatar-img"
                  />
                </div>
                <div className="xbow-player-name xbow-winner-name">xbow</div>
                <div className="xbow-stats xbow-winner-stats">
                  <div className="xbow-stat-row">
                    <span className="xbow-stat-label">Reputation</span>
                    <span className="xbow-stat-val xbow-highlight-val">3999</span>
                  </div>
                  <div className="xbow-stat-row">
                    <span className="xbow-stat-label">Signal</span>
                    <span className="xbow-stat-val">6.73</span>
                  </div>
                  <div className="xbow-stat-row">
                    <span className="xbow-stat-label">Impact</span>
                    <span className="xbow-stat-val">17.32</span>
                  </div>
                </div>
              </div>

              <div className="xbow-player xbow-player-runnerup">
                <div className="xbow-avatar-wrap">
                  <img
                    src={import.meta.env.BASE_URL + "images/n3rd-avatar.png"}
                    alt="n3rdnymph"
                    className="xbow-avatar-img"
                  />
                </div>
                <div className="xbow-player-name">n3rdnymph</div>
                <div className="xbow-stats">
                  <div className="xbow-stat-row">
                    <span className="xbow-stat-label">Reputation</span>
                    <span className="xbow-stat-val">1901</span>
                  </div>
                  <div className="xbow-stat-row">
                    <span className="xbow-stat-label">Signal</span>
                    <span className="xbow-stat-val">7.00</span>
                  </div>
                  <div className="xbow-stat-row">
                    <span className="xbow-stat-label">Impact</span>
                    <span className="xbow-stat-val">15.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        <h1>{title.split("\n").map((line, i) =>
          <span className="title-line" key={i}><span data-reveal>{line}</span></span>
        )}</h1>
        {c.lead ? <p className="talk-lead" data-reveal>{c.lead}</p> : null}
        {c.layout === "portraits" ? <>
          <div className="talk-portraits">{portraits.map(([name, file]) =>
            <figure key={name} data-reveal>
              <img src={import.meta.env.BASE_URL + "images/" + file} alt={name} />
              <figcaption>{name}</figcaption>
            </figure>
          )}</div>
          <p className="talk-other-names" data-reveal>{c.names?.slice(5).join(" · ")}</p>
        </> : c.layout === "table" ? (
          <table className="talk-table">
            <thead><tr><th>FIELD</th><th>CAPABILITY</th><th>CONTEXT AND LIMITS</th></tr></thead>
            <tbody>{c.body.map((row, i) => <tr key={i} data-reveal>{row.map((t,j) =>
              j === 0 ? <th scope="row" key={j}>{t}</th> : <td key={j}>{t}</td>
            )}</tr>)}</tbody>
          </table>
        ) : c.layout === "security-roles" ? (
          <div className="talk-security-roles-body">
            <div className="security-flow">
              <div className="security-flow-box security-flow-bordered" data-reveal>
                AI Becomes Part of Our Systems
              </div>
              <div className="security-flow-arrow" data-reveal>
                <svg width="26" height="30" viewBox="0 0 26 30" fill="none">
                  <line x1="13" y1="2" x2="13" y2="22" stroke="var(--cyan)" strokeWidth="2.5" />
                  <polyline points="7,15 13,22 19,15" stroke="var(--cyan)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="security-flow-box security-flow-bordered" data-reveal>
                AI Systems Need Security
              </div>
              <div className="security-branch-connector" data-reveal>
                <svg width="624" height="46" viewBox="0 0 624 46" fill="none">
                  <line x1="312" y1="0" x2="312" y2="18" stroke="var(--cyan)" strokeWidth="2" />
                  <line x1="145" y1="18" x2="479" y2="18" stroke="var(--cyan)" strokeWidth="2" />
                  <line x1="145" y1="18" x2="145" y2="38" stroke="var(--cyan)" strokeWidth="2" />
                  <polyline points="139,30 145,38 151,30" stroke="var(--cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <line x1="479" y1="18" x2="479" y2="38" stroke="var(--cyan)" strokeWidth="2" />
                  <polyline points="473,30 479,38 485,30" stroke="var(--cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="security-roles-cards">
                <div className="security-role-card" data-reveal>
                  AI Security Engineer
                </div>
                <div className="security-role-card" data-reveal>
                  AI Red Teamer
                </div>
              </div>
            </div>

            <div className="security-takeaway" data-reveal>
              <div className="security-takeaway-label">KEY TAKEAWAY</div>
              <div className="security-takeaway-quote">
                &ldquo;The more technology grows, the more cybersecurity grows with it.&rdquo;
              </div>
            </div>
          </div>
        ) : <div className="talk-content">
          {c.body.map((row, i) => <div className="talk-item" data-reveal key={i}>
            {c.layout === "metrics" ? <>
              {c.sourceSlide === 5 && <img className="talk-metric-portrait" src={import.meta.env.BASE_URL + "images/" + portraits.find(([name]) => name === row[1])![1]} alt={row[1]} />}
              <strong className="talk-number">{row[0]}</strong>
              <h2>{row[1]}</h2><p>{row[2]}</p>
            </> : c.layout === "rows" ? <>
              <h2>{row[0]}</h2><strong>{row[1]}</strong><p>{row[2]}</p>
            </> : <>
              {c.layout === "pipeline" ? <span className="mono talk-step">{"0" + (i + 1)}</span> : null}
              <h2>{row[0]}</h2>{row.slice(1).map((text, j) => <p key={j}>{text}</p>)}
            </>}
          </div>)}
        </div>}
        {c.layout !== "security-roles" && c.question ? <p className="talk-question" data-reveal>{c.question}</p> : null}
        {c.layout !== "security-roles" && c.tags ? <div className="talk-tags" data-reveal>{c.tags.map(t => <span key={t}>{t}</span>)}</div> : null}
        {c.layout !== "security-roles" && c.foot ? <p className="talk-foot" data-reveal>{c.foot}</p> : null}
      </div>
    </>
  );
}
