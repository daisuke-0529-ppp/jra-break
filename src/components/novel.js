import { storyPosition } from '../core/novel.js?v=0.0.34';
// シナリオデータをHTMLとして実行しない。文字列は必ずエスケープ。
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const asset = path => typeof path === 'string' && /^\.\/assets\/[\w./-]+$/.test(path) && !path.includes('..') ? escape(path) : '';
const visualTypes = new Set(['race','hope','wallet','bank','facilities','realization','anger','promise','title']);
const effects = new Set(['enter','pop','drop','shake']);
const themes = new Set(['day','evening','resolve']);
const saveMessage = state => state.errors.story ? '自動保存できませんでした。ブラウザの設定をご確認ください。' : '進行状況は自動保存されます。';
// Shared visual stage: classic pop artwork, also used by the new prologue reader.
export function renderNovelStage(scene) {
  const background = asset(scene.backgroundImage), character = asset(scene.character?.image);
  const visual = scene.visual;
  const visualType = visualTypes.has(visual?.type) ? visual.type : 'default';
  const effect = effects.has(scene.effect) ? scene.effect : 'enter';
  return `<div class="novel-stage scene-${themes.has(scene.background) ? scene.background : 'day'} visual-${visualType} effect-${effect}">
      ${background ? `<img class="novel-background" src="${background}" alt="">` : ''}
      <span class="novel-location">${escape(scene.location)}</span>
      <div class="novel-visual ${character ? 'has-character' : ''}">
        ${character ? `<img class="novel-character" src="${character}" alt="${escape(scene.character?.alt)}">` : ''}
        ${visual ? `<div class="visual-prop" aria-hidden="true">${visual.icon ? `<span class="visual-icon">${escape(visual.icon)}</span>` : ''}<strong class="visual-label">${escape(visual.label)}</strong></div>` : (!character ? `<div class="novel-stage-caption">${escape(scene.stageCaption || scene.location || '')}</div>` : '')}
      </div>
    </div>`;
}
export function novelPage(state) {
  const { scenario, scene, index, total } = storyPosition(state.story);
  if (state.story.completed) return `<section class="novel-page"><div class="novel-heading"><p class="section-label">${escape(scenario.chapter)}</p><h1>${escape(scenario.title)}</h1></div><div class="novel-complete"><p class="complete-label">STORY CLEAR</p><h2>${escape(scenario.id === 'prologue' ? scenario.chapter : scenario.title)} クリア！</h2><p>物語は、ここから始まる。</p><div class="next-mission"><span>次のミッション ${escape(scenario.nextMission?.number)}</span><strong>${escape(scenario.nextMission?.title)}</strong><p>${escape(scenario.nextMission?.description || 'いよいよ最初のミッションへ。')}</p></div></div><button type="button" class="menu-button primary" data-action="${escape(scenario.nextMission?.action || 'mission-enter')}"><span>ミッションへ進む</span><span aria-hidden="true">›</span></button><p class="save-note" role="status">${saveMessage(state)}</p><a class="menu-button secondary" href="#/title"><span>タイトルに戻る</span><span aria-hidden="true">›</span></a></section>`;
  return `<section class="novel-page" aria-label="ストーリー">
    <div class="novel-heading"><div><p class="section-label">${escape(scenario.chapter)}</p><h1>${escape(scenario.title)}</h1></div><button type="button" class="novel-skip" data-action="novel-skip">スキップ</button></div>
    <div class="novel-progress"><span>ストーリー</span><progress value="${index+1}" max="${total}" aria-label="ストーリー進行"></progress><span>${index+1} / ${total}</span></div>
    ${renderNovelStage(scene)}
    <div class="novel-dialogue"><span class="novel-speaker">${escape(scene.speaker || 'ナレーション')}</span>
      <button type="button" class="novel-text-button" data-action="novel-next" aria-label="セリフを表示・次へ進む" aria-describedby="novel-full-text"><span id="novel-text" aria-hidden="true"><span id="novel-visible">${escape(scene.text)}</span><span id="novel-pending" class="novel-pending"></span></span><span class="novel-sr" id="novel-full-text">${escape(scene.text)}</span></button>
      <div class="novel-dialogue-footer"><span id="novel-hint">タップで次へ</span><span aria-hidden="true">▼</span></div>
    </div>
    <button type="button" class="menu-button primary novel-next" data-action="novel-next"><span id="novel-next-label">次へ</span><span aria-hidden="true">›</span></button>
    <p class="save-note" role="status">${saveMessage(state)}</p>
    <a class="novel-home" href="#/title">タイトルに戻る</a>
  </section>`;
}
// 画面にマウントされている間だけ文字送りを行う。画面遷移時に必ず破棄する。
export function mountNovel(root, story) {
  if (story.completed) return null;
  const text = root.querySelector('#novel-visible');
  const pending = root.querySelector('#novel-pending');
  const hint = root.querySelector('#novel-hint');
  const label = root.querySelector('#novel-next-label');
  const { scene } = storyPosition(story);
  const chars = Array.from(scene.text);
  let shown = 0, timer = null, disposed = false;
  const showAll = () => {
    if (timer !== null) clearInterval(timer);
    timer = null;
    shown = chars.length;
    if (disposed) return;
    text.textContent = scene.text; pending.textContent = '';
    hint.textContent = 'タップで次へ';
    label.textContent = '次へ';
  };
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !chars.length) showAll();
  else {
    text.textContent = ''; pending.textContent = scene.text;
    hint.textContent = 'タップで全文表示'; label.textContent = '全文表示';
    timer = setInterval(() => {
      shown = Math.min(shown + 1, chars.length);
      text.textContent = chars.slice(0, shown).join('');
      pending.textContent = chars.slice(shown).join('');
      if (shown === chars.length) showAll();
    }, 32);
  }
  return {
    // 文字送り中の1回目の操作は全文表示、2回目は次の場面へ。
    revealIfTyping() { if (shown >= chars.length) return false; showAll(); return true; },
    dispose() { disposed = true; if (timer !== null) clearInterval(timer); timer = null; },
  };
}
