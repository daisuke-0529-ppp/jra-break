// 最終章の架空の制度と物語。金額の単位は万円（通知書は円）。
export const LIMIT=16;
export const PRINCIPAL=3280000;
export const YEARS=25;
export const INTEREST_RATE=1; // 年1%単利。実際の金融商品ではない。
export const INTEREST=PRINCIPAL*YEARS*INTEREST_RATE/100;
export const PAYOUT=PRINCIPAL+INTEREST;
export const TARGET={support:75,politics:85,draft:100,audit:100,reserve:1000,cash:1000};
export const ACTIONS=Object.freeze([
 {id:'final-forum',name:'全国ファン公聴会',icon:'📣',cost:100,support:15,desc:'支持＋15。還元制度の説明と意見募集。'},
 {id:'final-draft',name:'競馬制度改革案の策定',icon:'📋',cost:150,draft:50,desc:'制度案＋50。独立・還元の仕組みを整える。'},
 {id:'final-talk',name:'国政・自治体との協議',icon:'🏛️',cost:150,politics:20,desc:'政策連携＋20。架空の改革案を協議する。'},
 {id:'final-audit',name:'独立監査・公平性の検証',icon:'🔍',cost:100,audit:50,desc:'監査＋50。透明性と経営の継続性を確認。'},
 {id:'final-reserve',name:'連盟利益から還元原資を確保',icon:'💴',cost:500,reserve:500,desc:'運営資金から500万円を専用基金へ振替。'},
 {id:'final-close',name:'通常運営・決算',icon:'📊',cost:0,desc:'前期の黒字実績を基に運営資金を確保。'},
 {id:'final-enact',name:'競馬制度改革を成立させる',icon:'🏆',cost:0,desc:'全条件を達成して架空の改革と満期精算を実施。'}
]);
export const ENDING=Object.freeze([
 {id:'receipt',speaker:'',title:'満期払戻通知書',text:'25年の歳月を経て、ついに預金（という名の馬券損失）の回収が完了した。'},
 {id:'secretary',speaker:'秘書',title:'長い戦いの終わり',text:'知事、本当にお疲れさまでした。\nこれからはどうされるのですか？'},
 {id:'arima',speaker:'主人公',title:'そして週末へ',text:'そうやな……。\n今週の有馬記念でも予想するか。'},
 {id:'loss',speaker:'',title:'数日後。',text:'有馬記念　馬券購入結果\n購入金額 4,100,000円\n払戻金額 0円'},
 {id:'sequel',speaker:'主人公',title:'許すまじ、JRA。',text:'打倒JRA 2\nCOMING SOON...'},
 {id:'credits',speaker:'',title:'THE END',text:'一人の競馬民による、壮大な取り立ての物語。\n最後まで遊んでくれてありがとう！'}
]);
