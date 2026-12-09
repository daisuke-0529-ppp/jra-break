const hero={image:'./assets/images/title-hero.svg',alt:'主人公（仮イラスト）'};
export const mission03Intro={id:'mission03-intro',route:'mission03',chapter:'第一章',title:'日本競馬の悲願',nextMission:{number:'03',title:'競馬ファンを味方にしろ',action:'project-start',description:'日本競馬世界制覇プロジェクト、始動。'},scenes:[
{id:'governor',speaker:'主人公',text:`知事にはなった。

でも、競馬場を作るために税金を使うには、
ちゃんとした理由がいるよな……。`,background:'day',location:'知事室',character:hero,visual:{type:'realization',icon:'🏛️',label:'大義名分が必要'},effect:'enter'},
{id:'arc',speaker:'ナレーション',text:`そんなある日。

テレビで凱旋門賞の中継を見ていた。
またしても日本馬は敗れた。`,background:'evening',location:'凱旋門賞・テレビ中継（架空）',visual:{type:'race',icon:'🏇',label:'世界の壁'},effect:'drop'},
{id:'idea',speaker:'主人公',text:`毎年フランスまで行って、
負けて帰ってくる。

だったら、日本にフランスと同じ
競馬場を作ればいいんじゃないか？`,background:'resolve',location:'知事室',character:hero,visual:{type:'realization',icon:'💡',label:'日本にロンシャンを！'},effect:'pop'},
{id:'project',speaker:'主人公',text:`日本でフランスの馬場に慣れさせればいい。

地方創生にもなるし、
競馬ファンも俺の味方になるぞ！`,background:'resolve',location:'新たな計画',visual:{type:'promise',icon:'📣',label:'日本競馬世界制覇'},effect:'pop'}]};
