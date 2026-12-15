import {createArcadeRecords,spec} from '../arcade/engine.js?v=0.0.35';
import {readyView,gameView,mountArcade,resultView} from '../arcade/view.js?v=0.0.35';
import {createAdventure,presentation} from './engine.js?v=0.0.35';
import {titleView,storyMenu,storyView,chaptersView,miniMenu} from './view.js?v=0.0.35';
import {createState} from '../core/state.js?v=0.0.35';
import {startRouter,navigate} from '../core/router.js?v=0.0.35';
import {layout} from '../components/layout.js?v=0.0.35';
import {settingsPage} from '../pages/settings.js?v=0.0.35';
import {rounds} from '../data/minigames/mission01.js?v=0.0.35';
import {miniGamePage,mountMiniGame,miniResultPage} from '../components/minigame.js?v=0.0.35';
import {showMiniHelp} from '../components/minigame-help.js?v=0.0.35';
const VERSION='0.0.35';
const state=createAdventure(),shared=createState(),arcade=createArcadeRecords(),app=document.getElementById('app');
let route='title',miniView=null,help=null,pending=null;
const saveError=()=>state.error||state.replayError||shared.errors.records||arcade.error;
function show(html){app.innerHTML=layout(html,VERSION).replace('競馬政治経営シミュレーション','競馬民のためのバラエティゲーム').replace('▤ 物語の目次','🎮 ミニゲーム').replace('href="#/chapters"','href="#/minigames"');app.classList.toggle('adv-reader-mode',!!app.querySelector('.adv-reader'));app.classList.toggle('arcade-playing-mode',!!app.querySelector('.arc-playing'));document.getElementById('main-content').focus({preventScroll:true});window.scrollTo(0,0);}
function render(next=route){help?.();help=null;miniView?.dispose();miniView=null;pending=null;route=next;document.documentElement.classList.toggle('large-text',shared.settings.largeText);
 if(route==='prologue'&&!state.story){navigate('title',true);route='title';}
 if(!['title','prologue','chapters','settings','minigames','story-menu'].includes(route)){navigate('title',true);route='title';}
 const views={title:()=>titleView(state.story,state.error,!!shared.story),'story-menu':()=>storyMenu(state.story,state.error),prologue:()=>storyView(state.story,shared.records,saveError()),chapters:()=>chaptersView(state.story),settings:()=>settingsPage(shared),minigames:()=>miniMenu(state.story,shared.records,true,saveError(),state.replayTotal,arcade.records)};
 show(views[route]());document.title=`打倒JRA | ${route==='prologue'?'新ストーリー':'競馬民のためのバラエティゲーム'}`;
}
function result(spec,res){miniView?.dispose();miniView=null;pending=null;show(miniResultPage(spec,res,saveError()));}
function startMini(id){if(help||miniView||!(route==='minigames'||(route==='prologue'&&state.story?.node==='m1-mini')))return;const index=rounds.findIndex(r=>r.id===id);if(index<0)return;const spec=rounds[index],storyMode=route==='prologue';
 help=showMiniHelp(app,spec,()=>{help=null;show(miniGamePage(spec,index));miniView=mountMiniGame(app,spec,(actions,hold)=>{if(!shared.saveMiniRecord(id,actions)){render();return;}const res=shared.lastMiniResult;if(storyMode)state.record(id,actions);else state.replay(res.score);if(hold){pending={spec,res};}else result(spec,res);});},()=>{help=null;});
}
function act(event){if(state.act(event))render();}
app.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(help)return;if(!b){const same=e.target.closest('a[href="#/minigames"]');if(same&&route==='minigames'){e.preventDefault();if(!miniView||confirm('このゲームを中断しますか？'))render();return;}if(route==='prologue'&&!miniView&&e.target.closest('[data-adv-tap]')){if(state.advance())render();}return;}if(b.disabled)return;const a=b.dataset.action;switch(a){
 case 'adv-start':if((state.story||state.error)&&!confirm('新ストーリーを最初から始めますか？ 旧版セーブと自己ベストは消えません。'))break;state.start();navigate('prologue');if(route==='prologue')render();break;
 case 'adv-continue':if(state.story)navigate('prologue');break;
 case 'adv-tap':if(route==='prologue'&&!miniView&&state.advance())render();break;
 case 'adv-back':if(route==='prologue'&&!miniView&&state.back())render();break;
 case 'adv-next':if(route==='prologue'&&!miniView&&state.story?.node==='m1-mini')act({type:'next'});break;
 case 'adv-choice':if(route==='prologue'&&presentation(state.story)?.kind==='control')act({type:'choice',id:b.dataset.choice});break;
 case 'adv-prefecture':if(route==='prologue'&&presentation(state.story)?.kind==='control')act({type:'prefecture',value:document.getElementById('adv-pref')?.value});break;
 case 'adv-design':if(route==='prologue'&&presentation(state.story)?.kind==='control'){const success=state.act({type:'design',name:document.getElementById('track-name')?.value,site:document.getElementById('track-site')?.value,scale:document.getElementById('track-scale')?.value});if(success)render();else document.getElementById('design-error').textContent='競馬場名を1〜20文字で入力してください。';}break;
 case 'arcade-open':if(route==='minigames'&&!miniView&&spec(b.dataset.game))show(readyView(b.dataset.game,arcade.records));break;
 case 'arcade-start':if(route==='minigames'&&!miniView&&spec(b.dataset.game)){const id=b.dataset.game;show(gameView(id));miniView=mountArcade(app,id,g=>{miniView=null;const stats=arcade.save(g);show(resultView(g,stats,arcade.error));});}break;
 case 'mini-start':startMini(b.dataset.game);break;
 case 'mini-next':if(pending)result(pending.spec,pending.res);break;
 case 'mini-list':render();break;
 case 'mini-cancel':if(miniView&&confirm('このゲームを中断しますか？'))render();break;
 }});
app.addEventListener('change',e=>{if(e.target.id==='large-text'){shared.setLargeText(e.target.checked);document.documentElement.classList.toggle('large-text',shared.settings.largeText);document.getElementById('settings-status').textContent=shared.errors.settings?'設定を保存できませんでした。':'設定を保存しました。';}});
startRouter(render);
