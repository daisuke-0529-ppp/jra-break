// 架空のゲーム内数値。実際の競馬施行・契約・資金制度とは無関係。
export const WEEKS=10, START_CASH=15000, TRUST_TARGET=65, READY_TARGET=80; // 万円
export const NEGOTIATION=[
 {id:'visit-jra',name:'JRA本部へ挨拶',icon:'🤝',cost:500,trust:15,ready:0,desc:'まずは関係を築く。'},
 {id:'demo-track',name:'馬場の視察に招待',icon:'🏇',cost:900,trust:12,ready:15,desc:'建設した馬場の品質をアピール。'},
 {id:'safety',name:'安全・運営体制の整備',icon:'🛡️',cost:1600,trust:5,ready:25,desc:'スタッフ研修と安全確認。'},
 {id:'proposal',name:'開催計画を提案',icon:'📋',cost:700,trust:10,ready:15,desc:'開催条件と役割分担を協議。'},
 {id:'promote',name:'地元ファンへ告知',icon:'📣',cost:800,trust:3,ready:5,desc:'初開催の集客力を高める。'}
];
export const EVENTS=[
 {id:'compact',name:'堅実な初開催',icon:'🏇',cost:1800,demand:0.48,desc:'小規模な広報。支出を抑える。'},
 {id:'festival',name:'開業記念フェス',icon:'🎉',cost:3000,demand:0.85,desc:'イベントと広報で集客を強化。'},
 {id:'premium',name:'大規模開業イベント',icon:'🏟️',cost:4800,demand:1.15,desc:'大型スタンドの強みを生かす。'}
];
