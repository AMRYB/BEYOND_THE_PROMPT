import type {SceneInfo} from './presentation';

export const tracks=[
  {id:'01',title:'CUSTOMER SERVICE',theme:'service'},
  {id:'02',title:'WEB DEVELOPMENT',theme:'web'},
  {id:'03',title:'CYBERSECURITY',theme:'security'},
  {id:'04',title:'TRANSLATION',theme:'translation'},
] as const;
export type Track=(typeof tracks)[number];
export function trackForScene(scene:SceneInfo):Track|null {
  return tracks.find(track=>scene.section.startsWith('TRACK '+track.id+' /'))??null;
}
