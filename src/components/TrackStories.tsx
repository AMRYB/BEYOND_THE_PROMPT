import type gsap from 'gsap';

const nodes=[[620,540],[910,540],[810,320],[1150,320],[520,290],[480,770],[760,820],[1320,240],[1530,360],[1640,570],[1480,790],[1230,860]];

export function CyberStory() {
  return <div className="cy-story">
    <div className="cy-status-stack">
      <span className="cy-status cy-recon">RECONNAISSANCE</span>
      <span className="cy-status cy-attempt">INTRUSION ATTEMPT</span>
      <span className="cy-status cy-detected">ANOMALY DETECTED</span>
      <span className="cy-status cy-isolated">CONNECTION ISOLATED</span>
    </div>
    <svg className="cy-network" viewBox="0 0 1920 1080" fill="none">
      <defs><linearGradient id="cy-scan-glow"><stop stopColor="#ff606c" stopOpacity="0"/><stop offset="1" stopColor="#ff606c" stopOpacity=".2"/></linearGradient></defs>
      <g className="cy-mesh">
        <path d="M520 290L620 540L480 770L760 820L910 540 M520 290L810 320L1150 320L1320 240L1530 360L1640 570L1480 790L1230 860L760 820 M1150 320L1340 540L1230 860 M1340 540L1530 360 M1340 540L1640 570 M1340 540L1480 790 M810 320L910 540"/>
        <path className="cy-compromised-link" d="M620 540H1340"/>
      </g>
      <g className="cy-nodes">{nodes.map(([x,y],i)=><g key={i} className={i===1?'cy-node cy-relay':'cy-node'}><circle cx={x} cy={y} r={i===1?19:12}/><circle cx={x} cy={y} r={i===1?6:3}/></g>)}</g>
      <g className="cy-core"><circle cx="1340" cy="540" r="65"/><circle cx="1340" cy="540" r="45"/><path d="M1320 520H1333V533H1320Z M1347 520H1360V533H1347Z M1320 547H1333V560H1320Z M1347 547H1360V560H1347Z"/><text x="1340" y="645">CORE</text></g>
      <g className="cy-origin"><path d="M180 507L213 540L180 573L147 540Z"/><circle cx="180" cy="540" r="49"/><text x="180" y="631">UNKNOWN SOURCE</text></g>
      <g className="cy-scanner"><rect x="250" y="180" width="100" height="720" fill="url(#cy-scan-glow)"/><path d="M350 180V900"/></g>
      <path className="cy-attack-route" d="M213 540H1040"/>
      <circle className="cy-attack-packet" cx="213" cy="540" r="8"/>
      <circle className="cy-packet-trail" cx="213" cy="540" r="3"/>
      <circle className="cy-detector" cx="1340" cy="540" r="30"/>
      <g className="cy-quarantine"><path d="M795 440H1080V640H795Z"/><path d="M1110 405V675"/><text x="938" y="701">SESSION REVOKED</text></g>
      <path className="cy-reroute" d="M620 540L810 320H1150L1340 540"/>
      <circle className="cy-safe-packet" cx="620" cy="540" r="7"/>
      <g className="cy-block-mark"><circle cx="930" cy="540" r="32"/><path d="M918 528L942 552 M942 528L918 552"/></g>
    </svg>
  </div>;
}

export function animateCyberStory(tl:gsap.core.Timeline) {
  tl.fromTo('.cy-mesh path',{strokeDashoffset:2500},{strokeDashoffset:0,duration:1.5,ease:'power2.inOut'},.05)
    .fromTo('.cy-node',{autoAlpha:0,scale:.2,svgOrigin:'960 540'},{autoAlpha:1,scale:1,duration:.7,stagger:.055,ease:'power3.out'},.3)
    .fromTo('.cy-core',{autoAlpha:0,scale:.6,svgOrigin:'1340 540'},{autoAlpha:1,scale:1,duration:.8,ease:'back.out(1.3)'},.3)
    .to('.cy-recon',{autoAlpha:1,duration:.3},.4)
    .fromTo('.cy-origin',{autoAlpha:0,scale:.65,svgOrigin:'180 540'},{autoAlpha:1,scale:1,duration:.6},1)
    .fromTo('.cy-scanner',{autoAlpha:0,x:0},{autoAlpha:1,x:700,duration:2,ease:'none'},1)
    .to('.cy-scanner',{autoAlpha:0,duration:.3},2.8)
    .to('.cy-recon',{autoAlpha:0,duration:.2},2)
    .to('.cy-attempt',{autoAlpha:1,duration:.25},2.2)
    .fromTo('.cy-attack-route',{strokeDashoffset:850},{strokeDashoffset:0,duration:1.5,ease:'none'},2.05)
    .fromTo('.cy-attack-packet',{autoAlpha:0},{autoAlpha:1,duration:.1},2.15)
    .to('.cy-attack-packet',{attr:{cx:620},duration:.85,ease:'none'},2.15)
    .to('.cy-attack-packet',{attr:{cx:910},duration:.65,ease:'none'},3)
    .to('.cy-relay circle',{stroke:'#ff626d',fill:'#ff626d33',duration:.25},3.5)
    .to('.cy-compromised-link',{stroke:'#ff626d',duration:.3},3.5)
    .to('.cy-attack-packet',{attr:{cx:1040},duration:.45,ease:'power2.out'},3.65)
    .fromTo('.cy-packet-trail',{autoAlpha:0},{autoAlpha:.6,attr:{cx:980},duration:1.35,ease:'none'},2.65)
    .to('.cy-attempt',{autoAlpha:0,duration:.2},4)
    .to('.cy-detected',{autoAlpha:1,duration:.25},4.2)
    .fromTo('.cy-detector',{autoAlpha:.8,attr:{r:30}},{autoAlpha:0,attr:{r:580},duration:1.4,ease:'power2.out'},4)
    .fromTo('.cy-quarantine path',{strokeDashoffset:1100},{strokeDashoffset:0,duration:.85,ease:'power2.inOut'},4.65)
    .to('.cy-quarantine',{autoAlpha:1,duration:.3},4.65)
    .to('.cy-attack-packet,.cy-packet-trail',{autoAlpha:0,duration:.25},5.3)
    .to('.cy-attack-route,.cy-compromised-link',{autoAlpha:.12,duration:.4},5.3)
    .fromTo('.cy-block-mark',{autoAlpha:0,scale:.5,svgOrigin:'930 540'},{autoAlpha:1,scale:1,duration:.4,ease:'back.out(1.5)'},5.3)
    .to('.cy-detected',{autoAlpha:0,duration:.2},5.7)
    .to('.cy-isolated',{autoAlpha:1,duration:.3},5.95)
    .fromTo('.cy-reroute',{strokeDashoffset:1000},{strokeDashoffset:0,duration:.85,ease:'power2.out'},5.85)
    .to('.cy-safe-packet',{autoAlpha:1,duration:.1},6)
    .to('.cy-safe-packet',{attr:{cx:810,cy:320},duration:.4,ease:'none'},6)
    .to('.cy-safe-packet',{attr:{cx:1150,cy:320},duration:.5,ease:'none'},6.4)
    .to('.cy-safe-packet',{attr:{cx:1340,cy:540},duration:.35,ease:'none'},6.9)
    .to('.cy-core circle',{stroke:'#7fe9d3',duration:.35},7.05)
    .to('.cy-story',{autoAlpha:0,scale:1.1,duration:.8,ease:'power3.in'},7.3);
}

export function ServiceStory() {
  return <div className="cs-story">
    <svg className="cs-routing" viewBox="0 0 1920 1080" fill="none"><path className="cs-route" d="M560 225C800 80 1130 80 1370 225"/><circle className="cs-transfer-dot" cx="560" cy="225" r="7"/><path className="cs-resolution-ring" d="M1270 225A100 100 0 1 1 1470 225A100 100 0 1 1 1270 225"/></svg>
    <div className="cs-person cs-customer"><svg viewBox="0 0 90 90" fill="none"><circle cx="45" cy="45" r="42"/><circle cx="45" cy="33" r="12"/><path d="M21 66C21 43 69 43 69 66"/></svg><span>CUSTOMER</span></div>
    <div className="cs-person cs-assistant">
      <svg className="cs-ai-avatar" viewBox="0 0 90 90" fill="none"><path d="M45 3L81 24V66L45 87L9 66V24Z"/><circle cx="29" cy="45" r="3"/><circle cx="45" cy="45" r="3"/><circle cx="61" cy="45" r="3"/></svg>
      <svg className="cs-human-avatar" viewBox="0 0 90 90" fill="none"><circle cx="45" cy="45" r="42"/><circle cx="45" cy="32" r="12"/><path d="M21 66C21 43 69 43 69 66 M25 27C11 28 12 52 25 53 M65 27C79 28 78 52 65 53 M65 53V64H56"/></svg>
      <span className="cs-ai-label">AI ASSISTANT</span><span className="cs-human-label">HUMAN AGENT</span>
    </div>
    <div className="cs-message cs-request"><small>01 / THE REQUEST</small><p>I was charged twice.</p><i/></div>
    <div className="cs-typing"><i/><i/><i/></div>
    <div className="cs-message cs-bot-reply"><small>AUTOMATED REPLY</small><p>Your payment is complete.</p><i/><b className="cs-no-resolution">NO RESOLUTION</b></div>
    <div className="cs-message cs-followup"><p>That doesn't solve it.</p><i/></div>
    <div className="cs-handoff">CONTEXT → HUMAN</div>
    <div className="cs-message cs-human-reply"><small>UNDERSTOOD.</small><p>Duplicate charge confirmed.</p><strong>Refund started. <svg viewBox="0 0 30 30" fill="none"><path d="M5 15L12 22L25 7"/></svg></strong><i/></div>
  </div>;
}

export function animateServiceStory(tl:gsap.core.Timeline) {
  tl.fromTo('.cs-person',{autoAlpha:0,y:30,scale:.85},{autoAlpha:1,y:0,scale:1,duration:.7,stagger:.15,ease:'power3.out'},.15)
    .fromTo('.cs-route',{strokeDashoffset:1000},{strokeDashoffset:0,duration:1.1,ease:'power2.inOut'},.3)
    .fromTo('.cs-request',{autoAlpha:0,x:-90,y:20,scale:.8},{autoAlpha:1,x:0,y:0,scale:1,duration:.75,ease:'back.out(1.2)'},.55)
    .to('.cs-typing',{autoAlpha:1,duration:.25},1.35)
    .fromTo('.cs-typing i',{y:0},{y:-8,duration:.18,stagger:.1,yoyo:true,repeat:3},1.45)
    .to('.cs-typing',{autoAlpha:0,duration:.2},2.05)
    .fromTo('.cs-bot-reply',{autoAlpha:0,x:90,y:20,scale:.8},{autoAlpha:1,x:0,y:0,scale:1,duration:.65,ease:'back.out(1.2)'},2.05)
    .fromTo('.cs-followup',{autoAlpha:0,x:-80,y:15},{autoAlpha:1,x:0,y:0,duration:.55,ease:'power3.out'},3.25)
    .to('.cs-bot-reply',{borderColor:'#ff6b7688',x:7,duration:.09,yoyo:true,repeat:3},3.65)
    .to('.cs-no-resolution',{autoAlpha:1,duration:.3},3.75)
    .to('.cs-bot-reply',{autoAlpha:.2,y:28,duration:.5},4.15)
    .to('.cs-ai-avatar,.cs-ai-label',{autoAlpha:0,scale:.6,duration:.4},4.25)
    .fromTo('.cs-human-avatar,.cs-human-label',{autoAlpha:0,scale:.8},{autoAlpha:1,scale:1,duration:.55,ease:'back.out(1.5)'},4.5)
    .to('.cs-route',{stroke:'#80e9d1',duration:.35},4.4)
    .fromTo('.cs-transfer-dot',{autoAlpha:0,attr:{cx:560,cy:225}},{autoAlpha:1,attr:{cx:960,cy:130},duration:.4,ease:'none'},4.45)
    .to('.cs-transfer-dot',{attr:{cx:1370,cy:225},duration:.4,ease:'none'},4.85)
    .to('.cs-transfer-dot',{autoAlpha:0,duration:.1},5.25)
    .fromTo('.cs-handoff',{autoAlpha:0,y:10},{autoAlpha:1,y:0,duration:.4},4.5)
    .to('.cs-followup',{autoAlpha:.25,duration:.4},5.15)
    .fromTo('.cs-human-reply',{autoAlpha:0,x:90,y:20,scale:.8},{autoAlpha:1,x:0,y:0,scale:1,duration:.7,ease:'back.out(1.1)'},5.3)
    .fromTo('.cs-human-reply svg path',{strokeDashoffset:40},{strokeDashoffset:0,duration:.5},6.05)
    .fromTo('.cs-resolution-ring',{autoAlpha:.7,strokeDashoffset:650},{autoAlpha:0,strokeDashoffset:0,duration:1.05,ease:'power2.out'},6)
    .to('.cs-message',{autoAlpha:0,y:i=>i%2?-65:65,scale:.9,duration:.55,stagger:.04,ease:'power2.in'},7.05)
    .to('.cs-person,.cs-routing,.cs-handoff',{autoAlpha:0,duration:.6},7.1);
}

const translationTokens=['B','ر','a','ك','e','ل','g','ف'];
export function TranslationStory() {
  return <div className="tr-story">
    <div className="tr-language tr-language-en">ENGLISH <span>EN</span></div>
    <div className="tr-language tr-language-ar">العربية <span>AR</span></div>
    <div className="tr-wave">{Array.from({length:27},(_,i)=><i key={i} style={{height:18+Math.abs(Math.sin(i*1.7))*58}}/>)}</div>
    <div className="tr-source">{Array.from('Break a leg.').map((letter,i)=><span key={i}>{letter===' '?String.fromCharCode(160):letter}</span>)}</div>
    <div className="tr-literal" lang="ar" dir="rtl">اكسر ساقًا.<i/></div>
    <div className="tr-literal-label">LITERAL ≠ MEANING</div>
    <svg className="tr-flow" viewBox="0 0 1920 1080" fill="none"><path d="M620 470H790Q960 370 1130 470H1300"/><circle className="tr-context-ring" cx="960" cy="470" r="24"/></svg>
    <div className="tr-token-stream">{translationTokens.map((letter,i)=><span key={i} style={{top:(i%3-1)*48,left:i*28}}>{letter}</span>)}</div>
    <div className="tr-context"><small>ADD THE CONTEXT</small><p>Before a performance.</p></div>
    <div className="tr-meaning-en">Good luck.</div>
    <div className="tr-meaning-ar" lang="ar" dir="rtl">بالتوفيق!</div>
    <div className="tr-preserved"><svg viewBox="0 0 30 30" fill="none"><path d="M5 15L12 22L25 7"/></svg><span>MEANING PRESERVED</span></div>
  </div>;
}

export function animateTranslationStory(tl:gsap.core.Timeline) {
  tl.fromTo('.tr-language',{autoAlpha:0,y:25},{autoAlpha:1,y:0,duration:.7,stagger:.12},.1)
    .to('.tr-wave',{autoAlpha:.75,duration:.3},.2)
    .fromTo('.tr-wave i',{scaleY:.25},{scaleY:1,duration:.25,stagger:.018,yoyo:true,repeat:5,ease:'sine.inOut'},.25)
    .fromTo('.tr-source span',{autoAlpha:0,y:45,rotationX:-65},{autoAlpha:1,y:0,rotationX:0,duration:.5,stagger:.055,ease:'power3.out'},.75)
    .fromTo('.tr-flow path',{strokeDashoffset:800},{strokeDashoffset:0,duration:1.2,ease:'power2.inOut'},1)
    .fromTo('.tr-token-stream span',{autoAlpha:0,x:-180,scale:.6},{autoAlpha:.7,x:150,scale:1,duration:.85,stagger:.075,repeat:1,ease:'none'},1.1)
    .fromTo('.tr-literal',{autoAlpha:0,x:60,filter:'blur(7px)'},{autoAlpha:1,x:0,filter:'blur(0px)',duration:.7,ease:'power3.out'},2.05)
    .to('.tr-literal-label',{autoAlpha:1,duration:.3},3)
    .fromTo('.tr-literal i',{scaleX:0},{scaleX:1,duration:.35,ease:'power2.out'},3)
    .fromTo('.tr-context',{autoAlpha:0,y:45},{autoAlpha:1,y:0,duration:.65,ease:'power3.out'},3.5)
    .to('.tr-token-stream',{autoAlpha:0,duration:.4},3.6)
    .fromTo('.tr-context-ring',{autoAlpha:.7,attr:{r:24}},{autoAlpha:0,attr:{r:155},duration:.9,ease:'power2.out'},3.8)
    .to('.tr-flow path',{stroke:'#8ee7d3',duration:.5},4)
    .to('.tr-literal,.tr-literal-label',{autoAlpha:0,y:-20,duration:.45},4.35)
    .to('.tr-source',{autoAlpha:0,y:-20,duration:.45},4.35)
    .fromTo('.tr-meaning-en',{autoAlpha:0,y:40,filter:'blur(6px)'},{autoAlpha:1,y:0,filter:'blur(0px)',duration:.7,ease:'power3.out'},4.8)
    .fromTo('.tr-meaning-ar',{autoAlpha:0,y:40,filter:'blur(6px)'},{autoAlpha:1,y:0,filter:'blur(0px)',duration:.7,ease:'power3.out'},4.95)
    .fromTo('.tr-preserved',{autoAlpha:0,y:20},{autoAlpha:1,y:0,duration:.5},5.5)
    .fromTo('.tr-preserved svg path',{strokeDashoffset:40},{strokeDashoffset:0,duration:.45},5.65)
    .to('.tr-wave',{autoAlpha:.15,duration:.5},5.5)
    .to('.tr-story',{autoAlpha:0,scale:1.08,duration:.65,ease:'power3.in'},7.2);
}
