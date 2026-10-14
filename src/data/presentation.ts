import {talkContent} from './talkContent';
const previousPresentation = {
  title: "BEYOND THE PROMPT",
  subtitle: "THE RISKS OF AI",
  presenter: "Amr Yasser",
  team: "[TEAM NAME]",
  agenda: [
    "Frontend Development",
    "Backend Development",
    "Cybersecurity",
    "Software Testing",
    "AI Agents",
  ],
  scenes: [
    {
      label: "The opening",
      title: "HELLO.",
      section: "PROLOGUE",
      duration: "00:30",
    },
    {
      label: "The question",
      title: "WILL AI REPLACE US?",
      section: "THE QUESTION",
      duration: "01:00",
    },
    {
      label: "The gyroscope",
      title: "DO YOU KNOW THE GYROSCOPE?",
      section: "A FAMILIAR TECHNOLOGY",
      duration: "01:15",
    },
    {
      label: "Why are pilots still here?",
      title: "AUTOPILOT HAS HAD DECADES. WHY ARE PILOTS STILL HERE?",
      section: "THE LONG VIEW",
      duration: "01:30",
    },
    {
      label: "Automation ≠ accountability",
      title: "AUTOMATION IS NOT ACCOUNTABILITY.",
      section: "THE HUMAN IN THE LOOP",
      duration: "01:15",
    },
    {
      label: "Yes. And no.",
      title: "YES. AND NO.",
      section: "THE NUANCE",
      duration: "01:00",
    },
    {
      label: "Figma: the familiar UI",
      title: "FIRST DRAFT. FAMILIAR UI.",
      section: "THE DESIGN STORY",
      duration: "01:30",
    },
    {
      label: "Moltbook: exposed data",
      title: "BUILT FAST. EXPOSED FAST.",
      section: "THE DATA STORY",
      duration: "01:30",
    },
    {
      label: "Nine seconds",
      title: "09 SECONDS.",
      section: "THE CONSEQUENCE",
      duration: "02:00",
    },
    {
      label: "What comes next",
      title: "SO… WHAT’S NEXT?",
      section: "THE NEXT CHAPTER",
      duration: "01:00",
    },
  ],
};

export type SceneInfo={label:string;title:string;section:string;duration:string;kind:'logo'|'supervision'|'presenters'|'opening'|'talk'|'figma'|'moltbook'|'incident'|'denim';legacyIndex?:number;sourceSlide?:number};
const added=(slides:number[]):SceneInfo[]=>slides.map(sourceSlide=>{
 const c=talkContent.find(c=>c.sourceSlide===sourceSlide)!;
 return {label:c.heading.replace(/\n/g,' ').replace(/\./g,''),title:c.heading,section:c.section,duration:'00:35',kind:'talk',sourceSlide};
});
export const presentation={...previousPresentation,agenda:['Customer Service','Web Development','Cybersecurity','Translation / Transcription'],scenes:[
{label:'University emblem',title:'HELWAN NATIONAL UNIVERSITY',section:'INTRODUCTION',duration:'00:10',kind:'logo'},
{label:'Supervision',title:'Dr. Aya Hesham',section:'HELWAN NATIONAL UNIVERSITY',duration:'00:15',kind:'supervision'},
{label:'The presenters',title:'MEET THE PRESENTERS.',section:'HELWAN NATIONAL UNIVERSITY',duration:'00:30',kind:'presenters'},
...previousPresentation.scenes.slice(0,6).map((s,i)=>({...s,kind:'opening' as const,legacyIndex:i===4?5:i===5?4:i})).filter(s=>![2,4,5].includes(s.legacyIndex)),
...added(Array.from({length:10},(_,i)=>i+3)),
{...previousPresentation.scenes[6],kind:'figma' as const,section:'TRACK 02 / WEB DEVELOPMENT'},
{...previousPresentation.scenes[7],kind:'moltbook' as const,section:'TRACK 02 / WEB DEVELOPMENT'},
{...previousPresentation.scenes[8],kind:'incident' as const,section:'TRACK 02 / WEB DEVELOPMENT',legacyIndex:6},
{label:'Denim: five billion tokens',title:'5 BILLION TOKENS',section:'TRACK 02 / WEB DEVELOPMENT',duration:'02:00',kind:'denim'},
...added([21, 22, 23, 25, 24, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35])
] as SceneInfo[]};
