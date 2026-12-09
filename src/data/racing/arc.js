// 架空の凱旋門賞。金額は万円、時間はゲーム内の秒。実際の競走制度ではない。
export const LIMIT=8;
export const ENTRY_COST=1500;
export const WIN_PRIZE=12000;
export const ACTIONS=[
 {id:'arc-sponsor',name:'海外遠征スポンサー契約',icon:'🤝',cost:0,fatigue:0,adapt:0,desc:'支援金5,000万円。1回限り。'},
 {id:'arc-travel',name:'フランスへ輸送',icon:'✈️',cost:1000,fatigue:20,adapt:10,desc:'現地入り。輸送で疲労が増える。'},
 {id:'arc-acclimate',name:'現地の馬場で軽めの調教',icon:'🌿',cost:300,fatigue:8,adapt:25,desc:'現地適応 +25・疲労 +8'},
 {id:'arc-course',name:'コースの下見・併せ馬',icon:'🏇',cost:450,fatigue:12,adapt:35,desc:'現地適応 +35・疲労 +12'},
 {id:'arc-rest',name:'現地の厩舎で休養',icon:'💤',cost:0,fatigue:-35,adapt:5,desc:'疲労 −35・現地適応 +5'},
 {id:'arc-review',name:'研究チームと作戦会議',icon:'📋',cost:200,fatigue:-5,adapt:15,desc:'現地適応 +15・疲労 −5'},
 {id:'arc-regular',name:'日本の競馬場で通常開催',icon:'🎫',cost:1300,fatigue:0,adapt:0,desc:'国内開催の収益で遠征資金を確保。'}
];
export const JOCKEYS=[
 {id:'local',name:'欧州の名手',cost:900,desc:'現地コースに精通。重馬場と終盤の判断に強い。',boost:[2,3,4,4]},
 {id:'stamina',name:'長距離の職人',cost:500,desc:'ペース配分が得意。中盤の消耗を抑える。',boost:[0,4,4,1]},
 {id:'partner',name:'日本の主戦騎手',cost:300,desc:'馬との呼吸が合う。スタートと折り合いに強い。',boost:[3,2,1,2]}
];
export const TACTICS=[
 {id:'front',name:'逃げ・先行',desc:'序盤から前へ。スタミナが低いと最後に失速。'},
 {id:'mid',name:'好位差し',desc:'中団で脚を温存し、直線で加速する。安定型。'},
 {id:'late',name:'追い込み',desc:'後方待機から最後の直線で一気に勝負。スピードと精神力が重要。'}
];
export const RIVALS=[
 {name:'ロワイヤルエトワール',region:'フランス',color:'#be923a',splits:[37.1,38.0,38.6,35.6]},
 {name:'ハイランドキング',region:'英国',color:'#8b68a9',splits:[36.7,38.1,39.1,36.0]},
 {name:'ベルモントシャドウ',region:'アイルランド',color:'#b04c64',splits:[38.0,38.7,38.2,35.4]},
 {name:'アルペングランツ',region:'ドイツ',color:'#5378a9',splits:[37.9,38.5,38.7,36.3]},
 {name:'ルミエールノワール',region:'フランス',color:'#465561',splits:[37.2,38.5,39.5,36.4]},
 {name:'オーシャンパール',region:'日本',color:'#cd8347',splits:[37.7,39.1,39.2,36.2]},
 {name:'ミストバレー',region:'英国',color:'#60968d',splits:[38.1,39.2,39.0,36.1]},
 {name:'アストラルロード',region:'アイルランド',color:'#927455',splits:[37.4,39.0,39.8,36.6]}
];
