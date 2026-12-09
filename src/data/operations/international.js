// 金額は万円。架空の国際競走制度・ゲームバランス。
export const LIMIT=12;
export const PRIZES=[{id:'prize-standard',name:'標準賞金',prize:3000,appeal:0},{id:'prize-high',name:'高額賞金',prize:5000,appeal:8},{id:'prize-premium',name:'最高額賞金',prize:8000,appeal:15}];
export const TARGET={trust:85,reputation:65,ready:80,foreign:6,regions:3};
export const ACTIONS=[
{id:'world-sponsor',name:'国際スポンサー契約',icon:'🤝',desc:'契約金6,000万円、開催時広告収入2,000万円。1回限り。'},
{id:'world-talk',name:'国際競走の開催交渉',icon:'🌐',cost:500,trust:6,reputation:12,ready:5,desc:'開催条件や国際ルールを協議する。'},
{id:'world-safety',name:'検疫・受入体制を整備',icon:'🛡️',cost:900,trust:3,reputation:5,ready:35,desc:'海外馬の受入設備と安全体制を整備する。'},
{id:'world-turf',name:'国際仕様の馬場整備',icon:'🚜',cost:700,trust:2,reputation:5,ready:25,condition:18,desc:'馬場状態を18回復し、開催準備を進める。'},
{id:'world-media',name:'海外メディアへ広報',icon:'📣',cost:600,reputation:18,publicity:20,desc:'世界的な注目と集客力を高める。'},
{id:'invite-europe',name:'欧州の競走馬を招待',icon:'🇫🇷',cost:1000,reputation:10,region:'europe',desc:'欧州から2頭の出走を確保。'},
{id:'invite-asia',name:'アジアの競走馬を招待',icon:'🌏',cost:600,reputation:8,region:'asia',desc:'アジアから2頭の出走を確保。'},
{id:'invite-america',name:'米州の競走馬を招待',icon:'🌎',cost:900,reputation:9,region:'america',desc:'米州から2頭の出走を確保。'},
{id:'world-regular',name:'通常開催で資金を確保',icon:'🏇',desc:'1週間使用し、通常開催の収支を得る。馬場状態−4。'},
{id:'world-approval',name:'日本凱旋門賞の開催申請',icon:'📋',desc:'全条件と開催資金を満たすと承認される。'},
{id:'world-race',name:'日本凱旋門賞を開催',icon:'🏆',desc:'国内外の競走馬が集まる初の国際GⅠ。'}];
export const REGIONS={europe:'欧州',asia:'アジア',america:'米州'};
