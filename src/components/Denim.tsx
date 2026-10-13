import {useCallback,useEffect,useRef,useState} from "react";
import Video from "./Video";

const asset=(name:string)=>import.meta.env.BASE_URL+"images/"+name;
export function Denim({paused,title}:{paused:boolean;title:string}) {
  const [tab,setTab]=useState<"demo"|"story">("demo");
  const frame=useRef<HTMLIFrameElement>(null);
  const visibility=useCallback(()=>{
    frame.current?.contentWindow?.postMessage({
      type:"presentation-visibility",visible:tab==="demo"&&!paused,
    },location.origin);
  },[tab,paused]);
  useEffect(visibility,[visibility]);
  return <>
    <Video name="figma" className="talk-film" paused={paused}/>
    <div className="scene-body denim-body">
      <div className="eyebrow" data-reveal>TRACK 02 / WEB DEVELOPMENT</div>
      <div className="denim-layout">
        <div className="denim-copy">
          <h1 data-reveal>{title==="5 BILLION TOKENS" ?
            <><span>5 BILLION</span><br/>TOKENS</> : title}</h1>
          <p className="denim-lead" data-reveal>One realistic tear.<br/>A much bigger build.</p>
          <div className="denim-qr-pair" data-reveal>
            <a href="https://denim.scottsun.io/" target="_blank" rel="noreferrer">
              <img src={asset("denim-site-qr.svg")} alt="QR code for the original Break That Denim website"/>
              <span>THE PROJECT</span>
              <small>denim.scottsun.io</small>
            </a>
            <a href="https://github.com/scottstts/Break-That-Denim" target="_blank" rel="noreferrer">
              <img src={asset("denim-github-qr.svg")} alt="QR code for the Break That Denim GitHub repository"/>
              <span>THE CODE</span>
              <small>GitHub / scottstts</small>
            </a>
          </div>
        </div>
        <div className="denim-browser">
          <div className="denim-browser-bar">
            <div className="denim-tabs" role="tablist" aria-label="Denim example">
              <button role="tab" id="denim-demo-tab" aria-controls="denim-demo-panel"
                aria-selected={tab==="demo"} onClick={()=>setTab("demo")}>LIVE DEMO</button>
              <button role="tab" id="denim-story-tab" aria-controls="denim-story-panel"
                aria-selected={tab==="story"} onClick={()=>setTab("story")}>THE STORY</button>
            </div>
          </div>
          <div className="denim-demo-panel" id="denim-demo-panel" role="tabpanel"
            aria-labelledby="denim-demo-tab" hidden={tab!=="demo"}>
            <iframe ref={frame} src={import.meta.env.BASE_URL+"demos/denim/index.html"}
              title="Break That Denim — offline interactive demo" allow="autoplay; fullscreen"
              onLoad={visibility}/>
          </div>
          <div className="denim-story-panel" id="denim-story-panel" role="tabpanel"
            aria-labelledby="denim-story-tab" hidden={tab!=="story"}>
            <img src={asset("denim-creator-post.png")} alt="Scott's post reporting 5 billion Opus 5.5 tokens to create the denim tear simulation"/>
          </div>
        </div>
      </div>
    </div>
  </>;
}
