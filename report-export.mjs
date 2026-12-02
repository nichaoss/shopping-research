import { PRICE_LABELS, rankModels } from './rank.mjs';

function csvValue(raw) {
  let value = String(raw ?? '');
  if (/^[\s\ufeff]*[=+@-]/.test(value)) value = `'${value}`;
  return `"${value.replaceAll('"', '""')}"`;
}

export function exportReport(report, { prefs, selected } = {}) {
  const ids = new Set(Array.isArray(selected) ? selected : []);
  const models = ids.size
    ? rankModels(report.models.filter(model => ids.has(model.id)), { ...prefs, budget: '',
      onlyAvailable: false, requireIndependent: false, requireKeywords: false, includeUnknown: true })
    : rankModels(report.models, prefs);
  const heading = ['型号', '价格（元）', '平台', '成色', '报价类型', '配置', '价格采集日期', '价格源', '偏好匹配', '偏好冲突', '口碑摘要', '口碑来源', '视频定位'];
  const rows = models.map(model => {
    const offer = model.bestOffer ?? model.referenceOffer;
    const link = new URL(report.video.url);
    if (model.page > 1) link.searchParams.set('p', model.page);
    if (model.time != null) link.searchParams.set('t', Math.floor(model.time));
    return [
      model.name, offer?.amount, offer?.platform, offer ? (offer.condition === 'used' ? '二手' : '全新') : '',
      offer ? PRICE_LABELS[offer.kind] : '待核验', offer?.variant, offer?.at, offer?.url,
      model.matches.join('、'), model.conflicts.join('、'),
      model.reviews.slice(0, 4).map(review => review.kind === 'discussion' ? `观众讨论 · ${review.text}` : review.text).join(' ｜ '),
      [...new Set(model.reviews.slice(0, 4).map(review => review.url))].join(' ｜ '), link.href,
    ];
  });
  return '\ufeff' + [heading, ...rows].map(row => row.map(csvValue).join(',')).join('\r\n');
}
