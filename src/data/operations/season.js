// 架空の経営モデル。金額単位は万円、来場者数は延べ人数。
export const LIMIT=12;
export const TARGET={months:6,visitors:60000,fame:65,condition:70,trust:75,profitable:4};
export const PLANS=[
 {id:'regular-small',name:'堅実開催',icon:'🏇',days:1,demand:.55,cost:1300,wear:3,fame:4,trust:2,desc:'小規模開催。馬場の消耗を抑える。'},
 {id:'regular-standard',name:'週末開催',icon:'🎪',days:2,demand:.68,cost:2700,wear:6,fame:7,trust:3,desc:'2日間開催。ファンと実績を増やす。'},
 {id:'regular-large',name:'大型開催',icon:'🏟️',days:3,demand:.83,cost:4600,wear:10,fame:10,trust:4,desc:'3日間開催。集客力が高いが馬場が消耗する。'}
];
export const GRADE={id:'graded-race',name:'重賞競走を開催',icon:'🏆',days:2,demand:1.12,cost:4800,wear:8,fame:15,trust:8,desc:'条件を満たして重賞開催を獲得する。'};
export const SUPPORT=[
 {id:'sponsor-local',name:'地元企業とスポンサー契約',icon:'🤝',desc:'契約金500万円、月間広告収入150万円。'},
 {id:'sponsor-national',name:'全国企業とスポンサー契約',icon:'📺',desc:'知名度55・来場4万人で解放。契約金900万円、月間広告収入400万円に切替。'},
 {id:'upkeep',name:'馬場・施設の重点整備',icon:'🚜',desc:'500万円で馬場状態+15。月1回。'},
 {id:'advertise',name:'広告キャンペーン',icon:'📣',desc:'400万円で知名度+3、次回集客を強化。月1回。'},
 {id:'grade-approval',name:'重賞開催を申請',icon:'📋',desc:'全条件を満たせば承認。'}
];
export const SEASON_ACTIONS=[...PLANS,...SUPPORT,GRADE];
