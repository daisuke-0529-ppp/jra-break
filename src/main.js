import {miniGamePage,mountMiniGame,miniResultPage} from './components/minigame.js?v=0.0.15';
import {rounds} from './data/minigames/mission01.js?v=0.0.15';
import { mountNovel } from './components/novel.js?v=0.0.15';
import { createState,replayUnlocked } from './core/state.js?v=0.0.15';
import { startRouter, navigate } from './core/router.js?v=0.0.15';
import { layout } from './components/layout.js?v=0.0.15';
import { titlePage } from './pages/title.js?v=0.0.15';
import { settingsPage } from './pages/settings.js?v=0.0.15';
import { counterPage } from './pages/counter.js?v=0.0.15';
import { prologuePage } from './chapters/prologue/page.js?v=0.0.15';
import { mission01Page } from './chapters/chapter01/mission01/page.js?v=0.0.15';
import { mission02Page } from './chapters/chapter01/mission02/page.js?v=0.0.15';
import { mission03Page } from './chapters/chapter01/mission03/page.js?v=0.0.15';
import { minigamesPage } from './pages/minigames.js?v=0.0.15';
const VERSION = '0.0.15';
let novelView = null;
let miniView = null;
const state = createState();
const app = document.getElementById('app');
const pages = { title: titlePage, settings: settingsPage, counter: counterPage, prologue: prologuePage, mission01: mission01Page, 'mission01-after': prologuePage, mission02: mission02Page, mission03:mission03Page, minigames:minigamesPage };
const titles = { title: 'タイトル', settings: '設定', counter: '開発基盤テスト', prologue: '序章 俺の金を返せ', mission01: 'MISSION 01', 'mission01-after': '個人の力の限界', mission02: 'MISSION 02', mission03:'MISSION 03', minigames:'ミニゲーム' };
function applySettings() { document.documentElement.classList.toggle('large-text', state.settings.largeText); }
let displayedRoute='title';
let pendingMiniResult=null;
function showMiniResult(spec,result){
  miniView?.dispose();miniView=null;pendingMiniResult=null;
  app.innerHTML=layout(miniResultPage(spec,result,state.errors.story||state.errors.records),VERSION);
  document.getElementById('main-content').focus({preventScroll:true});window.scrollTo(0,0);
}
function render(route) {
  novelView?.dispose(); novelView = null;
  miniView?.dispose(); miniView = null; pendingMiniResult=null;
  const storyRoutes = ['prologue','mission01','mission01-after','mission02','mission03'];
  if ((storyRoutes.includes(route) && state.story?.route !== route) || (route==='minigames'&&!replayUnlocked(state.story))) {
    const target = state.story?.route || 'title';
    navigate(target, true); route = target;
  }
  displayedRoute=route;
  applySettings();
  app.innerHTML = layout(pages[route](state), VERSION);
  if (route === 'prologue' || route === 'mission01-after') novelView = mountNovel(app, state.story);
  document.title = `打倒JRA | ${titles[route]}`;
  document.getElementById('main-content').focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
app.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button || button.disabled) return;
  switch (button.dataset.action) {
    case 'start':
      if ((state.story || state.errors.story) && !window.confirm('ストーリーを最初から始めますか？ 現在のストーリー保存データは上書きされます。')) return;
      state.start(); navigate('prologue'); break;
    case 'continue': if (state.story) navigate(state.story.route); break;
    case 'novel-next':
      if (!state.story || state.story.completed || !novelView) break;
      if (!novelView.revealIfTyping()) { state.advanceNovel(); render(state.story.route); }
      break;
    case 'novel-skip':
      if (state.story && !state.story.completed && window.confirm('このストーリーを最後までスキップしますか？')) { state.skipNovel(); render(state.story.route); }
      break;
    case 'mission-enter':
      if (state.enterMission()) navigate('mission01');
      break;
    case 'mission-aftermath':
      if (state.enterAftermath()) navigate('mission01-after');
      break;
    case 'mission02-enter':
      if (state.enterMission02()) navigate('mission02');
      break;
    case 'mini-start': {
      const replay=displayedRoute==='minigames';
      if (miniView || !(replay?replayUnlocked(state.story):state.story?.route==='mission01'&&displayedRoute==='mission01')) break;
      const index=rounds.findIndex(r=>r.id===button.dataset.game);
      const spec=rounds[index];
      if (!spec) break;
      app.innerHTML=layout(miniGamePage(spec,index),VERSION);
      document.getElementById('main-content').focus({preventScroll:true});
      window.scrollTo(0,0);
      miniView=mountMiniGame(app,spec,(actions,holdResult=false)=>{
        const saved=replay?state.recordReplay(spec.id,actions):state.recordRound(spec.id,actions);
        if(!saved){render(displayedRoute);return;}
        const result=state.lastMiniResult;
        if(holdResult)pendingMiniResult={spec,result};else showMiniResult(spec,result);
      });
      break;
    }
    case 'mini-next':
      if(pendingMiniResult)showMiniResult(pendingMiniResult.spec,pendingMiniResult.result);
      break;
    case 'mini-list':
      render(displayedRoute);break;
    case 'mini-cancel':
      if (miniView && window.confirm('このミニゲームを中断しますか？ 完了済みの結果は残ります。')) render(displayedRoute);
      break;
    case 'mission-retry':
      if (window.confirm('今回の結果をリセットして再挑戦しますか？') && (displayedRoute==='minigames'?state.retryReplay():state.retryMission())) render(displayedRoute);
      break;
    case 'election-start':
      if(state.startElection(document.getElementById('prefecture')?.value))render('mission02');break;
    case 'election-act':
      if(state.campaign(button.dataset.command))render('mission02');break;
    case 'election-count':
      if(state.countElection())render('mission02');break;
    case 'election-retry':
      if(state.retryElection())render('mission02');break;
    case 'mission03-enter':
      if(state.enterMission03())navigate('mission03');break;
    case 'increment': {
      const message = state.increment();
      document.getElementById('count').textContent = String(state.counter);
      document.getElementById('counter-status').textContent = message;
      break;
    }
  }
});
app.addEventListener('change', event => {
  if(event.target.id==='prefecture'){app.querySelector('[data-action="election-start"]').disabled=!event.target.value;return;}
  if (event.target.id !== 'large-text') return;
  state.setLargeText(event.target.checked);
  applySettings();
  document.getElementById('settings-status').textContent = state.errors.settings ? '設定を保存できませんでした。' : '設定を保存しました。';
});
startRouter(render);
