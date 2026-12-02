export const PRICE_LABELS = {
  listed: '页面标价', manual: '手动核验', deal: '促销线索', estimate: '参考价',
  historical: '历史价格', snippet: '搜索线索', comparison: '粉象券后价', comparison_clue: '粉象券后价 · 配置待核对',
  codex_coupon: '公开券后价', codex_reference: '参考报价 · 待核验',
};
export const REVIEW_LABELS = {
  independent: '站外使用反馈', video: '观众使用体验', discussion: '观众讨论', clue: '待核验口碑',
};

export function clean(value, limit = 1000) {
  return typeof value === 'string' ? value.trim().slice(0, limit) : '';
}

export function safeUrl(input) {
  try {
    const url = new URL(input);
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : '';
  } catch {
    return '';
  }
}

export function normalize(input) {
  return String(input ?? '').normalize('NFKC').toLowerCase().replace(/[\s\-_.·：:（）()]/gu, '')
    .replace(/第一代|第1代/g, '一代').replace(/第二代|第2代|2代/g, '二代').replace(/第五代|第5代|5代/g, '五代');
}

export function matchName(text, name) {
  const body = normalize(text);
  const needle = normalize(name);
  if (!needle) return false;
  const found = body.indexOf(needle);
  if (found < 0) return false;
  const suffix = body.slice(found + needle.length);
  if (/^[a-z0-9+]$/i.test(needle.at(-1)) && /^(?:pro|max|ultra|plus|[+]|\d|[txs](?:$|[^a-z])|[二三四五六一]代)/i.test(suffix)) return false;
  return true;
}

export function recentQuote(date, asOf) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const observed = new Date(`${date}T00:00:00Z`);
  if (!Number.isFinite(observed.getTime()) || observed.toISOString().slice(0, 10) !== date) return false;
  const age = Date.parse(`${asOf}T00:00:00Z`) - observed.getTime();
  return age >= 0 && age <= 3 * 86400000;
}

export function rankModels(models, prefs = {}) {
  const budget = Number(prefs.budget);
  const hasBudget = Number.isFinite(budget) && budget > 0;
  const condition = ['new', 'used'].includes(prefs.condition) ? prefs.condition : 'all';
  const priorities = Array.isArray(prefs.priorities) ? prefs.priorities.map(x => clean(x, 35)).filter(Boolean).slice(0, 12) : [];
  const keywords = clean(prefs.keywords, 200).split(/[\s，、,；;]+/).filter(Boolean).slice(0, 12);
  const sort = ['match', 'price', 'time'].includes(prefs.sort) ? prefs.sort : 'match';
  const height = Number(prefs.height);
  const weight = Number(prefs.weight);
  const wantsHeight = height >= 60 && height <= 240;
  const wantsWeight = weight >= 20 && weight <= 300;
  const asOf = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format();
  const ranked = models.map(model => {
    const offers = (model.offers ?? []).filter(o => o.amount > 0 && (condition === 'all' || o.condition === condition))
      .sort((left, right) => left.amount - right.amount);
    const current = offers.filter(o => !['historical', 'comparison_clue', 'codex_reference'].includes(o.kind)
      && ((o.kind !== 'comparison' && o.via !== 'codex-price') || recentQuote(o.at, asOf)));
    const affordable = current.filter(o => !hasBudget || o.amount <= budget);
    const best = affordable[0] ?? current[0] ?? null;
    const reference = best ? null : offers.find(offer => ['comparison_clue', 'codex_reference'].includes(offer.kind))
      ?? offers.find(offer => offer.via === 'codex-price' && offer.kind !== 'historical')
      ?? offers.find(offer => offer.via === 'codex-price' && offer.kind === 'historical') ?? null;
    const referenceOffer = reference && ['listed', 'codex_coupon'].includes(reference.kind)
      ? { ...reference, kind: 'codex_reference' } : reference;
    const reviews = model.reviews ?? [];
    const supporting = reviews.filter(r => r.kind !== 'clue' && r.kind !== 'discussion');
    const positives = new Set(supporting.flatMap(r => r.positives ?? []));
    const cautions = new Set(supporting.flatMap(r => r.cautions ?? []));
    const evidenceText = normalize([model.name, ...(model.configuration ?? []), ...reviews.map(r => r.text), ...offers.map(o => o.variant)].join(' '));
    const matches = priorities.filter(tag => positives.has(tag));
    const conflicts = priorities.filter(tag => cautions.has(tag));
    const mentioned = keywords.filter(keyword => evidenceText.includes(normalize(keyword)));
    const independentCount = reviews.filter(r => r.kind === 'independent').length;
    const videoCount = reviews.filter(r => r.kind === 'video').length;
    const fitCount = supporting.filter(review => {
      if (!wantsHeight && !wantsWeight) return false;
      const heights = [...review.text.matchAll(/(?:身高\s*)?(\d{2,3})\s*(?:cm|厘米)/gi)].map(match => Number(match[1]));
      const weights = [...review.text.matchAll(/(\d{2,3}(?:\.\d+)?)\s*(kg|公斤|斤)/gi)]
        .map(match => Number(match[1]) / (match[2] === '斤' ? 2 : 1));
      const comparables = [wantsHeight && heights.length ? heights.some(value => Math.abs(value - height) <= 6) : null,
        wantsWeight && weights.length ? weights.some(value => Math.abs(value - weight) <= 9) : null].filter(value => value !== null);
      return comparables.length > 0 && comparables.every(Boolean);
    }).length;
    const score = matches.length * 9 - conflicts.length * 7 + mentioned.length * 3
      + Math.min(independentCount * 3 + videoCount * 2, 10) + (best ? 5 : 0)
      + (best && ['listed', 'manual'].includes(best.kind) ? 3 : 0) + (hasBudget && affordable.length ? 4 : 0) + Math.min(3, fitCount);
    const verdict = best ? (hasBudget && !affordable.length ? '超出预算' : hasBudget ? '预算内有线索' : '有价格线索')
      : referenceOffer ? PRICE_LABELS[referenceOffer.kind] : '价格待核验';
    return { ...model, offers, bestOffer: best, referenceOffer, score, matches, conflicts, mentioned, independentCount, videoCount, fitCount, verdict };
  }).filter(model => {
    if (prefs.requireIndependent && !model.independentCount) return false;
    if (prefs.requireKeywords && model.mentioned.length !== keywords.length) return false;
    if (prefs.onlyAvailable && !model.bestOffer) return false;
    if (condition === 'used' && !model.bestOffer && !model.referenceOffer && prefs.includeUnknown !== true) return false;
    if (hasBudget && model.bestOffer?.amount > budget) return false;
    return !hasBudget || !!model.bestOffer || prefs.includeUnknown === true;
  });
  return ranked.sort((left, right) => {
    const leftTime = left.time ?? Infinity;
    const rightTime = right.time ?? Infinity;
    if (sort === 'price' && left.bestOffer?.amount !== right.bestOffer?.amount) {
      return (left.bestOffer?.amount ?? Infinity) - (right.bestOffer?.amount ?? Infinity);
    }
    if (sort === 'time' && leftTime !== rightTime) return leftTime - rightTime;
    return right.score - left.score || (leftTime > rightTime ? 1 : leftTime < rightTime ? -1 : 0)
      || left.name.localeCompare(right.name, 'zh-CN');
  });
}
