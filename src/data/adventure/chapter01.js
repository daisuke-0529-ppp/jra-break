import {prologue} from '../scenarios/prologue.js?v=0.0.35';
// 文章と分岐を独立したデータにする。{{...}} はゲーム内設定の差し込み。
const d=(mission,location,art,lines,next,extra={})=>({mission,location,art,lines,next,...extra});
const hero=(text)=>['主人公',text]; const sec=text=>['秘書',text]; const chair=text=>['轟理事長',text]; const narr=text=>['ナレーション',text]; const staff=text=>['スタッフ',text]; const aide=text=>['JRA幹部',text];
export const titles=['俺の金を返せ','JRAに損させろ','権力を持て','競馬ファンを味方にしろ','日本にロンシャンを作れ','JRAに媚を売れ','重賞を勝ち取れ','GⅠを新設せよ','最強の馬を育てろ','日本競馬の悲願を達成せよ','中央からの圧力に耐えろ','競馬経済圏を作れ','地方競馬を味方につけろ','競馬民に金を返せ','中央競馬を追い抜け','JRA信用金庫、満期を迎える'];
const originalPrologue=prologue.scenes.map(({speaker,text})=>[speaker||'ナレーション',text]);
export const scenes={
 // 旧版の独白を改行も含めそのまま使用。場面IDはセーブ互換のため維持する。
 'p-loss':d(0,'ある週末・競馬場','loss',originalPrologue.slice(0,3),'p-ledger',{lineVisuals:prologue.scenes.slice(0,3)}),
 'p-ledger':d(0,'競馬場・帰り道','loss',originalPrologue.slice(3,6),'p-vow',{type:'ledger',lineVisuals:prologue.scenes.slice(3,6)}),
 'p-vow':d(0,'逆襲の始まり','hero',originalPrologue.slice(6,9),'m1-plan',{lineVisuals:prologue.scenes.slice(6,9)}),
 'm1-plan':d(1,'翌週・競馬場','hero',[hero('まずは小さな抵抗からや。')],'m1-mini'),
 'm1-mini':d(1,'競馬場・ミニゲーム','loss',[],'m1-result',{type:'mini'}),
 'm1-result':d(1,'その日の夕方','loss',[hero('……たったこれだけ！？'),hero('328万円取り返すまで、何年かかんねん！！'),narr('巨大組織の経営には何の変化もなかった。相手は主人公の存在すら知らない。')],'m1-idea',{type:'mini-report'}),
 'm1-idea':d(1,'帰り道・駅前','election',[['街頭演説の候補者','私が知事になれば、この県を変えます！'],hero('知事……？'),hero('そうか！！ 俺が権力者になったらええんや！！')],'m2-pref',{headline:'MISSION 01 CLEAR',effect:'victory'}),
 'm2-pref':d(2,'選挙事務所','election',[narr('無謀な計画を本気にした主人公。立候補する都道府県を選ぶ。')],'m2-rival',{type:'prefecture'}),
 'm2-rival':d(2,'{{prefecture}}・選挙戦','election',[staff('対立候補は資金も知名度も圧倒的です。競馬関連業界の有力者からも支援を受けています。'),hero('ここでも競馬マネーかい！ どこまで俺の邪魔すんねん！'),staff('資金力の勝負では厳しいです。明日の公開討論会で、あなたの言葉を届けましょう。')],'m2-debate',{effect:'news',headline:'選挙戦　資金力で劣勢'}),
 'm2-debate':d(2,'公開討論会・生中継','election',[['対立候補','あなたには組織も実績もない。県民はどうしてあなたを選ぶべきなのですか？'],narr('会場が静まり返った。どう答える？')],null,{type:'choice',key:'debate',options:[{id:'jobs',label:'地元の雇用と観光を守る、と訴える',next:'m2-jobs'},{id:'fans',label:'競馬ファンの熱を地域の力に変える、と訴える',next:'m2-fans'},{id:'honest',label:'既存の権力に遠慮せず、住民の声を聞く、と訴える',next:'m2-honest'}]}),
 'm2-jobs':d(2,'公開討論会・翌朝','election',[staff('地元商店から応援の電話です！ 雇用を重視する姿勢が評価されました。'),hero('よし。金をかけるより、人に会いにいくぞ。')],'m2-count'),
 'm2-fans':d(2,'公開討論会・翌朝','election',[staff('競馬ファンのボランティアが集まっています。ただ、競馬に興味のない住民への説明も必要です。'),hero('せやな。地元の雇用にもつながることを、ちゃんと伝えよか。')],'m2-count'),
 'm2-honest':d(2,'公開討論会・翌朝','election',[staff('無党派層から共感の声が届いています！ 具体的な政策も説明していきましょう。'),hero('よし。俺らの言葉で勝負や。')],'m2-count'),
 'm2-count':d(2,'投票日・開票速報','election',[narr('地域を回り、住民の声を聞く日々が続いた。そして開票日。'),staff('当選確実です！！'),hero('よっしゃあああ！！ 待っとけよ、JRA！！')],'m2-jra',{type:'election-report',effect:'victory',headline:'当選確実！'}),
 'm2-jra':d(2,'同日・JRA本部','chairman',[aide('理事長、業界関係者が支援していた候補が落選しました。'),chair('地方の知事が一人変わっただけだ。放っておけ。')],'m3-office',{effect:'rival',headline:'MISSION 02 CLEAR'}),
 'm3-office':d(3,'{{prefecture}}・知事室','secretary',[sec('知事、ご就任おめでとうございます。まずは何をされますか？'),hero('競馬場作るで。'),sec('なぜ競馬場なんですか？ 県民の税金を使う以上、納得できる理由が必要です。'),hero('JRAに金返してもらうためや。'),sec('議会で絶対に言わないでください。')],'m3-arc'),
 'm3-arc':d(3,'ある夜・凱旋門賞の中継','arc',[narr('日本馬がまた敗れた。テレビの前で主人公が立ち上がる。'),hero('毎年フランスまで行って負けて帰ってくる……。'),hero('だったら日本にフランスと同じ競馬場を作ったらええやん！！'),sec('……それなら、世界制覇と地方創生を両立できるかもしれません。')],'m3-news',{headline:'日本競馬世界制覇プロジェクト',effect:'news'}),
 'm3-news':d(3,'計画発表の翌日','emergency',[sec('知事！！ 大変です！！'),sec('競馬場構想に批判的な報道が相次いでいます。賛成していた県議も態度を変え始めました。'),hero('なんでや！？ まだ競馬場すら作ってへんぞ！'),sec('批判を広める業界団体は、中央側の幹部と関係が深いようです。')],'m3-jra',{headline:'緊急速報　建設構想に反発',effect:'alert'}),
 'm3-jra':d(3,'その頃・JRA本部','chairman',[aide('世界制覇を掲げる地方知事の構想が話題になっています。'),chair('無謀な計画だ。業界の秩序を乱す前に、現実を教えてやれ。')],'m3-choice',{effect:'rival'}),
 'm3-choice':d(3,'緊急対策会議','hero',[hero('おのれ、JRA……。でも偉い人同士で言い争うだけじゃあかん。'),sec('ファンと地域住民に、私たちから直接説明しましょう。何を一番に伝えますか？')],null,{type:'choice',key:'appeal',options:[{id:'dream',label:'日本馬で世界を勝ちたいという夢',next:'m3-dream'},{id:'local',label:'地元の雇用と地域経済を守る構想',next:'m3-local'}]}),
 'm3-dream':d(3,'競馬ファンとの交流会','arc',[hero('日本馬が世界を制するところを、みんなで見たいんや！'),narr('全国の競馬ファンから賛同が集まる。地元企業も大会の将来性に注目し始めた。')],'m3-approved'),
 'm3-local':d(3,'地元企業との説明会','construction',[hero('競馬場だけやない。観光、雇用、研究。地元全体で世界に挑戦するんや。'),narr('地元企業が支援を表明。競馬ファンも地域と共に歩む構想を支持した。')],'m3-approved'),
 'm3-approved':d(3,'県議会・採決後','secretary',[sec('知事！ 建設構想が承認されました！ 全国の競馬ファンからも応援が届いています！'),hero('俺だけやなかったんやな。JRAに言いたいことがある人間は。')],'m4-visit',{headline:'MISSION 03 CLEAR',effect:'victory'}),
 'm4-visit':d(4,'フランス・競馬場視察','arc',[narr('コースの高低差、芝、土壌、排水、調整環境。現地で研究を重ねた。'),sec('日本でこの環境を再現するには、地形も施設も慎重に選ぶ必要があります。'),hero('せっかくや。俺らの競馬場、名前から決めたろ！')],'m4-design'),
 'm4-design':d(4,'競馬場設計会議','construction',[sec('立地と施設の方針を決めましょう。選んだ方針は今後の物語にも引き継がれます。')],'m4-contract',{type:'design'}),
 'm4-contract':d(4,'{{prefecture}}・建設準備室','secretary',[sec('大手建設会社との交渉がまとまりました。明日、正式契約です。'),hero('よっしゃ！ {{trackName}}、いよいよ作るで！')],'m4-emergency'),
 'm4-emergency':d(4,'翌朝・契約締結直前','emergency',[sec('知事！！ 大変です！！'),hero('お前がそれ言うとき、ほんまにろくなことないな。'),sec('建設会社が契約を辞退しました！ 中央競馬関連の大型工事を受注したそうです。他の大手も同じ状況です。'),hero('はぁ！？ 昨日までやる言うてたやないか！！')],'m4-board',{headline:'緊急事態　建設契約が白紙に',effect:'alert'}),
 'm4-board':d(4,'JRA本部・理事長室','chairman',[aide('例の競馬場、建設会社が決まらないようです。'),chair('地方の知事に、我々と同じ規模の競馬場など作れるものか。'),chair('そのうち諦めるだろう。')],'m4-idea',{effect:'rival'}),
 'm4-idea':d(4,'知事室','hero',[hero('おのれ、JRA！！ 許すまじ！！'),hero('……待てよ。地元に建設会社も造園屋もあるやないか。'),sec('大学の農業研究機関にも協力を頼めますね。'),hero('大手一社に頼る必要なんてないんや！')],'m4-coop',{effect:'rage',headline:'逆転の発想'}),
 'm4-coop':d(4,'地元企業・合同会議','construction',[['地元建設会社の社長','うちだけでは無理ですが、仲間を集めればできます！'],sec('共同事業体がまとまりました。雇用も当初計画より地域に残せます。'),hero('頼むで、みんな！ 中央にできて俺らにできんことはない！')],'m4-build'),
 'm4-build':d(4,'着工から数年後','construction',[narr('地元企業が協力し、コース造成、芝の研究、スタンドの建設が進んだ。'),narr('{{siteLabel}}。{{scaleLabel}}。選んだ方針を形にした。')],'m4-stadium',{type:'construction-report',headline:'工事完了へ',effect:'time'}),
 'm4-stadium':d(4,'{{trackName}}・完成の日','stadium',[sec('知事……ついに完成しましたね。'),hero('これ全部、俺らの競馬場なんか。'),narr('広大な芝コース。完成した観客スタンド。地元の人々の歓声。'),hero('……ほんまに作ってもうたな。')],'m4-jra',{headline:'{{trackName}} 完成！',effect:'victory'}),
 'm4-jra':d(4,'JRA本部・理事長室','chairman',[aide('例の知事が、本当に競馬場を完成させました。'),chair('競馬場を作っただけで競馬ができると思っているのか？'),chair('すぐに我々に頭を下げに来るさ。')],'chapter-end',{effect:'rival'}),
 'chapter-end':d(4,'第一章 完結','stadium',[hero('競馬場はできた。次は、ここで本物の競馬をやるで！'),narr('しかし、馬も騎手も、開催のノウハウも足りない。主人公は最も嫌いな相手に頭を下げることになる。')],null,{type:'end',headline:'CHAPTER 01 CLEAR',effect:'victory'})
};
export const art={hero:'主人公の決意',secretary:'知事の秘書',chairman:'架空のJRA理事長・轟',loss:'競馬場で馬券を外した主人公',election:'街頭演説の主人公',emergency:'電話で緊急報告する秘書',arc:'フランスの競馬場',construction:'建設現場と地元の仲間',stadium:'完成した欧州風の競馬場'};
