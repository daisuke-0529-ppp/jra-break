// すべて架空の馬・血統・能力。金額は万円。
export const LIMIT=30;
export const TARGET={speed:80,stamina:85,power:80,spirit:70,soft:75,research:60};
export const LABELS={speed:'スピード',stamina:'スタミナ',power:'パワー',spirit:'精神力',soft:'重馬場適性',research:'科学研究'};
export const HORSES=[
 {id:'speed',name:'リベンジスター',coat:'鹿毛',color:'#a76a3d',sire:'架空血統・スプリント系',desc:'スピードが高い。長距離と重馬場の強化が鍵。',stats:{speed:67,stamina:48,power:52,spirit:55,soft:40}},
 {id:'stamina',name:'ロングドリーム',coat:'栗毛',color:'#c67b43',sire:'架空血統・長距離系',desc:'スタミナが高い。スピードを補いたい。',stats:{speed:51,stamina:70,power:52,spirit:54,soft:50}},
 {id:'power',name:'ターフブレイカー',coat:'黒鹿毛',color:'#514034',sire:'架空血統・欧州パワー系',desc:'パワーと重馬場適性が高い。スピード強化が鍵。',stats:{speed:51,stamina:55,power:68,spirit:51,soft:65}}
];
export const ACTIONS=[
 {id:'train-speed',name:'坂路スピード調教',icon:'⚡',cost:150,fatigue:18,gain:{speed:12,power:3},desc:'スピード +12・パワー +3'},
 {id:'train-endurance',name:'長距離調教',icon:'🏇',cost:150,fatigue:18,gain:{stamina:12,spirit:3},desc:'スタミナ +12・精神力 +3'},
 {id:'train-power',name:'坂路パワー調教',icon:'⛰️',cost:180,fatigue:18,gain:{power:12,stamina:3},desc:'パワー +12・スタミナ +3'},
 {id:'train-soft',name:'欧州馬場で調教',icon:'🌧️',cost:180,fatigue:16,gain:{soft:12,power:4},desc:'重馬場適性 +12・パワー +4'},
 {id:'train-mind',name:'ゲート・輸送慣れ',icon:'🚛',cost:100,fatigue:10,gain:{spirit:12},desc:'精神力 +12'},
 {id:'train-research',name:'運動科学・馬場研究',icon:'🔬',cost:400,fatigue:-8,gain:{research:20},desc:'科学研究 +20。大型育成施設なら +25'},
 {id:'train-rest',name:'放牧・休養',icon:'🌿',cost:0,fatigue:-40,gain:{},desc:'疲労 −40。無理をさせず回復する。'},
 {id:'train-sponsor',name:'育成スポンサー契約',icon:'🤝',cost:0,fatigue:-8,gain:{},desc:'育成支援金4,000万円を獲得。1回限り。'},
 {id:'train-regular',name:'通常競馬を開催',icon:'🎫',cost:1300,fatigue:-8,gain:{},desc:'競馬場の経営を続けて育成資金を確保。'},
 {id:'train-trial',name:'国内2400m選考レース',icon:'🏆',cost:300,fatigue:15,gain:{},desc:'能力・疲労に基づく6頭立ての実戦。勝てば出走資格の一つを獲得。'},
 {id:'train-qualify',name:'凱旋門賞への出走を決定',icon:'🇫🇷',cost:0,fatigue:0,gain:{},desc:'すべての能力基準と国内選考レース勝利を達成。'}
];
