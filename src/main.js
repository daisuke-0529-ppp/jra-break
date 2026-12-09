import {miniGamePage,mountMiniGame} from './components/minigame.js?v=0.0.13';
import {rounds} from './data/minigames/mission01.js?v=0.0.13';
import {normalizeMission} from './core/mission-progress.js?v=0.0.13';
import { mountNovel } from './components/novel.js?v=0.0.13';
import { createState } from './core/state.js?v=0.0.13';
import { startRouter, navigate } from './core/router.js?v=0.0.13';
import { layout } from './components/layout.js?v=0.0.13';
import { titlePage } from './pages/title.js?v=0.0.13';
import { settingsPage } from './pages/settings.js?v=0.0.13';
import { counterPage } from './pages/counter.js?v=0.0.13';
import { prologuePage } from './chapters/prologue/page.js?v=0.0.13';
import { mission01Page } from './chapters/chapter01/mission01/page.js?v=0.0.13';
import { mission02Page } from './chapters/chapter01/mission02/page.js?v=0.0.13';
const VERSION = '0.0.13';
let novelView = null;
let miniView = null;
const state = createState();
const app = document.getElementById('app');
const pages = { title: titlePage, settings: settingsPage, counter: counterPage, prologue: prologuePage, mission01: mission01Page, 'mission01-after': prologuePage, mission02: mission02Page };
const titles = { title: 'タイトル', settings: '設定', counter: '開発基盤テスト', prologue: '序章 俺の金を返せ', mission01: 'MISSION 01', 'mission01-after': '個人の力の限界', mission02: 'MISSION 02' };
function applySettings() { document.documentElement.classList.toggle('large-text', state.settings.largeText); }
function mission01Unlocked(story) {
  return !!story && (story.route === 'mission01' || story.route === 'mission01-after' || story.route === 'mission02' || (story.scenarioId === 'prologue' && story.completed));
}
function render(route) {
  novelView?.dispose(); novelView = null;
  miniView?.dispose(); miniView = null;
  const storyRoutes = ['prologue','mission01','mission01-after','mission02'];
  if (storyRoutes.includes(route) && state.story?.route !== route) {
    const canOpenMission01 = route === 'mission01' && mission01Unlocked(state.story);
    if (!canOpenMission01) {
      const target = state.story?.route || 'title';
      navigate(target, true); route = target;
    }
  }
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
      if (miniView || !mission01Unlocked(state.story)) break;
      const index=normalizeMission(state.story.mission).results.length;
      const spec=rounds[index];
      if (!spec) break;
      app.innerHTML=layout(miniGamePage(spec,index),VERSION);
      document.getElementById('main-content').focus({preventScroll:true});
      window.scrollTo(0,0);
      miniView=mountMiniGame(app,spec,(actions,holdResult=false)=>{state.recordRound(spec.id,actions);if(!holdResult)render('mission01');});
      break;
    }
    case 'mini-next':
      if (miniView) render('mission01');
      break;
    case 'mini-cancel':
      if (miniView && window.confirm('このミニゲームを中断しますか？ 完了済みの結果は残ります。')) render('mission01');
      break;
    case 'mission-retry':
      if (window.confirm('ミッション1の結果をリセットして再挑戦しますか？') && state.retryMission()) render('mission01');
      break;
    case 'increment': {
      const message = state.increment();
      document.getElementById('count').textContent = String(state.counter);
      document.getElementById('counter-status').textContent = message;
      break;
    }
  }
});
app.addEventListener('change', event => {
  if (event.target.id !== 'large-text') return;
  state.setLargeText(event.target.checked);
  applySettings();
  document.getElementById('settings-status').textContent = state.errors.settings ? '設定を保存できませんでした。' : '設定を保存しました。';
});
startRouter(render);
