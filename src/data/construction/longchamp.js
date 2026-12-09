// ゲーム内の架空の予算・品質・工期。実際の設計仕様や制度ではない。
export const BUDGET=650, MONTHS=24, QUALITY=80;
export const STAGES=[
 {name:'県議会の建設予算',options:[{id:'fund',name:'建設予算を確保',cost:0,time:1,q:0,icon:'🏛️',desc:'650億円の建設予算枠を確定する。'}]},
 {name:'建設用地の確保',options:[{id:'hill',name:'丘陵地',cost:65,time:1,q:15,icon:'⛰️',desc:'起伏を生かせる。造成費115億円。'},{id:'plain',name:'郊外の平地',cost:100,time:1,q:8,icon:'🌾',desc:'造成しやすい。造成費75億円。'},{id:'urban',name:'市街地近郊',cost:150,time:1,q:5,icon:'🏙️',desc:'アクセスに優れる。造成費95億円。'}]},
 {name:'フランス現地調査',options:[{id:'survey',name:'ロンシャンを視察',cost:12,time:1,q:10,icon:'✈️',desc:'コースの起伏・芝・管理技術を研究する。'}]},
 {name:'芝・土壌の研究',options:[{id:'turf',name:'国内試験栽培',cost:25,time:1,q:12,icon:'🌱',desc:'国内で育てた芝を検証する。'},{id:'turf-pro',name:'高精度の芝・土壌研究',cost:45,time:2,q:23,icon:'🔬',desc:'検疫・品種選定を含む架空の研究計画。'}]},
 {name:'排水設備の研究',options:[{id:'drain',name:'標準排水設計',cost:35,time:1,q:10,icon:'💧',desc:'基本的な排水性能を確保。'},{id:'drain-pro',name:'高性能排水設計',cost:55,time:2,q:19,icon:'💧',desc:'降雨への対応力を強化。'}]},
 {name:'コース設計',options:[{id:'design',name:'起伏のある芝2400mコースを設計',cost:15,time:1,q:15,icon:'📐',desc:'ロンシャンを参考にした架空のコース。'}]},
 {name:'土地の造成',options:[{id:'earth',name:'造成工事',cost:75,time:3,q:0,icon:'🚜',desc:'選んだ用地に合わせて整地する。'}]},
 {name:'競馬コース建設',options:[{id:'track',name:'芝コースを建設',cost:100,time:3,q:15,icon:'🏇',desc:'コース・排水設備・芝を施工する。'}]},
 {name:'観客スタンド建設',options:[{id:'stand',name:'標準スタンド',cost:105,time:2,q:0,icon:'🏟️',desc:'収容人数2万人。'},{id:'stand-pro',name:'大型スタンド',cost:140,time:3,q:0,icon:'🏟️',desc:'収容人数4万人。将来の集客に向けた投資。'}]},
 {name:'競走馬育成施設',options:[{id:'stable',name:'標準育成施設',cost:65,time:2,q:5,icon:'🐴',desc:'育成枠100頭。'},{id:'stable-pro',name:'研究併設の育成施設',cost:85,time:3,q:10,icon:'🐴',desc:'育成枠200頭。研究設備を併設。'}]},
 {name:'完成検査・施行手続き',options:[{id:'tune',name:'追加の馬場改良',cost:25,time:1,q:10,icon:'🛠️',desc:'品質を上げる。1回のみ。'},{id:'inspect',name:'完成検査・施行手続き',cost:8,time:1,q:0,icon:'📋',desc:'品質80以上で合格。架空の手続き。'}]},
 {name:'独自競馬組織の設立',options:[{id:'launch',name:'競馬場を開業・組織を設立',cost:5,time:1,q:0,icon:'🎉',desc:'第一章をクリアする。'}]}
];
export const BUILD_ACTIONS=STAGES.flatMap(s=>s.options);
