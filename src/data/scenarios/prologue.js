// シナリオ本文・背景・立ち絵はここで管理。IDは公開後も変更しない。
const hero = { image: './assets/images/title-hero.svg', alt: '主人公（仮イラスト）' };
export const prologue = {
  id: 'prologue', route: 'prologue', chapter: '序章', title: '俺の金を返せ',
  nextMission: { number: '01', title: 'JRAに損させろ' },
  scenes: [
    { id: 'weekend', speaker: '', text: '毎週末、競馬場に通っていた主人公。', background: 'day', location: 'ある週末・競馬場' },
    { id: 'hope', speaker: '主人公', text: '今週こそは勝てる。\n来週こそは取り返せる。', background: 'day', location: '競馬場' },
    { id: 'empty-wallet', speaker: '', text: 'そう信じて馬券を買い続けた結果、財布の中身は空っぽになっていた。', background: 'evening', location: 'レース終了後' },
    { id: 'bank', speaker: '主人公', text: 'JRA信用金庫。\n毎週欠かさず預金しているのに、一向に引き出せない。', background: 'evening', location: '競馬場・帰り道' },
    { id: 'facilities', speaker: '主人公', text: 'そのくせ警備員は何人もいる。照明は煌々と輝き、芝生は俺の家の庭よりも綺麗だ。', background: 'evening', location: '競馬場・帰り道' },
    { id: 'realization', speaker: '主人公', text: '……全部、俺たちの金じゃないか？', background: 'resolve', location: '競馬場・帰り道', character: hero },
    { id: 'anger', speaker: '主人公', text: '許すまじ、JRA。', background: 'resolve', location: '競馬場・帰り道', character: hero },
    { id: 'promise', speaker: '主人公', text: '今まで預けた金、利子をつけて全部返してもらうぞ。', background: 'resolve', location: '競馬場・帰り道', character: hero },
    { id: 'title-call', speaker: '', text: 'これは、一人の競馬民による壮大な取り立ての物語。', background: 'resolve', location: '逆襲の始まり', character: hero },
  ],
};
