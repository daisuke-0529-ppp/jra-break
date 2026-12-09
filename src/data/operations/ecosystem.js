export const LIMIT=18;
// Money in 万円; all values are fictional, including digital ticket distribution.
export const BUSINESSES=Object.freeze([
 {id:'farm',name:'生産牧場',icon:'🐴',cost:2200,upgrade:1800,income:950,expense:450,desc:'競走馬の供給を自前で支える。'},
 {id:'academy',name:'騎手養成所',icon:'🏇',cost:1800,upgrade:1500,income:700,expense:300,desc:'騎手・厩務員を育て、人材不足を解消。'},
 {id:'training',name:'調教・研究施設',icon:'🔬',cost:2600,upgrade:2100,income:1200,expense:550,desc:'科学的な育成・調教サービスを提供。'},
 {id:'transport',name:'競走馬輸送事業',icon:'🚛',cost:2000,upgrade:1600,income:900,expense:400,desc:'馬の輸送ネットワークを構築。'},
 {id:'ticket',name:'独自販売システム',icon:'🎫',cost:3000,upgrade:2400,income:1500,expense:600,desc:'架空の競馬販売基盤を整備する。'},
 {id:'media',name:'競馬メディア',icon:'📺',cost:1700,upgrade:1400,income:1000,expense:350,desc:'映像・情報配信と広告事業を運営。'}
]);
export const LINKS=Object.freeze([
 {a:'farm',b:'training',name:'生産・育成一貫体制',bonus:450},
 {a:'academy',b:'training',name:'人材・科学研究連携',bonus:300},
 {a:'farm',b:'transport',name:'馬の物流効率化',bonus:350},
 {a:'ticket',b:'media',name:'販売・配信の連携',bonus:650},
 {a:'transport',b:'ticket',name:'全国開催の基盤',bonus:300}
]);
export const TARGET=Object.freeze({businesses:6,links:5,streak:2,cash:3000});
export const ACTIONS=Object.freeze([
 ...BUSINESSES.flatMap(b=>[
 {id:`eco-build-${b.id}`,business:b.id,type:'build',name:`${b.name}を設立`,cost:b.cost},
 {id:`eco-buy-${b.id}`,business:b.id,type:'buy',name:`${b.name}の事業を買収`,cost:b.cost+b.upgrade+300},
 {id:`eco-upgrade-${b.id}`,business:b.id,type:'upgrade',name:`${b.name}を拡張`,cost:b.upgrade}]),
 {id:'eco-investor',name:'地域企業から出資を募る',cost:0,type:'investor'},
 {id:'eco-maintain',name:'競馬場を重点整備',cost:500,type:'maintain'},
 {id:'eco-wait',name:'グループ経営を継続',cost:0,type:'wait'},
 {id:'eco-complete',name:'競馬経済圏の成立を宣言',cost:0,type:'complete'}
]);
