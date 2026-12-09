// すべて架空のゲーム内モデル。実際の自治体予算・議会制度とは異なる。
export const PROJECT_NAME='日本競馬世界制覇プロジェクト';
export const GOALS=Object.freeze({signatures:100000,research:100,support:51});
export const WEEKS=12;
export const ACTIONS=Object.freeze([
 {id:'fans',name:'競馬ファン説明会',icon:'🏇',cost:200,signatures:22000,research:0,support:3,desc:'計画の趣旨を伝え、署名を集める。'},
 {id:'online',name:'オンライン署名活動',icon:'📱',cost:100,signatures:16000,research:0,support:1,desc:'全国の競馬ファンに計画を知ってもらう。'},
 {id:'study',name:'経済効果の調査',icon:'📊',cost:500,signatures:0,research:35,support:3,desc:'観光・雇用の試算を進める。'},
 {id:'town',name:'地域住民との対話',icon:'🤝',cost:200,signatures:6000,research:10,support:8,desc:'住民の疑問や懸念を聞き、計画を改善する。'},
 {id:'report',name:'調査報告書の公表',icon:'📋',cost:300,signatures:12000,research:15,support:10,minResearch:50,desc:'調査結果を公開し、議会の理解を得る。'},
 {id:'review',name:'計画の再検討',icon:'📝',cost:0,signatures:0,research:5,support:1,desc:'予算を消費せず計画を整理する。'}
]);
