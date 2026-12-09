// 金額は万円。すべて架空の経営モデル。
export const LIMIT=12;
export const TARGET={month:6,independence:70,staff:65,condition:65,council:60,streak:2,cash:3000,ownShare:60};
export const EVENTS=[
 {month:1,title:'中央開催の縮小',text:'月3日あった中央開催の枠が1日に縮小。',centralDays:1},
 {month:2,title:'スポンサー離脱',text:'従来の国内スポンサーが契約を終了。',centralDays:1},
 {month:3,title:'有力騎手の参加減少',text:'人材体制 −8。独自の人材確保が急務。',centralDays:1,staff:-8},
 {month:4,title:'大型重賞との同日開催',text:'集客が今月だけ20%減少。',centralDays:1,demand:.8},
 {month:5,title:'県議会からの追及',text:'議会信任 −8。経営再建の説明が必要。',centralDays:1,council:-8},
 {month:7,title:'中央開催の再縮小',text:'以後は中央開催0日。独自開催が収益の柱になる。',centralDays:0}
];
export const ACTIONS=[
 {id:'crisis-own',name:'独自開催の体制を整える',icon:'🏇',cost:600,gain:{independence:22,staff:5},desc:'独自開催準備 +22 ／ 人材 +5'},
 {id:'crisis-staff',name:'騎手・運営スタッフを確保',icon:'🤝',cost:500,gain:{staff:22,independence:5},desc:'人材 +22 ／ 独自開催準備 +5'},
 {id:'crisis-sponsor',name:'独立スポンサーを獲得',icon:'🏢',cost:0,signing:1200,gain:{council:3},once:true,desc:'契約金 +1,200万円 ／ 月間広告収入 +600万円（1回限り）'},
 {id:'crisis-fans',name:'ファンへの広報・地域連携',icon:'📣',cost:400,gain:{fans:15,council:5},desc:'ファン支持 +15 ／ 議会信任 +5'},
 {id:'crisis-maintain',name:'馬場・施設の重点整備',icon:'🚜',cost:500,gain:{condition:22},desc:'馬場状態 +22（開催による消耗前）'},
 {id:'crisis-council',name:'県議会に再建計画を説明',icon:'🏛️',cost:100,gain:{council:22},desc:'議会信任 +22'},
 {id:'crisis-reform',name:'固定費の見直し',icon:'📊',cost:300,gain:{council:5},once:true,desc:'毎月の固定費 −500万円（1回限り）'},
 {id:'crisis-bridge',name:'緊急つなぎ資金の確保',icon:'💴',cost:0,signing:5000,gain:{council:-8},once:true,desc:'一時支援 +5,000万円 ／ 議会信任 −8（1回限り）'},
 {id:'crisis-wait',name:'現状の体制で営業を続ける',icon:'📅',cost:0,gain:{},desc:'追加費用なし。今月の収支を確定する。'},
 {id:'crisis-complete',name:'経営再建を宣言する',icon:'🏆',cost:0,gain:{},desc:'独立した競馬経済圏の構築へ'}
];
