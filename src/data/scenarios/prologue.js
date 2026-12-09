// セリフはバッククォート内に直接記述。改行はそのまま画面に反映。
// 公開済みの場面IDは変更しない。effect で登場アニメーションを指定。
const hero = { image: './assets/images/title-hero.svg', alt: '主人公（仮イラスト）' };
export const prologue = {
  id: 'prologue', route: 'prologue', chapter: '序章', title: '俺の金を返せ',
  nextMission: { number: '01', title: 'JRAに損させろ' },
  scenes: [
    {
      id: 'weekend',
      speaker: '',
      text: `毎週末、競馬場に通っていた主人公。`,
      background: 'day',
      location: 'ある週末・競馬場',
      visual: { type: 'race', icon: '🏇', label: '週末の楽しみ' },
      effect: 'enter',
    },
    {
      id: 'hope',
      speaker: '主人公',
      text: `今週こそは勝てる。
来週こそは取り返せる。`,
      background: 'day',
      location: '競馬場',
      visual: { type: 'hope', icon: '🎫', label: '今週こそ！' },
      effect: 'pop',
    },
    {
      id: 'empty-wallet',
      speaker: '',
      text: `そう信じて馬券を買い続けた結果、
財布の中身は空っぽになっていた。`,
      background: 'evening',
      location: 'レース終了後',
      visual: { type: 'wallet', icon: '👛', label: '残高 0円' },
      effect: 'drop',
    },
    {
      id: 'bank',
      speaker: '主人公',
      text: `JRA信用金庫。

毎週欠かさず預金しているのに、
一向に引き出せない。`,
      background: 'evening',
      location: '競馬場・帰り道',
      visual: { type: 'bank', icon: '📒', label: '引き出し 0円' },
      effect: 'enter',
    },
    {
      id: 'facilities',
      speaker: '主人公',
      text: `そのくせ警備員は何人もいる。
照明は煌々と輝き、
芝生は俺の家の庭よりも綺麗だ。`,
      background: 'evening',
      location: '競馬場・帰り道',
      visual: { type: 'facilities', icon: '🏟️', label: '立派な競馬場' },
      effect: 'enter',
    },
    {
      id: 'realization',
      speaker: '主人公',
      text: `……全部、俺たちの金じゃないか？`,
      background: 'resolve',
      location: '競馬場・帰り道',
      character: hero,
      visual: { type: 'realization', label: '！？' },
      effect: 'pop',
    },
    {
      id: 'anger',
      speaker: '主人公',
      text: `許すまじ、JRA。`,
      background: 'resolve',
      location: '競馬場・帰り道',
      character: hero,
      visual: { type: 'anger', label: '許すまじ！' },
      effect: 'shake',
    },
    {
      id: 'promise',
      speaker: '主人公',
      text: `今まで預けた金、
利子をつけて
全部返してもらうぞ。`,
      background: 'resolve',
      location: '競馬場・帰り道',
      character: hero,
      visual: { type: 'promise', label: '取り立て開始！' },
      effect: 'pop',
    },
    {
      id: 'title-call',
      speaker: '',
      text: `これは、一人の競馬民による
壮大な取り立ての物語。`,
      background: 'resolve',
      location: '逆襲の始まり',
      visual: { type: 'title', label: '打倒JRA' },
      effect: 'pop',
    },
  ],
};
