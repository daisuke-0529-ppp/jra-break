// 架空のゲームバランス。実際の選挙制度・有権者データとは無関係。
export const DAYS=12;
export const initialStats=Object.freeze({funds:100,fame:15,support:12,energy:100});
export const actions=Object.freeze([
 {id:'speech',name:'街頭演説',icon:'📣',cost:8,energy:16,fame:6,support:6,desc:'地道にアピール。'},
 {id:'sns',name:'SNS発信',icon:'📱',cost:2,energy:8,fame:9,support:2,desc:'知名度を伸ばす。'},
 {id:'visit',name:'商店街への挨拶',icon:'🤝',cost:4,energy:10,fame:3,support:4,desc:'少ない資金で活動。'},
 {id:'policy',name:'政策発表',icon:'📋',cost:12,energy:18,fame:3,support:8,desc:'公約は地方創生。'},
 {id:'debate',name:'公開討論会',icon:'🎙️',cost:10,energy:20,fame:5,support:10,minFame:40,desc:'知名度40以上で解放。'},
 {id:'rest',name:'休息',icon:'☕',cost:0,energy:-35,fame:0,support:0,desc:'体力を回復。'}
]);
