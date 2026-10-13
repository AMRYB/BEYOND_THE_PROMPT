import Video from './Video';
const presenters = [
  ['Amr Yasser Badr Hussein', '931250656'],
  ['Amira Magdy Saad Abou El-Azaim', '931230070'],
  ['Ali Abdo Ali Abdo', '931230186'],
  ['Zainab Mahmoud Saleh', '931250580'],
];
export function Presenters({title,paused}:{title:string;paused:boolean}) {
  return <>
    <Video name="hardware" className="presenters-film" paused={paused}/>
    <div className="presenters-glow"/>
    <div className="scene-body presenters-body">
      <img className="presenters-logo" src={import.meta.env.BASE_URL+'images/university-glass.png'} alt="Helwan National University glass emblem" data-reveal/>
      <p className="presenters-university mono" data-reveal>HELWAN NATIONAL UNIVERSITY</p>
      <h1 data-reveal>{title}</h1>
      <p className="presenters-subtitle" data-reveal>BEYOND THE PROMPT <span>/</span> THE RISKS OF AI</p>
      <div className="presenters-grid">{presenters.map(([name,id],i)=><div className="presenters-person" data-reveal key={id}>
        <span className="presenters-number mono">0{i+1}</span><div><h2>{name}</h2><p className="mono">{id}</p></div>
      </div>)}</div>
    </div>
  </>;
}
