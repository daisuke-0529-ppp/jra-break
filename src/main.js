import {miniGamePage,mountMiniGame} from './components/minigame.js';
import {rounds} from './data/minigames/mission01.js';
import {normalizeMission} from './core/mission-progress.js';
import { mountNovel } from './components/novel.js';
import { createState } from './core/state.js';
import { startRouter, navigate } from './core/router.js';
import { layout } from './components/layout.js';
import { titlePage } from './pages/title.js';
import { settingsPage } from './pages/settings.js';
import { counterPage } from './pages/counter.js';
import { prologuePage } from './chapters/prologue/page.js';
import { mission01Page } from './chapters/chapter01/mission01/page.js';
const VERSION = '0.0.9';
let novelView = null;
let miniView = null;
const state = createState();
const app = document.getElementById('app');
const pages = { title: titlePage, settings: settingsPage, counter: counterPage, prologue: prologuePage, mission01: mission01Page };
const titles = { title: 'タイトル', settings: '設定', counter: '開発基盤テスト', prologue: '序章 俺の金を返せ', mission01: 'MISSION 01' };
function applySettings() { document.documentElement.classList.toggle('large-text', state.settings.largeText); }
function render(route) {
  novelView?.dispose(); novelView = null;
  miniView?.dispose(); miniView = null;
  if (route === 'prologue' && !state.story) { navigate('title', true); route = 'title'; }
  if (route === 'mission01' && (!state.story?.completed || state.story.route !== 'mission01')) { navigate('title', true); route = 'title'; }
  applySettings();
  app.innerHTML = layout(pages[route](state), VERSION);
  if (route === 'prologue') novelView = mountNovel(app, state.story);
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
      if (!novelView.revealIfTyping()) { state.advanceNovel(); render('prologue'); }
      break;
    case 'novel-skip':
      if (state.story && !state.story.completed && window.confirm('このストーリーを最後までスキップしますか？')) { state.skipNovel(); render('prologue'); }
      break;
    case 'mission-enter':
      if (state.enterMission()) navigate('mission01');
      break;
    case 'mini-start': {
      if (miniView || state.story?.route !== 'mission01') break;
      const index=normalizeMission(state.story.mission).results.length;
      const spec=rounds[index];
      if (!spec) break;
      app.innerHTML=layout(miniGamePage(spec,index),VERSION);
      document.getElementById('main-content').focus({preventScroll:true});
      window.scrollTo(0,0);
      miniView=mountMiniGame(app,spec,actions=>{state.recordRound(spec.id,actions);render('mission01');});
      break;
    }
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
