// 万円・人数・頭数・指数。比較相手は実在団体の実績ではなく架空のゲーム内ベンチマーク。
export const LIMIT=16;
export const TARGET=Object.freeze({wins:6,quarter:4,streak:2,cash:3000,condition:60});
export const METRICS=Object.freeze([
 {id:'sales',name:'年間馬券売上',unit:'money',rival:3000000},
 {id:'visitors',name:'年間来場者数',unit:'people',rival:1200000},
 {id:'support',name:'競馬ファン支持率',unit:'percent',rival:50},
 {id:'horses',name:'登録競走馬数',unit:'horses',rival:8500},
 {id:'prize',name:'年間賞金総額',unit:'money',rival:120000},
 {id:'world',name:'世界的評価',unit:'index',rival:75},
 {id:'politics',name:'政治的影響力',unit:'index',rival:88}
]);
export const ACTIONS=Object.freeze([
 {id:'dom-digital',name:'全国販売網を拡大',icon:'🎫',cost:12000,key:'digital',max:3,desc:'オンライン市場を拡大。売上補正＋35%（基準売上に対する加算）。'},
 {id:'dom-venue',name:'提携競馬場の開催枠を拡大',icon:'🏟️',cost:18000,key:'venue',max:3,desc:'連盟全体の開催枠と年間来場者＋22%（基準に対する加算）。'},
 {id:'dom-farm',name:'馬主・生産者を誘致',icon:'🐴',cost:9000,key:'farm',max:3,desc:'登録競走馬＋2,200頭。関連施設の維持費が増加。'},
 {id:'dom-prize',name:'賞金水準を引き上げる',icon:'🏆',cost:0,key:'prize',max:3,desc:'年間賞金＋3億円。四半期ごとに追加賞金7,500万円を負担。'},
 {id:'dom-fans',name:'ファン交流・全国広報',icon:'📣',cost:5000,key:'fans',max:3,desc:'支持率＋4ポイント、来場需要＋4%（基準に対する加算）。'},
 {id:'dom-world',name:'国際シリーズを展開',icon:'🌍',cost:8000,key:'world',max:3,desc:'世界的評価＋10、登録馬＋350頭。'},
 {id:'dom-politics',name:'全国自治体との政策連携',icon:'🏛️',cost:4000,key:'politics',max:3,desc:'政治的影響力＋15。'},
 {id:'dom-maintain',name:'連盟の馬場・施設整備',icon:'🚜',cost:3000,desc:'馬場状態＋32（運営による消耗前）。'},
 {id:'dom-wait',name:'現行体制で運営する',icon:'📅',cost:0,desc:'追加投資せず四半期決算を行う。'},
 {id:'dom-complete',name:'中央競馬を追い抜いたことを宣言',icon:'🏆',cost:0,desc:'全条件達成で第三章クリア。'}
]);
