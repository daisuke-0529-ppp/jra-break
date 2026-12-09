// 章の名称とミッション範囲を一元管理。未実装章も目次には表示する。
export const chapters=Object.freeze([
 {id:'prologue',label:'序章',title:'俺の金を返せ',from:0,to:0},
 {id:'chapter01',label:'第一章',title:'競馬民、権力者になる',from:1,to:4},
 {id:'chapter02',label:'第二章',title:'敵の力を利用せよ',from:5,to:9},
 {id:'chapter03',label:'第三章',title:'競馬戦争',from:10,to:14},
 {id:'final',label:'最終章',title:'JRA信用金庫、満期を迎える',from:15,to:15}
]);
export function missionNumber(story){const m=/^mission(\d{2})(?:-|$)/.exec(story?.route||'');return m?Math.min(15,Number(m[1])):0;}
export function chapterIndex(story){const n=missionNumber(story);return Math.max(0,chapters.findIndex(c=>n>=c.from&&n<=c.to));}
export function chapterEntries(story){const current=chapterIndex(story);return chapters.map((c,i)=>({...c,status:i<current||(i===current&&story?.finale?.phase==='complete'&&current===4)?'clear':i>current?'locked':story?'current':'available'}));}
export function newlyUnlocked(before,after){const a=chapterIndex(before),b=chapterIndex(after);return b>a?chapters[b]:null;}
export function completedMissions(story){let n=missionNumber(story);if(!n)return 0;const cleared=(n===1&&(story.route==='mission01-after'||(story.mission?.results?.length||0)>0))||(n===2&&story.election?.status==='won')||(n===3&&story.project?.phase==='approved')||(n===4&&story.construction?.phase==='complete')||(n===5&&story.operations?.phase==='complete')||(n===6&&story.season?.phase==='complete')||(n===7&&story.international?.phase==='complete')||(n===8&&story.training?.phase==='complete')||(n===9&&story.arc?.phase==='complete')||(n===10&&story.crisis?.phase==='complete')||(n===11&&story.ecosystem?.phase==='complete')||(n===12&&story.alliance?.phase==='complete')||(n===13&&story.returns?.phase==='complete')||(n===14&&story.dominance?.phase==='complete')||(n===15&&story.finale?.phase==='complete');return Math.min(15,n-1+(cleared?1:0));}
