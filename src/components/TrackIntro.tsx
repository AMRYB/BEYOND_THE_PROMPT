import {useEffect,useLayoutEffect,useRef} from 'react';
import gsap from 'gsap';
import type {Track} from '../data/tracks';
import {CyberStory,ServiceStory,animateCyberStory,animateServiceStory} from './TrackStories';

const sparks=Array.from({length:28},(_,i)=>{
  const angle=i*2.39996, radius=380+(i%5)*95;
  return {x:Math.cos(angle)*radius,y:Math.sin(angle)*radius*.66};
});

export function TrackIntro({track,paused,onComplete}:{track:Track;paused:boolean;onComplete:()=>void}) {
  const title=track.title;
  const revealAt=track.theme==='security'?7.7:track.theme==='service'?7.65:5.75;
  const root=useRef<HTMLDivElement>(null);
  const motion=useRef<gsap.core.Timeline|null>(null);
  const pausedNow=useRef(paused);
  const complete=useRef(onComplete);
  pausedNow.current=paused;
  complete.current=onComplete;
  useLayoutEffect(()=>{
    const ctx=gsap.context(()=>{
      const tl=gsap.timeline({paused:pausedNow.current});
      motion.current=tl;
      if(matchMedia('(prefers-reduced-motion: reduce)').matches) {
        tl.to({}, {duration:.7}).call(()=>complete.current());
        return;
      }
      if(track.theme==='security') animateCyberStory(tl);
      else if(track.theme==='service') animateServiceStory(tl);
      else {
      tl.fromTo('.mg-glyph',{autoAlpha:0,scale:.4,rotation:-18},{autoAlpha:1,scale:1,rotation:0,duration:.65,ease:'back.out(1.5)'},.1)
        .fromTo('.mg-glyph span:first-child',{x:-80},{x:0,duration:.7,ease:'power3.out'},.1)
        .fromTo('.mg-glyph span:last-child',{x:80},{x:0,duration:.7,ease:'power3.out'},.1)
        .fromTo('.mg-wire path',{strokeDashoffset:1800},{strokeDashoffset:0,duration:1.7,ease:'power2.inOut'},.3)
        .fromTo('.mg-rings',{autoAlpha:0,scale:.5,rotation:-45},{autoAlpha:.45,scale:1,rotation:0,duration:1.7,ease:'power3.out'},.4)
        .to('.mg-glyph',{scale:.3,x:-560,y:-300,autoAlpha:0,duration:.65,ease:'power3.inOut'},1)
        .fromTo('.mg-browser',{autoAlpha:0,scale:.55,rotationY:-35,rotationX:18,z:-450},{autoAlpha:1,scale:1,rotationY:0,rotationX:0,z:0,duration:1.1,ease:'power3.inOut'},1.05)
        .fromTo('.mg-toolbar',{autoAlpha:0,y:-30},{autoAlpha:1,y:0,duration:.5},1.5)
        .fromTo('.mg-piece',{autoAlpha:0,y:95,z:200,rotationX:60,scale:.7},{autoAlpha:1,y:0,z:0,rotationX:0,scale:1,duration:.7,stagger:.075,ease:'back.out(1.2)'},1.7)
        .fromTo('.mg-device',{autoAlpha:0,x:160,z:-160,rotationY:40},{autoAlpha:1,x:0,z:100,rotationY:0,duration:1,ease:'power3.out',stagger:.15},2.35)
        .to('.mg-world',{rotationY:-19,rotationX:9,x:-45,scale:1.04,duration:1.1,ease:'power2.inOut'},2.65)
        .fromTo('.mg-cursor',{autoAlpha:0,x:-260,y:160},{autoAlpha:1,x:195,y:10,duration:1.25,ease:'power2.inOut'},2.8)
        .to('.mg-cursor',{scale:.82,duration:.14,yoyo:true,repeat:1},4.05)
        .fromTo('.mg-click',{autoAlpha:.8,scale:0},{autoAlpha:0,scale:4,duration:.7,ease:'power2.out'},4.05)
        .to('.mg-hero-art',{rotation:track.theme==='web'?110:-8,scale:1.18,duration:.85,ease:'power3.inOut'},4.05)
        .to('.mg-world',{rotationY:21,rotationX:-8,x:55,scale:1.08,duration:1,ease:'power2.inOut'},4)
        .to('.mg-cursor',{autoAlpha:0,duration:.25},4.7)
        .to('.mg-piece',{x:i=>(i%2?1:-1)*(220+(i%3)*95),y:i=>(i%3-1)*330,z:850,rotation:i=>(i%2?32:-32),autoAlpha:0,scale:1.25,duration:.85,stagger:.03,ease:'power3.in'},5.05)
        .to('.mg-device',{x:i=>i===0?-480:480,y:i=>i===0?180:-180,z:700,rotationY:55,autoAlpha:0,duration:.8,ease:'power3.in'},5.1)
        .to('.mg-browser',{scale:1.3,autoAlpha:0,duration:.6,ease:'power3.in'},5.5)
        .to('.mg-wire',{autoAlpha:0,scale:1.5,duration:.75},5.2)
        .to('.mg-rings',{scale:1.9,rotation:65,autoAlpha:0,duration:1,ease:'power3.in'},5.2);
      }
      tl.fromTo('.mg-speed',{autoAlpha:0,scaleX:.25},{autoAlpha:.7,scaleX:1.3,duration:.3,ease:'power3.in'},revealAt-.25)
        .to('.mg-speed',{autoAlpha:0,duration:.45},revealAt+.05)
        .fromTo('.mg-letter',{autoAlpha:0,y:140,z:160,rotationX:-90,filter:'blur(10px)'},{autoAlpha:1,y:0,z:0,rotationX:0,filter:'blur(0px)',duration:1,stagger:.035,ease:'power4.out'},revealAt)
        .fromTo('.mg-sparks i',{autoAlpha:0,scale:0,x:0,y:0},{autoAlpha:.6,scale:1,x:i=>sparks[i].x,y:i=>sparks[i].y,rotation:i=>i*29,duration:1.6,ease:'power3.out'},revealAt-.1)
        .fromTo('.mg-bracket.left',{autoAlpha:0,x:120},{autoAlpha:.8,x:0,duration:.85,ease:'power3.out'},revealAt+.65)
        .fromTo('.mg-bracket.right',{autoAlpha:0,x:-120},{autoAlpha:.8,x:0,duration:.85,ease:'power3.out'},revealAt+.65)
        .to('.mg-glitch.cyan',{autoAlpha:.75,x:14,duration:.04},revealAt+1.2)
        .to('.mg-glitch.violet',{autoAlpha:.55,x:-12,duration:.04},revealAt+1.24)
        .to('.mg-glitch.cyan',{x:-8,duration:.06},revealAt+1.28)
        .to('.mg-glitch.violet',{x:7,duration:.06},revealAt+1.34)
        .to('.mg-glitch',{autoAlpha:0,x:0,duration:.05},revealAt+1.41)
        .to('.mg-sparks i',{autoAlpha:.18,scale:.65,duration:1.5},revealAt+1.6)
        .set('.mg-construction',{visibility:'hidden'},revealAt+1.75)
        .to('.web-intro-center',{autoAlpha:0,y:-20,scale:1.04,duration:.4,ease:'power2.in'},revealAt+3.25)
        .to(root.current,{opacity:0,duration:.45},revealAt+3.5)
        .call(()=>complete.current());
    },root);
    return ()=>{motion.current=null;ctx.revert();};
  },[title,track.theme,revealAt]);
  useEffect(()=>{motion.current?.paused(paused);},[paused]);

  return <div ref={root} className="web-intro" data-paused={paused} data-track={track.id} data-theme={track.theme}>
    <div className="mg-atmosphere" aria-hidden="true"/>
    <div className="mg-construction" aria-hidden="true">
      {track.theme==='security'?<CyberStory/>:track.theme==='service'?<ServiceStory/>:<>
      <div className="mg-glyph"><span>&lt;</span><i>/</i><span>&gt;</span></div>
      <svg className="mg-wire" viewBox="0 0 1920 1080" fill="none">
        <path d="M340 320V210H650 M1270 210H1580V320 M1580 760V870H1270 M650 870H340V760 M0 540H340 M1580 540H1920"/>
        <path d="M520 150V930 M1400 150V930 M250 300H1670 M250 780H1670"/>
      </svg>
      <div className="mg-rings"><i/><i/><i/></div>
      <div className="mg-camera">
        <div className="mg-world">
          <div className="mg-browser">
            <div className="mg-toolbar"><div><i/><i/><i/></div><span/><b>↗</b></div>
            <div className="mg-site-nav mg-piece"><i/><span/><span/><span/><b/></div>
            <div className="mg-hero-copy mg-piece"><i/><strong/><strong/><span/><span/><b/></div>
            <div className="mg-hero-visual mg-piece"><div className="mg-hero-art">
              {track.theme==='web'?<><i/><i/><i/></>:
                <svg className="mg-track-symbol translation-symbol" viewBox="0 0 180 180" fill="none"><text x="23" y="98">A</text><text x="112" y="138">ع</text><path d="M25 132H86L72 118 M153 56H91L104 70"/></svg>}
            </div><b/><span/></div>
            {[0,1,2].map(i=><div className="mg-card mg-piece" key={i} style={{left:52+i*247}}><div/><i/><span/><span/></div>)}
            <div className="mg-cursor"><svg viewBox="0 0 32 38"><path d="M2 2L27 24H15L10 35Z"/></svg><i className="mg-click"/></div>
          </div>
          <div className="mg-tablet mg-device"><div/><i/><section><b/><b/><b/></section></div>
          <div className="mg-phone mg-device"><i/><div/><b/><span/><span/><section><i/><i/></section></div>
        </div>
      </div>
      </>}
    </div>
    <div className="mg-speed" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div>
    <div className="mg-sparks" aria-hidden="true">{sparks.map((_,i)=><i key={i} className={i%3===0?'cross':''}/>)}</div>
    <div className="web-intro-center">
      <i className="mg-bracket left" aria-hidden="true"/>
      <h1 className="web-intro-title" aria-label={title}>
        <span aria-hidden="true">{Array.from(title).map((letter,i)=><span className="mg-letter" key={i}>{letter===' '?String.fromCharCode(160):letter}</span>)}</span>
      </h1>
      <span className="mg-glitch cyan" aria-hidden="true">{title}</span>
      <span className="mg-glitch violet" aria-hidden="true">{title}</span>
      <i className="mg-bracket right" aria-hidden="true"/>
    </div>
    <div className="mg-grain" aria-hidden="true"/>
  </div>;
}
