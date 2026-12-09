import {ACTIONS as FINAL_ACTIONS} from '../data/operations/finale.js?v=0.0.31';
import {ACTIONS as DOM_ACTIONS} from '../data/operations/dominance.js?v=0.0.31';
import {ACTIONS as RETURN_ACTIONS} from '../data/operations/returns.js?v=0.0.31';
import {ACTIONS as ALLIANCE_ACTIONS,VENUES as ALLIANCE_VENUES} from '../data/operations/alliance.js?v=0.0.31';
import {ACTIONS as ECO_ACTIONS,BUSINESSES as ECO_BUSINESSES} from '../data/operations/ecosystem.js?v=0.0.31';
import {ACTIONS as CRISIS_ACTIONS} from '../data/operations/crisis.js?v=0.0.31';
import {ACTIONS as ARC_ACTIONS} from '../data/racing/arc.js?v=0.0.31';
import {ACTIONS as TRAIN_ACTIONS} from '../data/training/horse.js?v=0.0.31';
import {ACTIONS as WORLD_ACTIONS} from '../data/operations/international.js?v=0.0.31';
import {SEASON_ACTIONS} from '../data/operations/season.js?v=0.0.31';
import {NEGOTIATION,EVENTS} from '../data/operations/invitation.js?v=0.0.31';
import {BUILD_ACTIONS} from '../data/construction/longchamp.js?v=0.0.31';
import {actions} from '../data/elections/governor.js?v=0.0.31';
import {ACTIONS} from '../data/projects/world-racing.js?v=0.0.31';
import {chapterContents} from './chapters.js?v=0.0.31';
const person=(x,y,color='#2864a4',s=1,pose='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="${pose}"><path d="M-15 48V28Q-15 12 0 12Q15 12 15 28V48Z" fill="${color}" stroke="#263b50" stroke-width="2"/><circle cy="1" r="13" fill="#ffd3a3" stroke="#263b50" stroke-width="2"/><path d="M-13 0Q-17 -17 1 -15Q14 -15 14 0L6 -6L-7 -4Z" fill="#293746"/><circle cx="-4" cy="2" r="1.2"/><circle cx="4" cy="2" r="1.2"/><path d="M-3 8Q0 10 3 8" fill="none" stroke="#a14d39" stroke-width="1.5"/></g></g>`;
const crowd=(y=135)=>[22,61,103,220,260,298].map((x,i)=>person(x,y+(i%2)*7,['#e7a34e','#7e9dbe','#a993c8'][i%3],.82,'fx-bob')).join('');
const desk='<rect x="42" y="113" width="236" height="17" rx="4" fill="#be8a55" stroke="#805631" stroke-width="2"/><path d="M54 130V167M266 130V167" stroke="#805631" stroke-width="8"/>';
const paper=(x,y)=>`<g transform="translate(${x} ${y})"><rect width="46" height="55" rx="3" fill="#fff" stroke="#8da4bc" stroke-width="2"/><path d="M8 13H38M8 22H35M8 31H38M8 40H30" stroke="#8196ad" stroke-width="3"/></g>`;
const chart='<g class="fx-rise"><rect x="176" y="50" width="108" height="66" rx="4" fill="#fff" stroke="#6f91b4" stroke-width="2"/><path d="M190 100V63M190 100H270" stroke="#93a7ba" stroke-width="2"/><path d="M202 97V87M222 97V77M242 97V64M262 97V57" stroke="#2b8a66" stroke-width="9"/></g>';
const phone='<g class="fx-bob"><rect x="128" y="30" width="66" height="119" rx="9" fill="#293a52"/><rect x="134" y="40" width="54" height="91" rx="3" fill="#fff"/><path d="M142 54H180M142 65H173M142 76H181" stroke="#82a6cf" stroke-width="4"/><rect x="143" y="94" width="36" height="22" rx="5" fill="#2467b5"/><path d="M152 105L159 111L170 99" fill="none" stroke="white" stroke-width="3"/></g><g class="fx-rise" fill="#e16a36"><path d="M92 76q-12 -12 -22 0q-10 13 22 31q32 -18 22 -31q-10 -12 -22 0"/><circle cx="227" cy="47" r="19" fill="#f4ba4a"/><path d="M220 47l5 5 10 -12" fill="none" stroke="white" stroke-width="4"/></g>';
const car='<g><rect x="66" y="91" width="191" height="49" rx="8" fill="#fff" stroke="#24435e" stroke-width="2.5"/><path d="M203 92L229 67H249L266 98V124H203Z" fill="#e9f5ff" stroke="#24435e" stroke-width="2.5"/><path d="M230 74H245L256 94H215Z" fill="#8bb9dd"/><rect x="78" y="100" width="112" height="25" rx="2" fill="#2467b5"/><text x="134" y="118" fill="white" font-size="15" text-anchor="middle" font-weight="bold">地方創生</text><circle cx="105" cy="139" r="13" fill="#263b50"/><circle cx="236" cy="139" r="13" fill="#263b50"/><circle cx="105" cy="139" r="5" fill="#bbc9d4"/><circle cx="236" cy="139" r="5" fill="#bbc9d4"/></g>';
const podium='<rect x="128" y="86" width="64" height="63" rx="3" fill="#2467b5" stroke="#263b50" stroke-width="2"/><rect x="119" y="81" width="82" height="11" rx="3" fill="#174778"/>';
const mic='<path d="M175 63L188 55" stroke="#263b50" stroke-width="4" stroke-linecap="round"/><circle cx="190" cy="54" r="5" fill="#263b50"/><g class="fx-pulse" fill="none" stroke="#e26a32" stroke-width="3" stroke-linecap="round"><path d="M205 47l12 -7M208 57h14M204 67l12 7"/></g>';
const visuals={
 speech:()=>`<path d="M0 93H320V180H0Z" fill="#d2dce3"/><rect x="18" y="23" width="54" height="65" fill="#e3b78f"/><rect x="252" y="13" width="52" height="77" fill="#b7cadb"/>${person(142,38,'#2467b5',1,'fx-bob')}${mic}${car}${crowd(138)}`,
 sns:()=>`${person(64,90,'#2467b5',1.2,'fx-bob')}${phone}`,
 visit:()=>`<rect x="22" y="26" width="276" height="106" rx="3" fill="#f5dfb7"/><path d="M22 26H298L287 55H33Z" fill="#e78a55"/><path d="M51 26L47 55M101 26L99 55M151 26V55M201 26L203 55M251 26L255 55" stroke="#fff3dc" stroke-width="16"/><rect x="50" y="72" width="68" height="58" fill="#a7d2e3"/>${person(133,88,'#2467b5',1,'fx-bob')}${person(197,88,'#b9784b',1)}<path class="fx-pulse" d="M148 113L165 119L182 113" fill="none" stroke="#f4b983" stroke-width="10" stroke-linecap="round"/>`,
 policy:()=>`${person(155,52,'#2467b5',1,'fx-bob')}${podium}${mic}${crowd(143)}`,
 debate:()=>`${person(94,64,'#2467b5',1,'fx-bob')}${person(228,64,'#9b6c66',1,'fx-bob')}<rect x="51" y="88" width="85" height="64" rx="4" fill="#2467b5"/><rect x="185" y="88" width="85" height="64" rx="4" fill="#89605b"/><text x="160" y="52" font-size="20" font-weight="bold" text-anchor="middle" fill="#e37532">VS</text>${mic}`,
 rest:()=>`<rect x="43" y="83" width="234" height="75" rx="18" fill="#b9cfe5" stroke="#7796b3" stroke-width="2"/><rect x="52" y="123" width="216" height="23" rx="8" fill="#dce7f2"/>${person(150,92,'#2467b5',1,'fx-bob')}<g class="fx-rise"><rect x="212" y="101" width="29" height="23" rx="4" fill="#fff"/><path d="M241 105q15 0 6 13h-6" stroke="#fff" fill="none" stroke-width="5"/><path d="M220 96q-6 -10 0 -17M230 96q-6 -10 0 -17" stroke="#8198ad" fill="none" stroke-width="2"/></g>`,
 fans:()=>`${person(160,48,'#2467b5',1,'fx-bob')}${podium}<rect x="19" y="20" width="104" height="42" rx="4" fill="#fff" stroke="#8da4bc"/><text x="71" y="47" text-anchor="middle" font-weight="bold" font-size="15" fill="#2467b5">競馬の未来</text>${crowd(136)}`,
 online:()=>`${phone}<g class="fx-pulse" font-size="15" font-weight="bold" fill="#2467b5"><text x="17" y="39">+署名</text><text x="241" y="126">+署名</text></g>`,
 study:()=>`${person(94,72,'#2467b5',1,'fx-bob')}${desk}${chart}${paper(119,91)}`,
 town:()=>`${person(75,69,'#2467b5',1,'fx-bob')}${person(160,62,'#b9784b',1)}${person(245,69,'#6c9080',1)}${desk}<g class="fx-pulse"><rect x="113" y="14" width="94" height="31" rx="12" fill="white" stroke="#9cacc0"/><text x="160" y="35" text-anchor="middle" font-size="15" fill="#365a79">意見交換</text></g>`,
 report:()=>`${person(71,64,'#2467b5',1,'fx-bob')}${desk}${paper(120,62)}${chart}<g class="fx-rise"><circle cx="153" cy="72" r="13" fill="#26875b"/><path d="M146 72l5 5 9 -11" fill="none" stroke="white" stroke-width="3"/></g>`,
 review:()=>`${person(106,65,'#2467b5',1,'fx-bob')}${desk}${paper(147,67)}<g class="fx-rise"><path d="M174 88l30 -30 7 7 -30 30 -12 5Z" fill="#edac51" stroke="#79592f" stroke-width="2"/><path d="M204 58l5 -5 7 7 -5 5" fill="#d76c60"/></g>`
};
const buildArt={
 fund:()=>`${person(78,65,'#2467b5',1,'fx-bob')}${desk}${paper(145,63)}<g class="fx-rise"><circle cx="252" cy="68" r="28" fill="#f3ca62"/><text x="252" y="75" text-anchor="middle" font-size="24" fill="#785311">¥</text></g>`,
 land:()=>`<path d="M0 130Q65 15 137 98T320 94V180H0Z" fill="#a9cc92"/><path d="M28 139L105 72L282 103L220 153Z" fill="#dcc69c" stroke="#8d7048" stroke-dasharray="6 3"/>${person(50,103,'#2467b5',.8,'fx-bob')}<g class="fx-rise"><path d="M198 122V65" stroke="#73563b" stroke-width="4"/><path d="M200 65H248L232 83H200Z" fill="#e86e39"/></g>`,
 survey:()=>`<path d="M0 140L320 140V180H0Z" fill="#8ab776"/><path d="M100 77L205 51L266 65L203 79L164 118L148 119L161 87L99 91L64 77L75 71Z" fill="#fff" stroke="#527594" stroke-width="2" class="fx-rise"/><text x="160" y="40" text-anchor="middle" font-size="18" font-weight="bold" fill="#2467b5">FRANCE</text>`,
 turf:()=>`${person(65,65,'#2467b5',1,'fx-bob')}${desk}<rect x="121" y="102" width="153" height="11" fill="#835e3d"/><path class="fx-rise" d="M143 105q-12 -26 -20 -33q24 7 25 33q13 -26 25 -33q-2 22 -20 33M214 105q-12 -26 -20 -33q24 7 25 33q13 -26 25 -33q-2 22 -20 33" fill="#449750"/>`,
 drain:()=>`<rect y="65" width="320" height="90" fill="#c9a16e"/><rect y="53" width="320" height="14" fill="#73a75d"/><path d="M34 122H286" stroke="#7593a5" stroke-width="25" stroke-linecap="round"/><path class="fx-pulse" d="M54 122H266" stroke="#a9e9ff" stroke-width="8" stroke-dasharray="13 8"/><path d="M95 22l-8 16m70 -20l-8 16m65 -20l-8 16" stroke="#458fc5" stroke-width="4"/>`,
 design:()=>`${person(53,79,'#2467b5',.85,'fx-bob')}<rect x="104" y="24" width="198" height="125" rx="4" fill="#fff" stroke="#7796b3"/><rect x="127" y="42" width="153" height="87" rx="43" fill="none" stroke="#2467b5" stroke-width="8" class="fx-rise"/><text x="203" y="90" text-anchor="middle" fill="#2467b5" font-size="15">芝2400m</text>`,
 earth:()=>`<rect y="116" width="320" height="64" fill="#d1b080"/><g transform="translate(64 45)"><rect x="0" y="83" width="114" height="25" rx="12" fill="#4a5154"/><rect x="12" y="54" width="88" height="29" rx="5" fill="#efb442"/><rect x="25" y="20" width="48" height="34" fill="#e6a338"/><rect x="31" y="26" width="31" height="21" fill="#9dd1e9"/><g class="fx-bob"><path d="M92 65L142 10L190 73" stroke="#e9aa36" stroke-width="13" fill="none" stroke-linejoin="round"/><path d="M178 73h29l-6 21h-33Z" fill="#80674d"/></g></g>`,
 track:()=>`<rect x="24" y="25" width="272" height="124" rx="62" fill="#5fa64e" class="fx-rise"/><rect x="49" y="47" width="222" height="80" rx="40" fill="#b2d599" stroke="white" stroke-width="3"/><path d="M95 135H235" stroke="white" stroke-width="3"/><text x="160" y="92" text-anchor="middle" fill="#2c6541" font-size="17" font-weight="bold">芝コース完成</text>`,
 stand:()=>`<g class="fx-rise"><rect x="39" y="70" width="242" height="80" fill="#d9e7f2" stroke="#527594"/><path d="M25 67L160 28L295 67Z" fill="#2467b5"/><path d="M54 90H266M54 108H266M54 126H266" stroke="#7499ba" stroke-width="9"/></g>${crowd(139)}`,
 stable:()=>`<g class="fx-rise"><rect x="49" y="58" width="222" height="95" fill="#e7bf8a" stroke="#916439"/><path d="M32 60L160 20L288 60Z" fill="#a45c39"/>${[73,135,197].map(x=>`<rect x="${x}" y="84" width="44" height="69" rx="3" fill="#775334"/><text x="${x+22}" y="120" font-size="29" text-anchor="middle">🐴</text>`).join('')}</g>`,
 inspect:()=>`${person(87,63,'#2467b5',1,'fx-bob')}${desk}${paper(146,57)}<g class="fx-rise"><circle cx="248" cy="62" r="28" fill="#258b49"/><path d="M232 62l11 11 21 -25" stroke="white" stroke-width="7" fill="none"/></g>`,
 launch:()=>`<g class="fx-rise"><rect x="34" y="63" width="252" height="70" rx="12" fill="#2467b5"/><text x="160" y="104" text-anchor="middle" fill="white" font-size="23" font-weight="bold">GRAND OPEN!</text></g>${crowd(138)}<path class="fx-pulse" d="M38 25l12 18m65 -29l5 25m85 -25l-5 25m70 -14l-12 18" stroke="#e6a23c" stroke-width="6"/>`
};
function constructionArt(id){const key=['hill','plain','urban'].includes(id)?'land':id==='tune'?'turf':id.replace(/-pro$/,'');return buildArt[key]?.();}
const opsArt={
 'visit-jra':()=>`<rect x="28" y="18" width="264" height="118" rx="5" fill="#d6e1ef"/><rect x="104" y="28" width="112" height="32" rx="4" fill="#2467b5"/><text x="160" y="49" fill="white" text-anchor="middle" font-size="18">JRA 本部</text>${person(104,86)}${person(215,86,'#66758a')}<path class="fx-bob" d="M120 112L153 121L198 112" stroke="#ffd3a3" stroke-width="12" fill="none" stroke-linecap="round"/>`,
 'demo-track':()=>`${buildArt.track()}${person(45,110,'#2467b5',.75,'fx-bob')}${person(272,110,'#66758a',.75)}`,
 safety:()=>`${person(70,65,'#2467b5',1,'fx-bob')}${desk}${paper(138,57)}<g class="fx-rise"><path d="M250 35L284 49V79Q281 110 250 125Q219 110 216 79V49Z" fill="#258b49"/><path d="M232 76L245 90L269 60" fill="none" stroke="white" stroke-width="7"/></g>`,
 proposal:()=>`${person(70,65)}${person(250,65,'#66758a')}${desk}${paper(137,57)}${chart}`,
 promote:()=>`${visuals.fans()}<g class="fx-rise"><rect x="205" y="17" width="100" height="34" rx="4" fill="#f4ba4a"/><text x="255" y="39" text-anchor="middle" font-size="14" font-weight="bold">開業告知！</text></g>`,
 agreement:()=>`${person(72,64)}${person(250,64,'#66758a')}${desk}${paper(137,57)}<g class="fx-rise"><circle cx="160" cy="51" r="23" fill="#258b49"/><path d="M148 51l8 9 16 -19" stroke="white" stroke-width="5" fill="none"/></g>`
};
function raceArt(id){return `<rect y="100" width="320" height="80" fill="#88bf6a"/><path d="M0 123H320M0 156H320" stroke="#fff" stroke-width="3"/>${[0,1,2].map((n)=>`<g transform="translate(${40+n*80} ${99+n%2*19})"><g class="fx-bob"><text font-size="39" transform="scale(-1 1)" x="-42" y="26">🏇</text></g></g>`).join('')}<rect x="20" y="18" width="280" height="48" rx="5" fill="#2467b5"/><text x="160" y="47" text-anchor="middle" font-weight="bold" font-size="18" fill="white">${id==='compact'?'初開催':id==='festival'?'開業記念':'大型開業イベント'}</text>${crowd(74)}`;}
const seasonArt={
 'sponsor-local':()=>`${visuals.visit()}<rect x="110" y="9" width="100" height="25" rx="4" fill="#2467b5"/><text x="160" y="27" fill="white" text-anchor="middle" font-size="13">地元スポンサー</text>`,
 'sponsor-national':()=>`${opsArt.agreement()}<rect x="105" y="8" width="110" height="25" rx="4" fill="#2467b5"/><text x="160" y="26" fill="white" text-anchor="middle" font-size="13">全国スポンサー</text>`,
 upkeep:()=>`${buildArt.earth()}<rect x="12" y="142" width="296" height="30" rx="4" fill="#78ad59"/><path d="M12 156H308" stroke="white" stroke-width="2"/><text x="160" y="30" text-anchor="middle" font-size="17" font-weight="bold" fill="#2467b5">馬場整備中</text>`,
 advertise:()=>`${visuals.sns()}<rect x="205" y="89" width="100" height="35" rx="4" fill="#ffe174"/><text x="255" y="111" text-anchor="middle" font-size="13" font-weight="bold">競馬場へGO!</text>`,
 'grade-approval':()=>`${buildArt.inspect()}<text x="160" y="26" text-anchor="middle" font-size="18" fill="#2467b5" font-weight="bold">重賞開催承認！</text>`,
 'regular-small':()=>raceArt('compact').replace('初開催','通常開催'),
 'regular-standard':()=>raceArt('festival').replace('開業記念','週末開催'),
 'regular-large':()=>raceArt('premium').replace('大型開業イベント','大型開催'),
 'graded-race':()=>raceArt('premium').replace('大型開業イベント','重賞競走！')+`<g class="fx-rise"><circle cx="160" cy="79" r="20" fill="#ffe174"/><text x="160" y="87" text-anchor="middle" font-size="24">🏆</text></g>`
};
const worldLabel=t=>`<rect x="42" y="6" width="236" height="29" rx="5" fill="#2467b5"/><text x="160" y="26" text-anchor="middle" fill="white" font-size="15" font-weight="bold">${t}</text>`;
const inviteArt=(label,flag)=>`<rect x="20" y="62" width="280" height="80" rx="8" fill="#dce8f1"/><g class="fx-rise"><text x="70" y="100" text-anchor="middle" font-size="40">${flag}</text><text x="160" y="99" text-anchor="middle" font-size="38">✈️</text><text x="250" y="100" text-anchor="middle" font-size="38">🐴</text><path d="M104 117H212" stroke="#2467b5" stroke-width="3" stroke-dasharray="6 4"/></g>${worldLabel(label)}<text x="160" y="158" font-size="16" text-anchor="middle" fill="#2467b5">招待馬 2頭 決定！</text>`;
const worldArt={
 'world-sponsor':()=>opsArt.agreement()+worldLabel('国際スポンサー契約'),
 'world-talk':()=>opsArt.proposal()+worldLabel('国際競走の協議'),
 'world-safety':()=>opsArt.safety()+worldLabel('海外馬 受入体制'),
 'world-turf':()=>seasonArt.upkeep()+worldLabel('国際仕様の馬場整備'),
 'world-media':()=>visuals.sns()+worldLabel('世界へ情報発信'),
 'invite-europe':()=>inviteArt('欧州から招待','🇫🇷'),
 'invite-asia':()=>inviteArt('アジアから招待','🌏'),
 'invite-america':()=>inviteArt('米州から招待','🌎'),
 'world-regular':()=>seasonArt['regular-small'](),
 'world-approval':()=>buildArt.inspect()+worldLabel('国際GⅠ 開催承認！'),
 'world-race':()=>raceArt('premium').replace('大型開業イベント','日本凱旋門賞 GⅠ')+`<g class="fx-rise"><circle cx="160" cy="80" r="23" fill="#ffe174"/><text x="160" y="89" text-anchor="middle" font-size="29">🏆</text></g>`
};
const trainingTrack=(label,ground,extra='')=>`<rect y="95" width="320" height="85" fill="${ground}"/><path d="M0 118H320M0 160H320" stroke="white" stroke-width="3"/><g class="fx-bob"><text x="160" y="128" text-anchor="middle" font-size="78">🏇</text></g>${extra}${worldLabel(label)}`;
const trainingArt={
 'train-speed':()=>trainingTrack('スピード調教','#b3a080','<path class="fx-pulse" d="M20 90H92M8 105H80M28 120H72" stroke="#fff" stroke-width="4"/>'),
 'train-endurance':()=>trainingTrack('長距離調教','#7eb565','<path d="M18 60H302" stroke="#2467b5" stroke-width="3" stroke-dasharray="8 6"/>'),
 'train-power':()=>trainingTrack('坂路パワー調教','#bc9d77','<path d="M0 97L320 43V96H0Z" fill="#a5c48a"/>'),
 'train-soft':()=>trainingTrack('欧州馬場で調教','#708955','<path class="fx-pulse" d="M38 43l-13 21m60 -21l-13 21m60 -21l-13 21m60 -21l-13 21m60 -21l-13 21m60 -21l-13 21" stroke="#468dc3" stroke-width="4"/>'),
 'train-mind':()=>`<rect x="65" y="56" width="190" height="80" rx="4" fill="#8ea9bc"/><path d="M65 56V145M128 56V145M191 56V145M255 56V145" stroke="#344e65" stroke-width="5"/><text class="fx-bob" x="160" y="124" text-anchor="middle" font-size="61">🐎</text>${worldLabel('ゲート・輸送慣れ')}`,
 'train-research':()=>visuals.study()+worldLabel('運動科学・馬場研究'),
 'train-rest':()=>`<path d="M0 105Q120 60 320 105V180H0Z" fill="#a4ca88"/><circle cx="260" cy="63" r="25" fill="#ffe174"/><g class="fx-bob"><text x="160" y="132" text-anchor="middle" font-size="73">🐎</text></g>${worldLabel('放牧・休養')}`,
 'train-sponsor':()=>opsArt.agreement()+worldLabel('育成スポンサー契約'),
 'train-regular':()=>raceArt('compact').replace('初開催','通常競馬開催'),
 'train-trial':()=>raceArt('premium').replace('大型開業イベント','国内2400m 選考レース'),
 'train-qualify':()=>inviteArt('凱旋門賞へ出走！','🇫🇷').replace('招待馬 2頭 決定！','出走決定！')
};
const arcArt={
 'arc-sponsor':()=>opsArt.agreement()+worldLabel('海外遠征スポンサー契約'),
 'arc-travel':()=>inviteArt('フランスへ輸送','🇫🇷').replace('招待馬 2頭 決定！','現地到着！'),
 'arc-acclimate':()=>trainingArt['train-soft']().replace('欧州馬場で調教','現地の馬場に適応'),
 'arc-course':()=>trainingArt['train-endurance']().replace('長距離調教','コースの下見・併せ馬'),
 'arc-rest':()=>trainingArt['train-rest']().replace('放牧・休養','現地で休養'),
 'arc-review':()=>visuals.study()+worldLabel('研究チームと作戦会議'),
 'arc-regular':()=>seasonArt['regular-small']()
};
const crisisArt={
 'crisis-own':()=>raceArt('premium').replace('大型開業イベント','独自開催の準備'),
 'crisis-staff':()=>`${person(85,75,'#2467b5',1,'fx-bob')}${person(155,75,'#d19b45',1,'fx-bob')}${person(225,75,'#4e9b70',1,'fx-bob')}${worldLabel('新しい仲間が集結！')}`,
 'crisis-sponsor':()=>opsArt.agreement()+worldLabel('独立スポンサー契約'),
 'crisis-fans':()=>visuals.speech()+worldLabel('地域とファンを味方に'),
 'crisis-maintain':()=>seasonArt.upkeep()+worldLabel('馬場を整備'),
 'crisis-council':()=>visuals.debate()+worldLabel('県議会へ再建計画を説明'),
 'crisis-reform':()=>`${person(85,75,'#2467b5',1,'fx-bob')}${chart}${desk}${paper(130,75)}${worldLabel('固定費を見直す')}`,
 'crisis-bridge':()=>opsArt.agreement()+worldLabel('緊急つなぎ資金を確保'),
 'crisis-wait':()=>seasonArt['regular-small']()+worldLabel('今月の開催・決算'),
 'crisis-complete':()=>`<g class="fx-rise"><text x="160" y="120" text-anchor="middle" font-size="80">🏆</text></g>${worldLabel('経営再建成功！')}`
};
const ecoArt=(id)=>{const a=ECO_ACTIONS.find(x=>x.id===id);if(!a)return null;const b=ECO_BUSINESSES.find(x=>x.id===a.business);if(b){const scene={farm:()=>buildArt.stable(),academy:()=>person(80,70,'#2467b5',1,'fx-bob')+person(160,65,'#d19b45',1,'fx-bob')+person(240,70,'#4e9b70',1,'fx-bob'),training:()=>visuals.study(),transport:()=>`<rect y="111" width="320" height="69" fill="#b7c3ce"/><path d="M0 157H320" stroke="white" stroke-width="3" stroke-dasharray="12 9"/><g class="fx-bob"><rect x="46" y="65" width="153" height="70" rx="5" fill="#fff" stroke="#2467b5" stroke-width="3"/><path d="M199 82H245L271 110V135H199Z" fill="#2467b5"/><path d="M211 90H239L256 110H211Z" fill="#a8d3ed"/><circle cx="83" cy="138" r="13" fill="#293746"/><circle cx="237" cy="138" r="13" fill="#293746"/><text x="123" y="110" font-size="37" text-anchor="middle">🐴</text></g>`,ticket:()=>phone,media:()=>`<rect x="40" y="50" width="240" height="104" rx="7" fill="#344b67"/><rect x="50" y="60" width="220" height="83" rx="4" fill="#b7d6a4"/><path d="M50 128H270" stroke="white" stroke-width="3"/><g class="fx-bob"><text x="160" y="112" text-anchor="middle" font-size="51">🏇</text></g><rect x="59" y="68" width="42" height="15" rx="3" fill="#be4530"/><text x="80" y="79" fill="white" text-anchor="middle" font-size="10">LIVE</text>`}[b.id]();const label=a.type==='buy'?'買収成立':a.type==='upgrade'?'設備拡張':'新規設立';return scene+`<g class="fx-rise"><circle cx="292" cy="51" r="22" fill="#fff4c6"/><text x="292" y="60" text-anchor="middle" font-size="23">${b.icon}</text></g>`+worldLabel(b.name+'・'+label);}return ({'eco-investor':()=>opsArt.agreement()+worldLabel('地域企業からの出資'),'eco-maintain':()=>seasonArt.upkeep()+worldLabel('競馬場の重点整備'),'eco-wait':()=>seasonArt['regular-small']()+worldLabel('グループ月次決算'),'eco-complete':()=>`<g class="fx-rise"><text x="160" y="110" text-anchor="middle" font-size="68">🏆</text></g>${worldLabel('競馬経済圏 成立！')}`})[id]?.();};
const allianceArt=id=>{const a=ALLIANCE_ACTIONS.find(x=>x.id===id);if(!a)return null;const v=ALLIANCE_VENUES.find(x=>x.id===a.venue);if(v){const art=a.type==='visit'?person(74,70,'#2467b5',1,'fx-bob')+person(234,70,'#4e9b70',1,'fx-bob')+desk+paper(136,57):a.type==='premium'?opsArt.agreement()+`<g class="fx-rise"><text x="270" y="45" font-size="32">⭐</text></g>`:opsArt.agreement();return art+worldLabel(v.region+'・'+({visit:'現地訪問',offer:'連携提案',premium:'重点支援'}[a.type]));}return ({'alliance-investor':()=>opsArt.agreement()+worldLabel('連盟準備への地域出資'),'alliance-maintain':()=>seasonArt.upkeep()+worldLabel('本拠地の馬場整備'),'alliance-wait':()=>seasonArt['regular-small']()+worldLabel('月次決算'),'alliance-complete':()=>`<g class="fx-rise"><text x="160" y="110" text-anchor="middle" font-size="68">🏆</text></g>${worldLabel('全国競馬連盟 設立！')}`})[id]?.();};
function dominanceArt(id){const a=DOM_ACTIONS.find(x=>x.id===id);if(!a)return null;const scene={
'dom-digital':`<rect x="94" y="25" width="132" height="95" rx="7" fill="#25496b"/><rect x="102" y="33" width="116" height="76" fill="#fff"/><path class="fx-rise" d="M118 96L142 72L163 82L197 49" fill="none" stroke="#2467b5" stroke-width="6"/>`,
'dom-venue':`<rect x="38" y="34" width="244" height="100" rx="45" fill="#6ea95d" stroke="white" stroke-width="4"/><rect x="75" y="57" width="170" height="54" rx="26" fill="#b6d59e" stroke="white" stroke-width="3"/>`+crowd(),
'dom-farm':`<path d="M25 82L85 35L145 82V139H25Z" fill="#d69c65" stroke="#735030" stroke-width="3"/><rect x="65" y="99" width="39" height="40" fill="#8b633c"/>`,
'dom-prize':crowd(), 'dom-fans':crowd()+person(155,60,'#2467b5',1,'fx-bob'),
'dom-world':`<circle cx="160" cy="75" r="55" fill="#88c4dc" stroke="#2467b5" stroke-width="3"/><path d="M115 66L137 45L159 55L150 78L174 98L156 125L140 96Z M177 32L209 50L205 78L184 83L173 62Z" fill="#82b971"/>`,
'dom-politics':person(90,66,'#2467b5',1,'fx-bob')+person(230,66,'#4e9b70',1,'fx-bob')+desk,
'dom-maintain':`<path d="M12 120H308V145H12Z" fill="#76aa62"/><rect x="70" y="88" width="112" height="35" rx="5" fill="#e6a343"/><circle cx="94" cy="126" r="15" fill="#34485c"/><circle cx="165" cy="126" r="18" fill="#34485c"/>`,
'dom-wait':desk+person(160,54,'#2467b5',1,'fx-bob'),'dom-complete':crowd()};
return (scene[id]||'')+`<g class="fx-rise"><text x="160" y="92" text-anchor="middle" font-size="48">${a.icon}</text></g>`+worldLabel(a.name);}
function finaleArt(id){const a=FINAL_ACTIONS.find(x=>x.id===id);if(!a)return null;const art={
 'final-forum':()=>visuals.speech(),
 'final-draft':()=>person(95,66,'#2467b5',1,'fx-bob')+desk+paper(155,52),
 'final-talk':()=>visuals.debate(),
 'final-audit':()=>person(80,65,'#4e9b70',1,'fx-bob')+chart+desk,
 'final-reserve':()=>opsArt.agreement()+`<g class="fx-rise"><text x="160" y="80" text-anchor="middle" font-size="39">💴</text></g>`,
 'final-close':()=>chart+person(90,66,'#2467b5',1,'fx-bob')+desk,
 'final-enact':()=>crowd()+`<g class="fx-rise"><text x="160" y="108" text-anchor="middle" font-size="72">🏆</text></g>`
 };return art[id]()+worldLabel(a.name);}
export function commandEffect(group,id){const a=(group==='finale'?FINAL_ACTIONS:group==='dominance'?DOM_ACTIONS:group==='returns'?RETURN_ACTIONS:group==='alliance'?ALLIANCE_ACTIONS:group==='ecosystem'?ECO_ACTIONS:group==='crisis'?CRISIS_ACTIONS:group==='arc'?ARC_ACTIONS:group==='training'?TRAIN_ACTIONS:group==='international'?WORLD_ACTIONS:group==='season'?SEASON_ACTIONS:group==='election'?actions:group==='project'?ACTIONS:group==='construction'?BUILD_ACTIONS:group==='operations'?[...NEGOTIATION,...EVENTS,{id:'agreement',name:'提携契約成立'}]:[]).find(x=>x.id===id);const art=group==='finale'?finaleArt(id):group==='dominance'?dominanceArt(id):group==='returns'?(id==='returns-close'?person(90,70,'#2467b5',1,'fx-bob')+person(230,70,'#4e9b70',1,'fx-bob')+desk+`<g class="fx-rise"><text x="160" y="83" font-size="38" text-anchor="middle">💴</text></g>`+worldLabel('ファンへの還元を実施'):id==='returns-complete'?`<g class="fx-rise"><text x="160" y="100" font-size="62" text-anchor="middle">🏆</text></g>`+crowd()+worldLabel('ファン還元制度 確立！'):null):group==='alliance'?allianceArt(id):group==='ecosystem'?ecoArt(id):group==='crisis'?crisisArt[id]?.():group==='arc'?arcArt[id]?.():group==='training'?trainingArt[id]?.():group==='international'?worldArt[id]?.():group==='season'?seasonArt[id]?.():group==='construction'?constructionArt(id):group==='operations'?(opsArt[id]?.()||(EVENTS.some(e=>e.id===id)?raceArt(id):null)):visuals[id]?.();if(!a||!art)return null;return {name:a.name,art:`<svg class="action-art" viewBox="0 0 320 180" aria-hidden="true"><rect width="320" height="180" fill="#e9f4ff"/><rect y="147" width="320" height="33" fill="#d0e0e9"/>${art}</svg>`};}
// 画面遷移時のタイマー・フォーカスを一元管理。描画と進行処理を分離する。
export function showEffect(root,html,{duration=1000,onDone=()=>{},label='行動演出'}={}){
 const dialog=document.createElement('dialog');dialog.className='game-effect';dialog.setAttribute('aria-label',label);dialog.innerHTML=html;root.append(dialog);
 let closed=false,timer;const finish=(notify=true)=>{if(closed)return;closed=true;clearTimeout(timer);dialog.remove();if(notify)onDone();};
 dialog.addEventListener('cancel',e=>{e.preventDefault();finish();});dialog.querySelector('button')?.addEventListener('click',()=>finish());
 if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
 if(duration>0)timer=setTimeout(()=>finish(),duration);return ()=>finish(false);
}
export function playCommand(root,group,id,onDone){const fx=commandEffect(group,id);if(!fx){onDone();return null;}return showEffect(root,`<div class="effect-card"><p class="effect-kicker">ACTION!</p><h2>${fx.name}</h2>${fx.art}<p class="effect-note">実行しました！</p><button class="effect-skip" type="button">スキップ ›</button></div>`,{duration:1100,onDone,label:fx.name});}
export function playChapterUnlock(root,story,chapter,onDone){return showEffect(root,`<div class="effect-card chapter-unlock"><p class="effect-kicker">CHAPTER UNLOCKED!</p><h2>${chapter.label} 解放！</h2><div class="unlock-spark" aria-hidden="true"><span class="lock-before">🔒</span><span class="lock-after">🔓</span></div>${chapterContents(story,chapter.id)}<button class="menu-button primary" type="button">新しい章へ進む<span>›</span></button></div>`,{duration:0,onDone,label:`${chapter.label}解放`});}
