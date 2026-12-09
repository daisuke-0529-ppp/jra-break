// セリフの改行はそのまま表示。{{total}} は実際の2ゲームの合計スコアに置換。
const hero = { image: './assets/images/title-hero.svg', alt: '主人公（仮イラスト）' };
export const mission01After = {
  id: 'mission01-after', route: 'mission01-after', chapter: '第一章', title: '個人の力の限界',
  nextMission: { number: '02', title: '権力を持て', action: 'mission02-enter', description: '次なる作戦へ。' },
  scenes: [
    {id:'small-total', speaker:'主人公', text:`……{{total}}円？

あんだけ頑張って？`, background:'evening', location:'競馬場・帰り道', visual:{type:'wallet',icon:'🪙',label:'{{total}}円'}, effect:'drop'},
    {id:'lifetime', speaker:'主人公', text:`アホらし。
こんなん一生かかっても無理やん。`, background:'evening', location:'競馬場・帰り道', character:hero, visual:{type:'realization',label:'無理やん……'}, effect:'shake'},
    {id:'limit', speaker:'主人公', text:`個人の力では
どうにもならんのか……。`, background:'evening', location:'競馬場・帰り道', visual:{type:'wallet',icon:'💭',label:'個人の限界'}, effect:'enter'},
    {id:'power', speaker:'主人公', text:`……俺にもっと力があれば。`, background:'resolve', location:'新たな決意', character:hero, visual:{type:'promise',label:'もっと力を！'}, effect:'pop'},
  ]
};
