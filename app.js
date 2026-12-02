const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const symbols = {
  brand: '<path d="M5 12.5 10.3 18 20 7.4M4.5 6.7h8.1M4.5 17.9h2.1"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
  bookmark: '<path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4-6 4Z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  link: '<path d="M10 13.5a4 4 0 0 0 6 .4l3.3-3.3a4 4 0 0 0-5.7-5.7l-1.9 1.9M14 10.5a4 4 0 0 0-6-.4l-3.3 3.3a4 4 0 0 0 5.7 5.7l1.9-1.9"/>',
  'arrow-right': '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  'arrow-left': '<path d="M20 12H5m6-6-6 6 6 6"/>',
  'arrow-up-right': '<path d="M6 18 18 6M7 6h11v11"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  play: '<path d="m8 5 12 7-12 7V5Z"/>',
  file: '<path d="M13 3H6v18h12V8l-5-5Zm0 0v5h5M9 12h6m-6 4h6"/>',
  boxes: '<path d="m12 3 9 5v9l-9 5-9-5V8l9-5Zm0 10 9-5m-9 5-9-5m9 5v9M7.5 5.5l9 5"/>',
  message: '<path d="M20 15a3 3 0 0 1-3 3H9l-5 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v9Z"/><path d="M8 8h8m-8 4h6"/>',
  tag: '<path d="M20 12 12 20 3 11V4h7l10 8Z"/><circle cx="7.3" cy="8" r="1"/>',
  refresh: '<path d="M19 8a8 8 0 0 0-13-2L3 9m0-5v5h5m-3 7a8 8 0 0 0 13 2l3-3m0 5v-5h-5"/>',
  sort: '<path d="M4 7h16M7 12h10m-7 5h4"/>',
  sliders: '<path d="M4 7h6m4 0h6M4 12h10m4 0h2M4 17h3m4 0h9"/><circle cx="12" cy="7" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="9" cy="17" r="2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  chair: '<path d="M7 13 6 6a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2l-1 7m-7 0h9a2 2 0 0 1 2 2v1H6v-1c0-1 .5-2 1-2Zm5 3v4m-4 1 4-1 4 1M4 11h3m8 0h4"/>',
  clock: '<circle cx="12" cy="12" r="8.7"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m5 12 4 4 10-10"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2 2.5 3 5.5 3 9s-1 6.5-3 9c-2-2.5-3-5.5-3-9s1-6.5 3-9Z"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[name] ?? ''}</svg>`;
const fillIcons = () => $$('[data-icon]').forEach(node => { node.innerHTML = icon(node.dataset.icon); });
const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const amount = value => new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 2 }).format(value);
const count = value => value == null ? '—' : Number(value).toLocaleString('zh-CN');
const priceLabels = { listed: '页面标价', manual: '手动核验', deal: '促销线索', estimate: '参考价',
  historical: '历史价格', snippet: '搜索线索', comparison: '粉象券后价', comparison_clue: '粉象券后价 · 配置待核对',
  codex_coupon: '公开券后价', codex_reference: '参考报价 · 待核验' };
const reviewLabels = { independent: '站外使用反馈', video: '观众使用体验', discussion: '观众讨论', clue: '待核验口碑' };
const viewLabels = { workbench: '研究工作台', shortlist: '候选清单', sources: '数据来源' };
const preferences = ['久坐办公', '腰靠', '午休后仰', '坐垫支撑', '打游戏', '扶手', '透气', '静音', '便携', '续航'];
const defaults = { sort: 'match', condition: 'all', budget: '', height: '', weight: '', keywords: '',
  priorities: [], requireIndependent: false, requireKeywords: false, onlyAvailable: false, includeUnknown: false };
const checkboxPrefs = [['require-independent', 'requireIndependent'], ['require-keywords', 'requireKeywords'],
  ['only-available', 'onlyAvailable'], ['include-unknown', 'includeUnknown']];
const storage = {
  read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(`youju-${key}`)) ?? fallback; } catch { return fallback; }
  },
  write(key, value) { try { localStorage.setItem(`youju-${key}`, JSON.stringify(value)); } catch {} },
};
const state = {
  report: null, config: {}, ranked: [], rankRequest: null, job: null, prefs: { ...defaults, ...storage.read('prefs', {}) },
  view: Object.hasOwn(viewLabels, location.hash.slice(1)) ? location.hash.slice(1) : 'workbench',
  saved: new Set(), visible: 12, detail: null,
};
let toastTimer;
let rankTimer;

const publicReportMode = document.documentElement.hasAttribute('data-public-report');

async function request(url, { data, method = data === undefined ? 'GET' : 'POST', signal, raw = false } = {}) {
  if (publicReportMode) {
    const { requestReport } = await import('./report-preview.mjs');
    return requestReport(url, { data, method, signal });
  }
  const response = await fetch(url, { method, signal, headers: data === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: data === undefined ? undefined : JSON.stringify(data) });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `请求失败（${response.status}）`);
  }
  return raw ? response : response.json();
}

const endpoint = suffix => `/api/reports/${state.report.id}${suffix ? `/${suffix}` : ''}`;
const outside = (url, text, css = '') => `<a href="${escape(url)}" class="${css}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const jump = (model = {}) => {
  const url = new URL(state.report.video.url);
  if (model.page > 1) url.searchParams.set('p', model.page);
  if (model.time != null) url.searchParams.set('t', Math.floor(model.time));
  return url.href;
};

function timeLabel(seconds) {
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes).padStart(2, '0')}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

function toast(message) {
  const node = $('#toast');
  node.textContent = message;
  node.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { node.hidden = true; }, 3200);
}

function notice(message = '') {
  $('#notice').textContent = message;
  $('#notice').hidden = !message;
}

function updateSavedCount() {
  const badge = $('#saved-count');
  badge.textContent = state.saved.size;
  badge.hidden = !state.saved.size;
}

function changeView(next, scroll = true) {
  if (!Object.hasOwn(viewLabels, next)) return;
  state.view = next;
  if (location.hash.slice(1) !== next) history.replaceState(null, '', `#${next}`);
  $('#view-label').textContent = viewLabels[next];
  $('#intro').hidden = next !== 'workbench';
  $('#research-view').hidden = next !== 'workbench';
  $('#shortlist-view').hidden = next !== 'shortlist';
  $('#sources-view').hidden = next !== 'sources';
  $$('.nav-item').forEach(button => {
    const active = button.dataset.view === next;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  if (state.report) {
    if (next === 'sources') renderSources();
    else void applyRanking();
  }
  if (scroll) window.scrollTo({ top: 0, behavior: 'instant' });
}

function metric(title, value, detail, image, tone, action = false) {
  const tag = action ? 'button' : 'div';
  return `<${tag} class="surface metric"${action ? ' type="button" data-view="sources"' : ''}>
      <span class="tile-icon tile-${tone}">${icon(image)}</span>
      <span><span class="metric-label">${title}</span><span class="metric-value"><strong>${value}</strong>${detail ? `<small>${detail}</small>` : ''}</span></span>
      ${action ? `<span class="metric-arrow">${icon('arrow-up-right')}</span>` : ''}
    </${tag}>`;
}

function renderMetrics() {
  const { models, coverage } = state.report;
  const priced = models.filter(model => model.offers.some(offer => offer.kind !== 'historical')).length;
  $('#metrics').innerHTML = [
    metric('候选型号', count(models.length), '款', 'boxes', 'green'),
    metric('已采集评论', count(coverage?.total_captured), coverage?.page_reported_total == null ? '' : `/ ${count(coverage.page_reported_total)}`, 'message', 'blue', true),
    metric('有报价线索', count(priced), '款', 'tag', 'sand'),
  ].join('');
  $('#results-subtitle').textContent = `${state.report.video.title} · ${state.report.sample ? '已采集样本' : state.report.status}`;
}

function renderPrefs() {
  const prefs = state.prefs;
  for (const name of ['budget', 'height', 'weight', 'keywords', 'sort']) $(`#${name}`).value = prefs[name];
  for (const [id, name] of checkboxPrefs) {
    $(`#${id}`).checked = Boolean(prefs[name]);
  }
  $('#keywords-check').hidden = !prefs.keywords.trim();
  $('#priorities').innerHTML = preferences.map(value => `<button type="button" data-priority="${value}" aria-pressed="${prefs.priorities.includes(value)}">${value}</button>`).join('');
  $$('[data-budget]').forEach(button => button.classList.toggle('chosen', button.dataset.budget === String(prefs.budget)));
  $$('[data-condition]').forEach(button => {
    const active = button.dataset.condition === prefs.condition;
    button.classList.toggle('selected', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function setPrefs(values, { redraw = true } = {}) {
  state.prefs = { ...state.prefs, ...values };
  storage.write('prefs', state.prefs);
  state.visible = 12;
  if (redraw) renderPrefs();
  clearTimeout(rankTimer);
  rankTimer = setTimeout(() => { void applyRanking(); }, 130);
}

function effectivePrefs() {
  if (state.view === 'shortlist') {
    return { ...state.prefs, budget: '', requireIndependent: false, requireKeywords: false, onlyAvailable: false, includeUnknown: true };
  }
  return state.prefs;
}

async function applyRanking() {
  if (!state.report || state.view === 'sources') return;
  state.rankRequest?.abort();
  const controller = new AbortController();
  state.rankRequest = controller;
  $('#result-body').setAttribute('aria-busy', 'true');
  try {
    const data = await request(endpoint('rank'), { data: effectivePrefs(), signal: controller.signal });
    if (state.rankRequest !== controller || controller.signal.aborted) return;
    state.ranked = data.models;
    renderRows();
  } catch (error) {
    if (error.name !== 'AbortError') notice(error.message);
  } finally {
    if (state.rankRequest === controller) $('#result-body').setAttribute('aria-busy', 'false');
  }
}

function rowTemplate(model) {
  const quote = model.bestOffer ?? model.referenceOffer;
  const saved = state.saved.has(model.id);
  const primary = model.reviews.find(row => row.kind === 'independent') ?? model.reviews.find(row => row.kind === 'video')
    ?? model.reviews.find(row => row.kind === 'discussion') ?? model.reviews[0];
  const tags = [
    ...model.matches.slice(0, 2).map(tag => `<span class="tag">${escape(tag)}</span>`),
    ...model.conflicts.slice(0, 2).map(tag => `<span class="tag tag-warning">留意${escape(tag)}</span>`),
  ];
  if (!tags.length) {
    if (model.independentCount) tags.push(`<span class="tag">站外反馈 ${model.independentCount}</span>`);
    if (model.videoCount) tags.push(`<span class="tag tag-neutral">观众反馈 ${model.videoCount}</span>`);
    if (!tags.length && primary) tags.push(`<span class="tag tag-neutral">${reviewLabels[primary.kind] ?? '口碑'}${primary.variantUnclear ? ' · 版本待核对' : ''}</span>`);
  }
  if (model.stance && model.stance !== '推荐') {
    tags.push(`<span class="tag ${model.stance === '不推荐' ? 'tag-warning' : 'tag-neutral'}">${escape(model.stance)}</span>`);
  }
  if (model.fitCount) tags.push(`<span class="tag tag-neutral">相近体型反馈 ${model.fitCount}</span>`);
  const evidenceText = primary ? escape(primary.text) : '暂无关联反馈';
  return `<article class="candidate">
      <div class="model-title"><span class="tile-icon model-tile-${model.name.charCodeAt(0) % 4}">${icon(state.report.sample ? 'chair' : 'boxes')}</span><div>
          <button type="button" class="model-name" data-detail="${escape(model.id)}">${escape(model.name)}</button>
          ${model.time != null ? outside(jump(model), `${icon('clock')}视频 ${timeLabel(model.time)}`, 'model-locator') : `<span class="model-locator">${escape(model.origin)}</span>`}
      </div></div>
      <div class="model-summary"><p>${evidenceText}</p>${tags.length ? `<div class="tags">${tags.join('')}</div>` : ''}</div>
      <div class="quote-cell">${quote
        ? `<strong>¥${amount(quote.amount)}</strong><small>${escape(quote.platform)} · ${quote.condition === 'used' ? '二手 · ' : ''}${priceLabels[quote.kind] ?? '待核验'}</small>${quote.via === 'codex-price' && quote.variant ? `<small>${escape(quote.variant)}</small>` : ''}`
        : '<strong class="unpriced">价格待核验</strong>'}</div>
      <button type="button" class="icon-button${saved ? ' saved' : ''}" data-save="${escape(model.id)}"
        aria-label="${saved ? '移出' : '加入'}候选清单 · ${escape(model.name)}" aria-pressed="${saved}" title="${saved ? '移出' : '加入'}候选清单">${icon('bookmark')}</button>
    </article>`;
}

function empty(title, text, action = '') {
  return `<div class="empty"><span class="tile-icon tile-green">${icon('search')}</span><h3>${title}</h3><p>${text}</p>${action}</div>`;
}

function renderRows() {
  if (state.view === 'shortlist') {
    const models = state.ranked.filter(model => state.saved.has(model.id));
    $('#shortlist-subtitle').textContent = `${state.report.video.title} · 已收藏 ${models.length} 款`;
    const summary = $('#shortlist-summary');
    const priced = models.filter(model => model.bestOffer).length;
    const siteReviews = models.filter(model => model.independentCount).length;
    summary.textContent = `清单中 ${priced} 款有报价线索，${siteReviews} 款有站外使用反馈。逐条展开可核对适用配置及来源。`;
    summary.hidden = !models.length;
    $('#shortlist-body').innerHTML = models.length ? models.map(rowTemplate).join('')
      : empty('还没有收藏的型号', '在研究工作台点击型号旁的书签，集中对比后导出。');
    return;
  }
  if (state.view !== 'workbench') return;
  const models = state.ranked;
  const content = models.slice(0, state.visible).map(rowTemplate).join('');
  const condition = state.prefs.condition === 'all' ? '' : state.prefs.condition === 'used' ? '二手' : '全新';
  $('#result-body').innerHTML = content || empty(
    state.report.models.length ? '没有符合当前条件的型号' : '尚未识别到型号',
    state.report.models.length ? '可以调整预算、成色或反馈要求。' : '导入带时间戳的字幕，或手动补充品牌和型号。',
    state.report.models.length ? '<button type="button" class="button button-light" data-reset>清除筛选</button>' : '',
  );
  $('#result-count').innerHTML = `${count(models.length)} / ${count(state.report.models.length)} 款${condition ? ` · ${condition}` : ''}`
    + (models.length > state.visible ? ` <button type="button" class="text-button show-more" data-show-more>显示更多 ${icon('chevron-down')}</button>` : '');
}

function codexLabel(settings) {
  if (!settings?.model) return 'Codex';
  const model = settings.model === 'gpt-6-luna' ? 'GPT‑6 Luna' : settings.model;
  return [model, settings.reasoningEffort === 'high' ? '高' : settings.reasoningEffort].filter(Boolean).join(' · ');
}

function renderSources() {
  const { video, coverage, sourceNotes, lookup, reviewLookup, capturedAt, codex, siteCommentScreen } = state.report;
  const total = coverage?.page_reported_total;
  const gap = coverage?.gap_to_page_reported_total;
  const dateText = coverage?.capturedAt || capturedAt;
  $('#sources-body').innerHTML = `
    <article class="surface source-card"><header><span class="tile-icon tile-green">${icon('play')}</span><h3>推荐视频</h3></header>
      <p><strong>${escape(video.title)}</strong></p><p>${escape(video.author)} · ${escape(video.id)}${video.duration ? ` · ${timeLabel(video.duration)}` : ''}</p>
      ${state.report.purchaseTarget ? `<p>购买目标：${escape(state.report.purchaseTarget)}</p>` : ''}
      ${state.report.transcriptSegments ? `<p>读取到 ${count(state.report.transcriptSegments)} 条转写片段</p>` : ''}
      ${state.report.pictureSegments ? `<p>读取到 ${count(state.report.pictureSegments)} 帧带文字的画面</p>` : ''}
      ${codex ? `<p>${escape(codexLabel(codex))} 查看了 ${count(codex.frames?.length)} 帧画面，阅读了 ${count(codex.commentsRead)} 条评论。</p>` : ''}
      <div class="action-row">${outside(video.url, `${icon('arrow-up-right')}打开${video.platform === 'douyin' ? '抖音' : ' B 站'}视频`, 'button button-light')}</div>
    </article>
    <article class="surface source-card"><header><span class="tile-icon tile-blue">${icon('message')}</span><h3>评论覆盖</h3></header>
      <div class="coverage-numbers"><div><strong>${count(coverage?.top_level)}</strong><small>主评论</small></div><div><strong>${count(coverage?.replies)}</strong><small>楼中楼</small></div><div><strong>${count(total)}</strong><small>页面总数</small></div></div>
      <p>${escape(coverage?.method || '待采集')}${dateText ? ` · ${escape(dateText)}` : ''}</p>
      ${siteCommentScreen?.model ? `<p>${escape(siteCommentScreen.provider === 'codex'
        ? codexLabel(siteCommentScreen) : `历史筛选 · CC Switch · ${siteCommentScreen.model}`)}：已筛选 ${count(siteCommentScreen.read)}${siteCommentScreen.total != null ? ` / ${count(siteCommentScreen.total)}` : ''} 条，${count(siteCommentScreen.matched)} / ${count(siteCommentScreen.count)} 款本轮有入选反馈。</p>` : ''}
      ${siteCommentScreen?.issue ? `<p>${escape(siteCommentScreen.issue)}</p>` : ''}
      ${!siteCommentScreen && coverage?.total_captured ? `<p>可用 ${escape(codexLabel(state.config.codexSettings))} 筛选已采集的评论。</p>` : ''}
      ${gap != null && gap !== 0 ? `<p>与页面计数相差 ${count(Math.abs(gap))} 条。</p>` : ''}
      ${coverage?.top_level_end_marker ? `<p>${escape(coverage.top_level_end_marker)}${coverage.reply_counts_match_for_all_threads ? ' · 回复数已逐楼核对' : ''}</p>` : ''}
      ${coverage?.issue ? `<p>${escape(coverage.issue)}</p>` : ''}
      ${codex?.commentSummary?.map(row => `<details><summary>${escape(row.text)}</summary><ul>${row.evidence.map(item => `<li>${escape(item.text)}</li>`).join('')}</ul></details>`).join('') ?? ''}
      <div class="action-row">
        ${video.platform === 'douyin' ? '' : `<button type="button" class="button button-primary" data-browser${state.job ? ' disabled' : ''}>${icon('refresh')}用 Chrome 采集</button>`}
        <button type="button" class="button button-light" data-site-comments${state.job || !coverage?.total_captured || !state.report.models.length ? ' disabled' : ''}>${icon('message')}筛选站内评论</button>
        <button type="button" class="button button-light" data-import-comments>${icon('file')}导入评论</button>
        <a class="button button-light" href="${endpoint('comments')}" download>${icon('download')}评论 JSON</a>
      </div>
    </article>
    <article class="surface source-card"><header><span class="tile-icon tile-sand">${icon('globe')}</span><h3>站外评价</h3></header>
      <p>${reviewLookup?.provider === 'nichaos'
        ? escape(['历史查询', 'CC Switch', reviewLookup.provider, reviewLookup.model, reviewLookup.source].filter(Boolean).join(' · '))
        : `${escape(codexLabel(reviewLookup || state.config.codexSettings))} · 实时网页搜索`}</p>
      ${reviewLookup ? `<p>${escape(reviewLookup.at)} · 搜索 ${count(reviewLookup.count)} 款，${count(reviewLookup.matched)} 款有结果。</p>
        ${reviewLookup.searchCount != null ? `<p>Codex 执行了 ${count(reviewLookup.searchCount)} 次联网检索。</p>` : ''}
        ${reviewLookup.sourceCount != null ? `<p>${count(reviewLookup.sourceCount)} 个公开来源提交给 API 筛选。</p>` : ''}
        <p>${count(reviewLookup.verified)} 条匹配配置的原帖体验，${count(reviewLookup.discovered - reviewLookup.verified)} 条待核验线索。</p>` : ''}
      ${reviewLookup?.issue ? `<p>${escape(reviewLookup.issue)}</p>` : ''}
      ${reviewLookup?.failures?.length ? `<details><summary>查看未完成的查询</summary><ul>${reviewLookup.failures.map(row => `<li>${escape(row.name)}<br><small>${escape(row.message)}</small></li>`).join('')}</ul></details>` : ''}
      <div class="action-row"><button type="button" class="button button-light" data-reviews${state.job || !state.report.models.length ? ' disabled' : ''}>${icon('globe')}用 Codex 查站外评价</button></div>
    </article>
    <article class="surface source-card"><header><span class="tile-icon tile-sand">${icon('globe')}</span><h3>公开报价</h3></header>
      <p>${lookup ? `最近一次查询 ${escape([lookup.at, lookup.source, lookup.model && codexLabel(lookup)].filter(Boolean).join(' · '))}`
        : `${escape(codexLabel(state.config.codexSettings))} · 实时搜索`}</p>
      ${lookup ? `<p>查询 ${count(lookup.count)} 款，本轮${lookup.priced != null ? `返回 ${count(lookup.priced)} 条带金额报价、${count(lookup.discovered - lookup.priced)} 条商品链接` : `获取 ${count(lookup.discovered)} 条公开线索`}。</p>` : `<p>${state.report.sample ? `样本报价采集于 ${escape(capturedAt)}。` : '可在工作台发起公开查询。'}</p>`}
      <p>${escape(lookup?.issue || 'Codex 搜索新货和二手报价。来源摘要、配置或日期待核对的金额会标为参考报价。')}</p>
      ${lookup?.failures?.length ? `<details><summary>查看未完成的查询</summary><ul>${lookup.failures.map(row => `<li>${escape(row.name)} · ${escape(row.scope)}<br><small>${escape(row.message)}</small></li>`).join('')}</ul></details>` : ''}
      <div class="action-row"><button type="button" class="button button-light" data-prices${state.job || !state.report.models.length ? ' disabled' : ''}>${icon('tag')}用 Codex 查报价</button></div>
    </article>
    <article class="surface source-card"><header><span class="tile-icon tile-green">${icon('layers')}</span><h3>采集记录</h3></header>
      ${sourceNotes?.length ? `<ul>${sourceNotes.map(text => `<li>${escape(text)}</li>`).join('')}</ul>` : '<p>暂无额外采集记录。</p>'}
      ${codex?.unresolved?.length ? `<p>待核对的产品线索</p><ul>${codex.unresolved.map(text => `<li>${escape(text)}</li>`).join('')}</ul>` : ''}
    </article>`;
}

function reviewThread(thread, reviews) {
  if (!thread?.comments?.length) return '';
  const selectedIds = new Set(reviews.map(review => review.threadCommentId));
  const order = new Map(thread.comments.map((item, index) => [item.id, index + 1]));
  return `<details class="review-thread"><summary>展开楼层上下文 · ${count(thread.comments.length)} 条</summary>
    ${thread.repliesIncomplete ? '<p>此楼采集到的回复少于页面显示的数量。</p>' : ''}
    <ol>${thread.comments.map((item, index) => {
      const label = index ? (order.has(item.parentId) ? `回复第 ${order.get(item.parentId)} 条` : '回复') : '主评论';
      const selected = selectedIds.has(item.id);
      return `<li${selected ? ' class="review-thread-selected"' : ''}><small>${label}${item.uploader ? ' · UP 主' : ''}${selected ? ' · 入选' : ''}</small><p>${escape(item.text)}</p></li>`;
    }).join('')}</ol></details>`;
}

function renderReviewRows(reviews) {
  const groups = new Map();
  for (const review of reviews) {
    const thread = state.report.siteCommentThreads?.[review.threadId];
    const key = thread?.comments?.length ? String(review.threadId) : review;
    if (!groups.has(key)) groups.set(key, { thread, reviews: [] });
    groups.get(key).reviews.push(review);
  }
  return [...groups.values()].map(group => `<div class="evidence">
    ${group.reviews.map(review => `<div class="review-excerpt"><p>${escape(review.text)}</p>
      ${review.quote ? `<blockquote>${escape(review.quote)}</blockquote>` : ''}
      ${review.configuration ? `<p><small>来源配置 · ${escape(review.configuration)}</small></p>` : ''}
      ${review.note ? `<p><small>${escape(review.note)}</small></p>` : ''}
      <small><span class="evidence-label">${reviewLabels[review.kind] ?? '口碑'}${review.variantUnclear ? ' · 版本待核对' : ''}${review.evidence === 'snippet' ? ' · 仅见搜索摘要' : ''}</span>${outside(review.url, escape(review.source))}${review.via === 'codex-agent' ? ' · Codex Agent' : ''}${review.via === 'codex-site' ? ' · Codex 站内筛选' : ''}${review.via === 'codex' ? ' · Codex 搜索' : ''}${review.via === 'cc-switch' ? ' · 历史 nichaos 筛选' : ''}${review.at ? ` · ${escape(review.at)}` : ''}</small>
    </div>`).join('')}
    ${reviewThread(group.thread, group.reviews)}</div>`).join('');
}

function renderDetail(modelId) {
  const model = state.report.models.find(item => item.id === modelId);
  if (!model) return;
  state.detail = modelId;
  const dialog = $('#details');
  const selected = state.ranked.find(item => item.id === modelId);
  const reviewRows = renderReviewRows(model.reviews);
  const offerRows = model.offers.map(offer => `<div class="evidence">
    <div class="evidence-price"><span>${escape(offer.platform)} · ${offer.condition === 'used' ? '二手' : '全新'} <span class="evidence-label">${priceLabels[offer.kind] ?? '待核验'}</span></span><strong>¥${amount(offer.amount)}</strong></div>
    <p>${[offer.variant, offer.note].filter(Boolean).map(escape).join('。')}</p>
    ${offer.excerpt ? `<blockquote>${escape(offer.excerpt)}</blockquote>` : ''}
    <small>${[offer.at || (offer.observedAt ? `查价 ${offer.observedAt}` : ''), offer.via === 'codex-price' ? 'Codex' : ''].filter(Boolean).map(escape).join(' · ')} · ${outside(offer.url, '核对报价来源')}</small></div>`).join('');
  const listingRows = (model.listings ?? []).map(row => `<div class="evidence">
    <small>${escape(row.platform)} · ${row.condition === 'used' ? '二手' : '全新'} · 价格待核验</small>
    <p>${outside(row.url, escape(row.title))}</p>
  </div>`).join('');
  $('#detail-body').innerHTML = `
    <div class="dialog-heading"><div><p>${escape(model.origin)}${model.time == null ? '' : ` · ${timeLabel(model.time)}`}</p><h2>${escape(model.name)}</h2></div><button type="button" class="icon-button" data-close="details" aria-label="关闭">${icon('close')}</button></div>
    <div class="action-row">
      ${outside(jump(model), `${icon('play')}查看视频定位`, 'button button-light')}
      <button type="button" class="button button-light" data-prices="${escape(model.id)}"${state.job ? ' disabled' : ''}>${icon('tag')}用 Codex 查报价</button>
      <button type="button" class="button button-light" data-reviews="${escape(model.id)}"${state.job ? ' disabled' : ''}>${icon('globe')}用 Codex 查站外评价</button>
      <button type="button" class="button ${state.saved.has(model.id) ? 'button-light' : 'button-primary'}" data-save="${escape(model.id)}">${icon('bookmark')}${state.saved.has(model.id) ? '已收藏 · 点击移出' : '加入候选清单'}</button>
    </div>
    ${model.stance || model.configuration?.length || model.videoEvidence || model.modelEvidence ? `<section class="surface detail-section"><h3>视频证据</h3>
      ${model.stance ? `<p>${escape(model.stance)}</p>` : ''}
      ${model.configuration?.length ? `<p>${model.configuration.map(escape).join(' · ')}</p>` : ''}
      ${model.modelEvidence ? `<p><small>型号依据 · ${escape(model.modelEvidence.kind)}</small></p><blockquote>${escape(model.modelEvidence.quote || model.modelEvidence.text)}</blockquote>` : ''}
      ${model.videoEvidence ? `<p><small>${model.modelEvidence ? '定位片段' : '原报告字幕或转写'}</small></p><blockquote>${escape(model.videoEvidence)}</blockquote>` : ''}</section>` : ''}
    ${selected?.matches.length || selected?.conflicts.length || selected?.mentioned.length || selected?.fitCount ? `<section class="surface detail-section"><h3>与你的需求</h3><p>${[
      selected.matches.length ? `对应反馈支持：${selected.matches.join('、')}` : '',
      selected.conflicts.length ? `反馈需留意：${selected.conflicts.join('、')}` : '',
      selected.mentioned.length ? `证据中出现：${selected.mentioned.join('、')}` : '',
      selected.fitCount ? `找到 ${selected.fitCount} 条相近体型反馈` : '',
    ].filter(Boolean).map(escape).join(' ｜ ')}</p></section>` : ''}
    <section class="surface detail-section"><h3>使用反馈与讨论</h3>${reviewRows || '<p>暂无能关联到该型号的反馈或讨论。</p>'}</section>
    <section class="surface detail-section"><h3>已记录报价</h3>${offerRows || '<p>当前没有可核对的报价。</p>'}
      ${listingRows ? `<h3>可打开的商品页</h3>${listingRows}` : ''}
      <div class="action-row">${model.buyLinks.map(link => outside(link.url, `${escape(link.platform)} ${icon('arrow-up-right')}`, 'button button-light')).join('')}</div>
      <details class="offer-form"><summary>记录核验到的报价</summary><form id="offer-form" data-model="${escape(model.id)}">
        <div class="offer-fields"><label>平台<select name="platform"><option>京东</option><option>淘宝</option><option>天猫</option><option>闲鱼</option><option>其他</option></select></label>
          <label>成色<select name="condition"><option value="new">全新</option><option value="used">二手</option></select></label>
          <label>价格 / 元<input name="amount" type="number" step="0.01" min="0.01" required></label>
          <label class="wide">商品链接<input name="url" type="url" required maxlength="1200"></label>
          <label>适用配置<input name="variant" maxlength="100" placeholder="选填"></label>
          <label class="wide">报价备注<input name="note" maxlength="200" placeholder="运费、优惠条件或成色"></label></div>
        <p class="form-error" id="offer-error" hidden></p><div class="dialog-actions"><button type="submit" class="button button-primary">保存报价</button></div>
      </form></details>
    </section>`;
  if (!dialog.open) dialog.showModal();
}

function useReport(report, focusVideo = false) {
  state.report = report;
  state.ranked = [];
  state.visible = 12;
  storage.write('report', report.id);
  const url = new URL(location.href);
  if (report.id === 'sample') url.searchParams.delete('report');
  else url.searchParams.set('report', report.id);
  if (url.href !== location.href) history.replaceState(null, '', url.href);
  $('#purchase-target').value = report.purchaseTarget ?? '';
  state.saved = new Set(storage.read(`saved-${report.video.id}`, []).filter(id => report.models.some(model => model.id === id)));
  if (focusVideo || !$('#video').value) $('#video').value = report.video.url;
  updateSavedCount();
  renderMetrics();
  if (state.view === 'sources') renderSources();
  else void applyRanking();
}

function toggleSave(id) {
  if (state.saved.has(id)) {
    state.saved.delete(id);
    toast('已从候选清单移出');
  } else {
    state.saved.add(id);
    toast('已加入候选清单');
  }
  storage.write(`saved-${state.report.video.id}`, [...state.saved]);
  updateSavedCount();
  renderRows();
  if ($('#details').open) renderDetail(id);
}

function showJob(job) {
  const active = job?.state === 'running';
  state.job = active ? job : null;
  $('#job').hidden = !active;
  $('#prices').disabled = active || !state.report?.models.length;
  $('#site-comments').disabled = active || !state.report?.models.length || !state.report?.coverage?.total_captured;
  $('#reviews').disabled = active || !state.report?.models.length;
  $('#start-research').disabled = active || !state.config.codex;
  $('#sample').disabled = active;
  if (active) {
    $('#job-message').textContent = job.message;
    $('#job-progress').hidden = !job.progress;
    if (job.progress) { $('#job-progress').max = job.progress.total; $('#job-progress').value = job.progress.completed; }
  }
}

const wait = interval => new Promise(resolve => setTimeout(resolve, interval));

async function watchJob(job) {
  showJob(job);
  storage.write('job', job.id);
  let failures = 0;
  try {
    while (job.state === 'running') {
      await wait(850);
      try {
        job = await request(`/api/jobs/${job.id}`);
        failures = 0;
        showJob(job);
      } catch (error) {
        failures += 1;
        if (failures >= 3) throw error;
      }
    }
    if (job.state === 'done') {
      const report = await request(`/api/reports/${job.reportId}`);
      useReport(report, true);
      const lookupIssue = job.action === 'reviews' ? report.reviewLookup?.issue
        : job.action === 'prices' ? report.lookup?.issue
          : ['refresh', 'research'].includes(job.action) ? [report.reviewLookup?.issue, report.lookup?.issue].filter(Boolean).join(' ') : '';
      const screeningIssue = ['research', 'browser', 'import-comments', 'add-model', 'site-comments'].includes(job.action)
        ? report.siteCommentScreen?.issue : '';
      if (lookupIssue || screeningIssue) notice([screeningIssue, lookupIssue].filter(Boolean).join(' '));
      else if (report.status === '本轮评论覆盖较少') notice(report.sourceNotes.at(-1));
      else if (!report.models.length && report.sourceNotes.length) notice(report.sourceNotes[0]);
      else notice();
      toast(report.status);
    } else if (job.state === 'failed') notice(job.message);
    else toast(job.message);
  } catch (error) {
    notice(error.message);
  } finally {
    showJob(null);
    storage.write('job', null);
  }
}

async function beginJob(data) {
  if (state.job) return;
  notice();
  try {
    const job = await request('/api/jobs', { data });
    if (state.view !== 'workbench') changeView('workbench');
    if ($('#details').open) $('#details').close();
    await watchJob(job);
  } catch (error) {
    notice(error.message);
    toast(error.message);
  }
}

async function exportList() {
  if (!state.report) return;
  const selected = state.view === 'shortlist' ? [...state.saved] : [];
  if (state.view === 'shortlist' && !selected.length) return toast('候选清单还没有型号。');
  try {
    const response = await request(endpoint('export'), { data: { prefs: effectivePrefs(), selected }, raw: true });
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${state.report.video.id}-购买清单.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1800);
    toast('清单已导出');
  } catch (error) { toast(error.message); }
}

async function fileText(file, maxBytes) {
  if (!file) return '';
  if (file.size > maxBytes) throw new Error('文件超过允许大小。');
  return file.text();
}

$('#video-form').addEventListener('submit', async event => {
  event.preventDefault();
  try {
    const comments = $('#video-comments').files[0];
    await beginJob({ action: 'research', video: $('#video').value.trim(), models: $('#manual-models').value,
      purchaseTarget: $('#purchase-target').value.trim(),
      transcript: $('#transcript').value, ...(comments ? { comments: JSON.parse(await fileText(comments, 10000000)) } : {}),
      search: $('#auto-search').checked, transcribe: $('#auto-transcribe').checked, recognizeFrames: $('#auto-ocr').checked });
  } catch (error) { notice(error instanceof SyntaxError ? '评论文件不是有效的 JSON。' : error.message); }
});

$('#transcript-file').addEventListener('change', async event => {
  try {
    const file = event.target.files[0];
    if (file) {
      $('#transcript').value = await fileText(file, 700000);
      $('#transcript-file-label').textContent = file.name;
    }
  } catch (error) { toast(error.message); }
});

$('#video-comments').addEventListener('change', event => {
  $('#video-comments-label').textContent = event.target.files[0]?.name || '附带评论 JSON';
});

$('#comments-file').addEventListener('change', async event => {
  try {
    const file = event.target.files[0];
    if (!file) return;
    const packet = JSON.parse(await fileText(file, 10000000));
    await beginJob({ action: 'import-comments', reportId: state.report.id, comments: packet });
  } catch (error) { toast(error instanceof SyntaxError ? '评论文件不是有效的 JSON。' : error.message); }
  finally { event.target.value = ''; }
});

$('#model-form').addEventListener('submit', async event => {
  event.preventDefault();
  const errorNode = $('#model-error');
  const button = event.submitter;
  button.disabled = true;
  try {
    const name = $('#model-name').value;
    $('#model-dialog').close();
    await beginJob({ action: 'add-model', reportId: state.report.id, name });
  } catch (error) {
    errorNode.textContent = error.message;
    errorNode.hidden = false;
  } finally { button.disabled = false; }
});

$('#details').addEventListener('submit', async event => {
  if (event.target.id !== 'offer-form') return;
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  const modelId = event.target.dataset.model;
  const button = event.submitter;
  button.disabled = true;
  try {
    useReport(await request(endpoint('offers'), { data: { ...data, modelId } }));
    renderDetail(modelId);
    toast('报价已保存');
  } catch (error) {
    $('#offer-error').textContent = error.message;
    $('#offer-error').hidden = false;
  } finally { button.disabled = false; }
});

$('#prefs').addEventListener('submit', event => event.preventDefault());
for (const input of ['budget', 'height', 'weight', 'keywords']) {
  $(`#${input}`).addEventListener('input', event => {
    setPrefs({ [input]: event.target.validity.valid ? event.target.value : '' }, { redraw: false });
    if (input === 'budget') $$('[data-budget]').forEach(button => button.classList.toggle('chosen', button.dataset.budget === event.target.value));
    if (input === 'keywords') $('#keywords-check').hidden = !event.target.value.trim();
  });
}
for (const [id, name] of checkboxPrefs) {
  $(`#${id}`).addEventListener('change', event => setPrefs({ [name]: event.target.checked }, { redraw: false }));
}
$('#sort').addEventListener('change', event => setPrefs({ sort: event.target.value }, { redraw: false }));

$('#advanced-toggle').addEventListener('click', event => {
  const expanded = $('#advanced').hidden;
  $('#advanced').hidden = !expanded;
  event.currentTarget.setAttribute('aria-expanded', String(expanded));
});
$('#sample').addEventListener('click', async () => {
  try {
    useReport(await request('/api/reports/sample'), true);
    notice();
    toast('已载入工学椅样本');
  } catch (error) { notice(error.message); }
});
$('#cancel-job').addEventListener('click', async () => {
  if (state.job) await request(`/api/jobs/${state.job.id}`, { method: 'DELETE' }).catch(error => toast(error.message));
});
$('#export').addEventListener('click', exportList);
$('#prices').addEventListener('click', () => {
  if (state.report) void beginJob({ action: 'prices', reportId: state.report.id });
});
$('#reviews').addEventListener('click', () => {
  if (state.report) void beginJob({ action: 'reviews', reportId: state.report.id });
});
const screenComments = () => {
  if (state.report) void beginJob({ action: 'site-comments', reportId: state.report.id });
};
$('#site-comments').addEventListener('click', screenComments);
$('#reset-prefs').addEventListener('click', () => setPrefs(defaults));
$('#new-model').addEventListener('click', () => {
  if (!state.report) return;
  $('#model-name').value = '';
  $('#model-error').hidden = true;
  $('#model-dialog').showModal();
});
$('#details').addEventListener('close', () => { state.detail = null; });

document.addEventListener('click', event => {
  const control = event.target.closest('[data-view], [data-save], [data-detail], [data-close], [data-priority], [data-budget], [data-condition], [data-reset], [data-show-more], [data-import-comments], [data-browser], [data-prices], [data-reviews], [data-site-comments]');
  if (!control) return;
  const data = control.dataset;
  if (data.view) {
    event.preventDefault();
    changeView(data.view);
  } else if (data.close) $(`#${data.close}`).close();
  else if (data.priority) {
    const values = new Set(state.prefs.priorities);
    if (values.has(data.priority)) values.delete(data.priority);
    else values.add(data.priority);
    setPrefs({ priorities: [...values] });
    $(`[data-priority="${data.priority}"]`)?.focus();
  } else if (data.budget) setPrefs({ budget: String(state.prefs.budget) === data.budget ? '' : data.budget });
  else if (data.condition) setPrefs({ condition: data.condition });
  else if ('reset' in data) setPrefs(defaults);
  else if ('showMore' in data) { state.visible += 12; renderRows(); }
  else if (data.save) toggleSave(data.save);
  else if (data.detail) renderDetail(data.detail);
  else if ('importComments' in data) $('#comments-file').click();
  else if ('browser' in data) void beginJob({ action: 'browser', reportId: state.report.id });
  else if ('prices' in data) void beginJob({ action: 'prices', reportId: state.report.id, modelId: data.prices || undefined });
  else if ('reviews' in data) void beginJob({ action: 'reviews', reportId: state.report.id, modelId: data.reviews || undefined });
  else if ('siteComments' in data) screenComments();
});

window.addEventListener('hashchange', () => changeView(location.hash.slice(1) || 'workbench', false));

async function init() {
  fillIcons();
  renderPrefs();
  changeView(state.view, false);
  try {
    const initial = await request('/api/bootstrap');
    state.config = initial.config;
    $('#auto-transcribe').disabled = !state.config.transcribe;
    $('#auto-transcribe').checked = false;
    $('#auto-ocr').disabled = !state.config.codex;
    $('#auto-ocr').checked = state.config.codex;
    $('#codex-state').textContent = state.config.codex
      ? `研究模型 ${codexLabel(state.config.codexSettings)}` : '本机未找到 Codex CLI';
    $('#asr-state').textContent = '默认根据画面和作者资料识别型号。';
    const pageUrl = new URL(location.href);
    const linkedId = pageUrl.searchParams.get('report') ?? '';
    const linkedJob = pageUrl.searchParams.get('job') ?? '';
    if (linkedJob) {
      pageUrl.searchParams.delete('job');
      history.replaceState(null, '', pageUrl.href);
    }
    const savedId = /^[a-f0-9-]{36}$/.test(linkedId) ? linkedId : storage.read('report', 'sample');
    const report = savedId === 'sample' ? initial.report : await request(`/api/reports/${savedId}`).catch(() => initial.report);
    useReport(report, true);
    showJob(null);
    const jobId = /^[a-f0-9-]{36}$/.test(linkedJob) ? linkedJob : storage.read('job', null);
    if (jobId) {
      const job = await request(`/api/jobs/${jobId}`).catch(() => null);
      if (job) { changeView('workbench'); void watchJob(job); }
      else storage.write('job', null);
    }
  } catch (error) {
    $('#result-body').innerHTML = empty('暂时无法连接服务', escape(error.message));
    $('#result-body').setAttribute('aria-busy', 'false');
    notice(error.message);
  }
}
void init();
