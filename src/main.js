import {mission15Page} from './chapters/final/mission15/page.js?v=0.0.33';
import {mission14Page} from './chapters/chapter03/mission14/page.js?v=0.0.33';
import {mission13Page} from './chapters/chapter03/mission13/page.js?v=0.0.33';
import {mission12Page} from './chapters/chapter03/mission12/page.js?v=0.0.33';
import {mission11Page} from './chapters/chapter03/mission11/page.js?v=0.0.33';
import {mission10Page} from './chapters/chapter03/mission10/page.js?v=0.0.33';
import {playArcRace} from './components/arc-race.js?v=0.0.33';
import {mission09Page} from './chapters/chapter02/mission09/page.js?v=0.0.33';
import {mission08Page} from './chapters/chapter02/mission08/page.js?v=0.0.33';
import {mission07Page} from './chapters/chapter02/mission07/page.js?v=0.0.33';
import {mission06Page} from './chapters/chapter02/mission06/page.js?v=0.0.33';
import {showMiniHelp} from './components/minigame-help.js?v=0.0.33';
import {mission05Page} from './chapters/chapter02/mission05/page.js?v=0.0.33';
import {chaptersPage} from './components/chapters.js?v=0.0.33';
import {playCommand,playChapterUnlock} from './components/effects.js?v=0.0.33';
import {newlyUnlocked} from './data/story/chapters.js?v=0.0.33';
import {miniGamePage,mountMiniGame,miniResultPage} from './components/minigame.js?v=0.0.33';
import {rounds} from './data/minigames/mission01.js?v=0.0.33';
import { mountNovel } from './components/novel.js?v=0.0.33';
import { createState,replayUnlocked } from './core/state.js?v=0.0.33';
import { startRouter, navigate } from './core/router.js?v=0.0.33';
import { layout } from './components/layout.js?v=0.0.33';
import { titlePage } from './pages/title.js?v=0.0.33';
import { settingsPage } from './pages/settings.js?v=0.0.33';
import { counterPage } from './pages/counter.js?v=0.0.33';
import { prologuePage } from './chapters/prologue/page.js?v=0.0.33';
import { mission01Page } from './chapters/chapter01/mission01/page.js?v=0.0.33';
import { mission02Page } from './chapters/chapter01/mission02/page.js?v=0.0.33';
import { mission03Page,introStory } from './chapters/chapter01/mission03/page.js?v=0.0.33';
import { minigamesPage } from './pages/minigames.js?v=0.0.33';
import {mission04Page} from './chapters/chapter01/mission04/page.js?v=0.0.33';
const VERSION = '0.0.33';
let novelView = null;
let miniView = null;
let effectDispose=null;
let pendingChapter=null;
const state = createState();
const app = document.getElementById('app');
const pages = { title: titlePage, settings: settingsPage, counter: counterPage, prologue: prologuePage, mission01: mission01Page, 'mission01-after': prologuePage, mission02: mission02Page, mission03:mission03Page, mission04:mission04Page, mission05:mission05Page, mission06:mission06Page, mission07:mission07Page, mission08:mission08Page, mission09:mission09Page, mission10:mission10Page, mission11:mission11Page, mission12:mission12Page, mission13:mission13Page, mission14:mission14Page, mission15:mission15Page, minigames:minigamesPage, chapters:chaptersPage };
const titles = { title: 'タイトル', settings: '設定', counter: '開発基盤テスト', prologue: '序章 俺の金を返せ', mission01: 'MISSION 01', 'mission01-after': '個人の力の限界', mission02: 'MISSION 02', mission03:'MISSION 03', mission04:'MISSION 04', mission05:'MISSION 05', mission06:'MISSION 06', mission07:'MISSION 07', mission08:'MISSION 08', mission09:'MISSION 09', mission10:'MISSION 10', mission11:'MISSION 11', mission12:'MISSION 12', mission13:'MISSION 13', mission14:'MISSION 14', mission15:'MISSION 15', minigames:'ミニゲーム', chapters:'物語の目次' };
function applySettings() { document.documentElement.classList.toggle('large-text', state.settings.largeText); }
let displayedRoute='title';
let pendingMiniResult=null;
function showMiniResult(spec,result){
  miniView?.dispose();miniView=null;pendingMiniResult=null;
  app.innerHTML=layout(miniResultPage(spec,result,state.errors.story||state.errors.records),VERSION);
  document.getElementById('main-content').focus({preventScroll:true});window.scrollTo(0,0);
}
// 本編の章境界を通過するすべての遷移で利用する。
function enterStoryRoute(advance,route){const before=state.story;if(!advance())return;pendingChapter=newlyUnlocked(before,state.story);navigate(route);}
function render(route) {
  effectDispose?.();effectDispose=null;
  novelView?.dispose(); novelView = null;
  miniView?.dispose(); miniView = null; pendingMiniResult=null;
  const storyRoutes = ['prologue','mission01','mission01-after','mission02','mission03','mission04','mission05','mission06','mission07','mission08','mission09','mission10','mission11','mission12','mission13','mission14','mission15'];
  if ((storyRoutes.includes(route) && state.story?.route !== route) || (route==='minigames'&&!replayUnlocked(state.story))) {
    const target = state.story?.route || 'title';
    navigate(target, true); route = target;
  }
  displayedRoute=route;
  applySettings();
  app.innerHTML = layout(pages[route](state), VERSION);
  if (route === 'prologue' || route === 'mission01-after') novelView = mountNovel(app, state.story);
  if(route==='mission03'&&state.story.project?.phase==='intro') novelView=mountNovel(app,introStory(state.story));
  document.title = `打倒JRA | ${titles[route]}`;
  document.getElementById('main-content').focus({ preventScroll: true });
  window.scrollTo(0, 0);
  if(pendingChapter){const chapter=pendingChapter;pendingChapter=null;effectDispose=playChapterUnlock(app,state.story,chapter,()=>{effectDispose=null;document.getElementById('main-content')?.focus({preventScroll:true});});}
}
app.addEventListener('click', event => {
  if(effectDispose)return;
  const button = event.target.closest('button[data-action]');
  if (!button || button.disabled) return;
  switch (button.dataset.action) {
    case 'start':
      if ((state.story || state.errors.story) && !window.confirm('ストーリーを最初から始めますか？ 現在のストーリー保存データは上書きされます。')) return;
      state.start(); navigate('prologue'); break;
    case 'continue': if (state.story) navigate(state.story.route); break;
    case 'novel-next':
      if(displayedRoute==='mission03'){if(novelView&&!novelView.revealIfTyping()&&state.advanceProjectIntro())render('mission03');break;}
      if (!state.story || state.story.completed || !novelView) break;
      if (!novelView.revealIfTyping()) { state.advanceNovel(); render(state.story.route); }
      break;
    case 'novel-skip':
      if(displayedRoute==='mission03'){if(window.confirm('このストーリーを最後までスキップしますか？')&&state.advanceProjectIntro(true))render('mission03');break;}
      if (state.story && !state.story.completed && window.confirm('このストーリーを最後までスキップしますか？')) { state.skipNovel(); render(state.story.route); }
      break;
    case 'mission-enter': enterStoryRoute(()=>state.enterMission(),'mission01');break;
    case 'mission-aftermath':
      enterStoryRoute(()=>state.enterAftermath(),'mission01-after');
      break;
    case 'mission02-enter':
      enterStoryRoute(()=>state.enterMission02(),'mission02');
      break;
    case 'mini-start': {
      const replay=displayedRoute==='minigames';
      if (miniView || !(replay?replayUnlocked(state.story):state.story?.route==='mission01'&&displayedRoute==='mission01')) break;
      const index=rounds.findIndex(r=>r.id===button.dataset.game);
      const spec=rounds[index];
      if (!spec) break;
      effectDispose=showMiniHelp(app,spec,()=>{
      effectDispose=null;
      app.innerHTML=layout(miniGamePage(spec,index),VERSION);
      document.getElementById('main-content').focus({preventScroll:true});
      window.scrollTo(0,0);
      miniView=mountMiniGame(app,spec,(actions,holdResult=false)=>{
        const saved=replay?state.recordReplay(spec.id,actions):state.recordRound(spec.id,actions);
        if(!saved){render(displayedRoute);return;}
        const result=state.lastMiniResult;
        if(holdResult)pendingMiniResult={spec,result};else showMiniResult(spec,result);
      });
      },()=>{effectDispose=null;});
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
      if(state.campaign(button.dataset.command))effectDispose=playCommand(app,'election',button.dataset.command,()=>{effectDispose=null;render('mission02');});break;
    case 'election-count':
      if(state.countElection())render('mission02');break;
    case 'election-retry':
      if(state.retryElection())render('mission02');break;
    case 'mission03-enter':
      enterStoryRoute(()=>state.enterMission03(),'mission03');break;
    case 'project-start': if(state.startProject())render('mission03');break;
    case 'project-act': if(state.projectAct(button.dataset.command))effectDispose=playCommand(app,'project',button.dataset.command,()=>{effectDispose=null;render('mission03');});break;
    case 'project-submit': if(state.submitProject())render('mission03');break;
    case 'project-retry': if(state.retryProject())render('mission03');break;
    case 'mission04-enter': enterStoryRoute(()=>state.enterMission04(),'mission04');break;
    case 'build-act': if(state.buildAct(button.dataset.command))effectDispose=playCommand(app,'construction',button.dataset.command,()=>{effectDispose=null;render('mission04');});break;
    case 'build-retry': if(window.confirm('建設計画だけを最初からやり直しますか？')&&state.retryConstruction())render('mission04');break;
    case 'mission05-enter': enterStoryRoute(()=>state.enterMission05(),'mission05');break;
    case 'ops-act': if(state.operationsAct(button.dataset.command))effectDispose=playCommand(app,'operations',button.dataset.command,()=>{effectDispose=null;render('mission05');});break;
    case 'ops-retry': if(window.confirm('レース誘致計画だけをやり直しますか？')&&state.retryOperations())render('mission05');break;
    case 'mission06-enter': enterStoryRoute(()=>state.enterMission06(),'mission06');break;
    case 'season-act': if(state.seasonAct(button.dataset.command))effectDispose=playCommand(app,'season',button.dataset.command,()=>{effectDispose=null;render('mission06');});break;
    case 'season-retry': if(window.confirm('今期の経営計画だけを最初からやり直しますか？')&&state.retrySeason())render('mission06');break;
    case 'mission07-enter': enterStoryRoute(()=>state.enterMission07(),'mission07');break;
    case 'world-prize': if(state.worldAct(button.dataset.command))render('mission07');break;
    case 'world-act': if(state.worldAct(button.dataset.command))effectDispose=playCommand(app,'international',button.dataset.command,()=>{effectDispose=null;render('mission07');});break;
    case 'world-retry': if(window.confirm('今期の国際競走計画だけをやり直しますか？')&&state.retryInternational())render('mission07');break;
    case 'mission08-enter': enterStoryRoute(()=>state.enterMission08(),'mission08');break;
    case 'training-select': if(state.chooseTrainingHorse(button.dataset.command,document.getElementById('horse-name')?.value??''))render('mission08');else document.getElementById('horse-name-error').textContent='馬名は16文字以内で入力してください。';break;
    case 'training-act': if(state.trainingAct(button.dataset.command))effectDispose=playCommand(app,'training',button.dataset.command,()=>{effectDispose=null;render('mission08');});break;
    case 'training-retry': if(window.confirm('育成計画だけを最初からやり直しますか？')&&state.retryTraining())render('mission08');break;
    case 'mission09-enter': enterStoryRoute(()=>state.enterMission09(),'mission09');break;
    case 'arc-choice': if(state.arcChoose(button.dataset.type,button.dataset.command)){const y=window.scrollY;render('mission09');window.scrollTo(0,y);app.querySelector(`[data-action="arc-choice"][data-command="${button.dataset.command}"]`)?.focus({preventScroll:true});}break;
    case 'arc-act': if(state.arcAct(button.dataset.command))effectDispose=playCommand(app,'arc',button.dataset.command,()=>{effectDispose=null;render('mission09');});break;
    case 'arc-race': if(!state.arcAct('arc-race'))break;effectDispose=playArcRace(app,state.story.arc.result,state.story.training.name,()=>{effectDispose=null;render('mission09');});break;
    case 'arc-replay': if(state.story?.route==='mission09'&&state.story.arc?.result)effectDispose=playArcRace(app,state.story.arc.result,state.story.training.name,()=>{effectDispose=null;render('mission09');});break;
    case 'arc-retry': if(window.confirm('遠征計画だけを最初からやり直しますか？')&&state.retryArc())render('mission09');break;
    case 'mission10-enter': enterStoryRoute(()=>state.enterMission10(),'mission10');break;
    case 'crisis-act': if(state.crisisAct(button.dataset.command))effectDispose=playCommand(app,'crisis',button.dataset.command,()=>{effectDispose=null;render('mission10');});break;
    case 'crisis-retry': if(window.confirm('経営再建計画だけをやり直しますか？')&&state.retryCrisis())render('mission10');break;
    case 'mission11-enter': enterStoryRoute(()=>state.enterMission11(),'mission11');break;
    case 'eco-act': if(state.ecosystemAct(button.dataset.command))effectDispose=playCommand(app,'ecosystem',button.dataset.command,()=>{effectDispose=null;render('mission11');});break;
    case 'eco-retry': if(window.confirm('競馬経済圏の計画だけをやり直しますか？')&&state.retryEcosystem())render('mission11');break;
    case 'mission12-enter': enterStoryRoute(()=>state.enterMission12(),'mission12');break;
    case 'alliance-act': if(state.allianceAct(button.dataset.command))effectDispose=playCommand(app,'alliance',button.dataset.command,()=>{effectDispose=null;render('mission12');});break;
    case 'alliance-retry': if(window.confirm('全国連携の計画だけをやり直しますか？')&&state.retryAlliance())render('mission12');break;
    case 'mission13-enter': enterStoryRoute(()=>state.enterMission13(),'mission13');break;
    case 'returns-choice': {
      const key=button.dataset.key,value=key==='rate'?Number(button.dataset.value):button.dataset.value==='true';
      if(state.returnsChoose(key,value)){const y=window.scrollY;render('mission13');window.scrollTo(0,y);app.querySelector(`[data-action="returns-choice"][data-key="${key}"][data-value="${key==='rate'?value:!value}"]`)?.focus({preventScroll:true});}break;
    }
    case 'returns-act': if(state.returnsAct(button.dataset.command))effectDispose=playCommand(app,'returns',button.dataset.command,()=>{effectDispose=null;render('mission13');});break;
    case 'returns-retry': if(window.confirm('還元計画だけをやり直しますか？')&&state.retryReturns())render('mission13');break;
    case 'mission14-enter': enterStoryRoute(()=>state.enterMission14(),'mission14');break;
    case 'dominance-act': if(state.dominanceAct(button.dataset.command))effectDispose=playCommand(app,'dominance',button.dataset.command,()=>{effectDispose=null;render('mission14');});break;
    case 'dominance-retry': if(window.confirm('今回の経営計画だけをやり直しますか？')&&state.retryDominance())render('mission14');break;
    case 'finale-act': if(state.finaleAct(button.dataset.command))effectDispose=playCommand(app,'finale',button.dataset.command,()=>{effectDispose=null;render('mission15');});break;
    case 'finale-retry': if(window.confirm('最終ミッションだけをやり直しますか？')&&state.retryFinale())render('mission15');break;
    case 'ending-next': if(state.nextEnding())render('mission15');break;
    case 'ending-replay': if(state.replayEnding())render('mission15');break;
    case 'mission15-enter': enterStoryRoute(()=>state.enterMission15(),'mission15');break;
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
