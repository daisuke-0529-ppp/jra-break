import {prefectures} from '../../../data/prefectures/index.js?v=0.0.15';
import {DAYS,actions} from '../../../data/elections/governor.js?v=0.0.15';
import {canAct} from '../../../core/election.js?v=0.0.15';
const button=(action,label)=>`<button class="menu-button primary" data-action="${action}" type="button">${label}<span>›</span></button>`;
const metric=(label,value,unit)=>`<div class="election-stat"><span>${label}</span><strong>${value}<small>${unit}</small></strong></div>`;
export function mission02Page(state){
 const e=state.story?.election;
 const banner=`<p class="section-label">第一章　競馬民、権力者になる</p><div class="mission-banner"><span>MISSION 02</span><h1>権力を持て</h1></div>`;
 const menu=`<nav class="election-nav"><a class="menu-button secondary compact" href="#/minigames">ミニゲームで息抜き<span>›</span></a><a class="menu-button secondary compact" href="#/title">タイトルに戻る<span>›</span></a></nav><p class="save-note" role="status">${state.errors.story?'自動保存できませんでした。':'進行状況は自動保存されています。'}</p><p class="mini-fiction">架空の選挙ゲームです。実際の選挙制度・候補者とは無関係です。</p>`;
 if(!e)return `<section class="mission-page election-page">${banner}<div class="election-intro"><div class="election-emoji">🗳️</div><h2>そうだ。知事になろう。</h2><p>総理大臣はさすがに無理や。<br>まずは地元から変えてやる！</p><b>選挙公約：地方創生</b></div><label for="prefecture" class="election-label">立候補する都道府県</label><select id="prefecture" class="prefecture-select"><option value="">都道府県を選択</option>${prefectures.map(p=>`<option value="${p}">${p}</option>`).join('')}</select><p class="election-help">全国47都道府県から選択。難易度は共通です。<br>12日間の選挙活動で支持率51%以上を目指そう。</p><button class="menu-button primary" type="button" data-action="election-start" disabled>立候補する<span>›</span></button>${menu}</section>`;
 const stats=`<div class="election-stats">${metric('選挙資金',e.funds,'万円')}${metric('知名度',e.fame,'%')}${metric('支持率',e.support,'%')}${metric('体力',e.energy,'/100')}</div>`;
 const heading=`<div class="election-head"><b>${e.prefecture} 知事選挙</b><span>${e.day}/${DAYS}日 経過</span></div><div class="election-track"><i style="width:${e.day/DAYS*100}%"></i></div>`;
 if(e.status==='campaign'){
  const last=actions.find(a=>a.id===e.history.at(-1));
  const commands=actions.map(a=>`<button type="button" class="campaign-action" data-action="election-act" data-command="${a.id}" ${canAct(e,a.id)?'':'disabled'}><span class="campaign-icon" aria-hidden="true">${a.icon}</span><span><b>${a.name}</b><small>${a.desc}</small><small class="campaign-cost">${a.cost?`資金 −${a.cost}万　`:''}${a.energy<0?`体力 +${-a.energy}`:`体力 −${a.energy}　支持 +${a.support}　知名度 +${a.fame}`}</small></span><span aria-hidden="true">›</span></button>`).join('');
  return `<section class="mission-page election-page">${banner}${heading}${stats}<div class="support-label"><b>当選ライン 51%</b><span>現在 ${e.support}%</span></div><div class="support-track"><i style="width:${e.support}%"></i><em></em></div><p class="campaign-news" role="status">${last?`前日の活動：${last.name}`:'選挙活動スタート！'}　残り${DAYS-e.day}日</p><h2>今日の行動を選ぶ</h2><p class="election-help">1つ選ぶと1日経過します。資金・体力不足の行動は選べません。</p><div class="campaign-actions">${commands}</div>${menu}</section>`;
 }
 if(e.status==='counting')return `<section class="mission-page election-page">${banner}${heading}${stats}<div class="election-result"><div class="election-emoji">📺</div><h2>選挙活動終了</h2><p>いよいよ開票。<br>競馬民の運命は……？</p></div>${button('election-count','開票結果を見る')}${menu}</section>`;
 const won=e.status==='won';
 return `<section class="mission-page election-page">${banner}<div class="election-result ${won?'won':'lost'}"><span>${won?'MISSION 02 CLEAR':'MISSION 02 FAILED'}</span><strong>${won?'当選！':'落選…'}</strong><h2>${e.prefecture} 知事選挙</h2><p>${won?'ついに権力を手に入れた。':'まだまだ力が足りなかった。'}</p></div><div class="vote-row"><b>主人公</b><strong>${e.support}%</strong></div><div class="vote-bar"><i style="width:${e.support}%"></i></div><div class="vote-row"><b>対立候補（架空）</b><strong>${100-e.support}%</strong></div><div class="vote-bar rival"><i style="width:${100-e.support}%"></i></div>${stats}<p class="election-quote">${won?'「よっしゃ。これで競馬場を作る第一歩や！」':'「次こそは……もう一回や。」'}</p>${won?button('mission03-enter','MISSION 03へ進む'):button('election-retry','もう一度立候補する')}${menu}</section>`;
}
