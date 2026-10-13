import Video from './Video';
import type {TalkContent} from '../data/talkContent';

const leaders=[
  {rank:'01',name:'xbow',reputation:'3,999',signal:'6.73',impact:'17.32',share:1},
  {rank:'02',name:'r3aper___',reputation:'1,927',signal:'7.00',impact:'35.16',share:1927/3999},
  {rank:'03',name:'n3rdnymph',reputation:'1,901',signal:'7.00',impact:'15.00',share:1901/3999},
];

export function Xbow({title,content,paused}:{title:string;content:TalkContent;paused:boolean}) {
  const originalTitle=title==='XBOW.\nAUTONOMOUS TESTING.';
  return <>
    <Video name={content.video} className="talk-film xbow-film" paused={paused}/>
    <div className="xbow-glow" aria-hidden="true"/>
    <div className="scene-body xbow-body">
      <div className="eyebrow" data-reveal>{content.section}</div>
      <div className="xbow-layout">
        <div className="xbow-narrative">
          <h1>{originalTitle?<><span className="title-line"><span data-reveal>XBOW.</span></span><span className="title-line xbow-title-sub"><span data-reveal>AUTONOMOUS<br/>TESTING.</span></span></>:
            title.split('\n').map((line,i)=><span className="title-line" key={i}><span data-reveal>{line}</span></span>)}</h1>
          <p className="xbow-lead" data-reveal>An autonomous pentester.<br/>A human leaderboard.</p>
          <div className="xbow-process">{content.body.map(([step,description],i)=><div key={step} data-reveal><span className="mono">0{i+1}</span><div><h2>{step}</h2><p>{description}</p></div></div>)}</div>
          <p className="xbow-review" data-reveal>Human review before submission.</p>
        </div>
        <section className="xbow-result" aria-label="HackerOne U.S. leaderboard, June 2025">
          <div className="xbow-result-header" data-reveal><span>HACKERONE <i>/</i> U.S. LEADERBOARD</span><small>JUNE 2025</small></div>
          <div className="xbow-rank-hero">
            <div className="xbow-rank-number" data-reveal aria-label="Number one"><span>#</span>1</div>
            <div className="xbow-rank-caption" data-reveal>
              <img src={import.meta.env.BASE_URL+'images/xbow-wordmark.svg'} alt="XBOW"/>
              <p>AUTONOMOUS.<br/><strong>FIRST PLACE.</strong></p>
              <span>REPUTATION</span><b>3,999</b>
            </div>
          </div>
          <table className="xbow-ranking" aria-label="Top three researchers from the published leaderboard snapshot">
            <thead><tr><th scope="col">RANK</th><th scope="col">RESEARCHER</th><th scope="col">REPUTATION</th><th scope="col">SIGNAL</th><th scope="col">IMPACT</th></tr></thead>
            <tbody>{leaders.map(player=><tr key={player.name} className={player.rank==='01'?'xbow-first':''} data-reveal>
              <td className="mono">{player.rank}</td><th scope="row">{player.name}<span className="xbow-score-track" aria-hidden="true"><i style={{width:player.share*100+'%'}}/></span></th>
              <td>{player.reputation}</td><td>{player.signal}</td><td>{player.impact}</td>
            </tr>)}</tbody>
          </table>
          <div className="xbow-result-foot" data-reveal><span>A leaderboard result. A new capability.</span><a href="https://xbow.com/blog/top-1-how-xbow-did-it" target="_blank" rel="noreferrer">ORIGINAL REPORT ↗</a></div>
        </section>
      </div>
    </div>
  </>;
}
