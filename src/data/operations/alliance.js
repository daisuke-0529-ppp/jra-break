// 架空の地域競馬場。実在の競馬場の経営状況を示すものではない。
export const LIMIT=18;
export const TARGET=Object.freeze({partners:6,streak:2,cash:3000,condition:60});
export const VENUES=Object.freeze([
 {id:'north',region:'北海道',name:'北の大地競馬場',need:'有力馬不足',business:'farm',offer:'生産牧場との交流制度',base:30,cost:900,visitors:5500,revenue:1250,x:264,y:34},
 {id:'tohoku',region:'東北',name:'みちのく競馬場',need:'人材不足',business:'academy',offer:'騎手・スタッフ育成支援',base:35,cost:700,visitors:4200,revenue:1000,x:263,y:102},
 {id:'kanto',region:'関東',name:'東都競馬場',need:'販売力不足',business:'ticket',offer:'共同販売システム導入',base:25,cost:1200,visitors:8500,revenue:1750,x:276,y:170},
 {id:'hokuriku',region:'北陸',name:'雪国競馬場',need:'施設の老朽化',business:'training',offer:'施設更新・研究技術提供',base:25,cost:1100,visitors:3500,revenue:950,x:169,y:110},
 {id:'tokai',region:'東海',name:'中部競馬場',need:'知名度不足',business:'media',offer:'全国配信・共同広報',base:35,cost:650,visitors:6400,revenue:1350,x:192,y:196},
 {id:'kinki',region:'近畿',name:'なにわ競馬場',need:'競走馬の移動負担',business:'transport',offer:'共同輸送ネットワーク',base:30,cost:850,visitors:7200,revenue:1500,x:84,y:150},
 {id:'west',region:'中国・四国',name:'瀬戸内競馬場',need:'赤字経営',business:'ticket',offer:'販売基盤・経営改革支援',base:20,cost:1300,visitors:4500,revenue:1100,x:47,y:221},
 {id:'kyushu',region:'九州',name:'南風競馬場',need:'集客不足',business:'media',offer:'共同マーケティング',base:30,cost:800,visitors:5000,revenue:1200,x:47,y:282}
]);
export const ACTIONS=Object.freeze([
 ...VENUES.flatMap(v=>[
 {id:`alliance-visit-${v.id}`,name:`${v.name}へ訪問`,venue:v.id,type:'visit',cost:150},
 {id:`alliance-offer-${v.id}`,name:`${v.name}へ連携提案`,venue:v.id,type:'offer',cost:v.cost},
 {id:`alliance-premium-${v.id}`,name:`${v.name}へ重点支援提案`,venue:v.id,type:'premium',cost:v.cost+650}]),
 {id:'alliance-maintain',name:'本拠地の馬場整備',type:'maintain',cost:500},
 {id:'alliance-investor',name:'連盟準備への地域出資',type:'investor',cost:0},
 {id:'alliance-wait',name:'通常開催・月次決算',type:'wait',cost:0},
 {id:'alliance-complete',name:'全国競馬連盟を設立',type:'complete',cost:0}
]);
