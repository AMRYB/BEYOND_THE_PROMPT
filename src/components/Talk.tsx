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
      <div className={"scene-body talk-body talk-" + c.layout + (c.sourceSlide === 5 ? " talk-metric-portraits" : "")}>
        <div className="eyebrow" data-reveal>{c.section}</div>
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
        {c.question ? <p className="talk-question" data-reveal>{c.question}</p> : null}
        {c.tags ? <div className="talk-tags" data-reveal>{c.tags.map(t => <span key={t}>{t}</span>)}</div> : null}
        {c.foot ? <p className="talk-foot" data-reveal>{c.foot}</p> : null}
      </div>
    </>
  );
}
