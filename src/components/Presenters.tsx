import Video from './Video';
import {useEffect,useState} from 'react';
const presenters = [
  ['Amr Yasser Badr Hussein', '931250656'],
  ['Amira Magdy Saad Abou El-Azaim', '931230070'],
  ['Ali Abdo Ali Abdo', '931230186'],
  ['Zainab Mahmoud Saleh', '931250580'],
];
export function UniversityLogo({centered,replay}:{centered:boolean;replay:number}) {
  const [holding,setHolding]=useState(()=>centered&&!matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(()=>{
    if(!centered)return;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){setHolding(false);return;}
    setHolding(true);
    const timer=setTimeout(()=>setHolding(false),1000);
    return ()=>clearTimeout(timer);
  },[centered,replay]);
  return <img className={`presenters-logo shared-university-logo ${centered?(holding?'supervision-logo-hold':'supervision-logo'):'team-logo'}`} src={import.meta.env.BASE_URL+'images/university-glass.png'} alt="Helwan National University glass emblem"/>;
}
export function Supervision({title,paused}:{title:string;paused:boolean}) {
  return <>
    <Video name="hardware" className="presenters-film" paused={paused}/>
    <div className="presenters-glow"/>
    <div className="scene-body supervision-body">
      <p className="mono" data-reveal>UNDER THE SUPERVISION OF</p>
      <h1 data-reveal>{title}</h1>
    </div>
  </>;
}
export function Presenters({title,paused}:{title:string;paused:boolean}) {
  return <>
    <Video name="hardware" className="presenters-film" paused={paused}/>
    <div className="presenters-glow"/>
    <div className="scene-body presenters-body">
      <p className="presenters-university mono" data-reveal>HELWAN NATIONAL UNIVERSITY</p>
      <h1 data-reveal>{title}</h1>
      <div className="presenters-grid">{presenters.map(([name,id],i)=><div className="presenters-person" data-reveal key={id}>
        <span className="presenters-number mono">0{i+1}</span><div><h2>{name}</h2><p className="mono">{id}</p></div>
      </div>)}</div>
    </div>
  </>;
}
