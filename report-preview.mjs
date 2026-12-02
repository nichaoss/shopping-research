import { rankModels } from './rank.mjs';
import { exportReport } from './report-export.mjs';

const reportUrl = new URL('./report.json', import.meta.url);
let reportPromise;

export async function requestReport(url, { data, method, signal } = {}) {
  const report = await (reportPromise ??= fetch(reportUrl).then(response => {
    if (!response.ok) throw new Error('暂时无法读取公开报告。');
    return response.json();
  }).catch(error => {
    reportPromise = undefined;
    throw error;
  }));
  signal?.throwIfAborted();
  const prefix = `/api/reports/${report.id}`;
  if (method === 'GET' && url === '/api/bootstrap') {
    return { report, config: { codex: false, transcribe: false, codexSettings: report.codex } };
  }
  if (method === 'GET' && url === prefix) return report;
  if (method === 'POST' && url === `${prefix}/rank`) return { models: rankModels(report.models, data) };
  if (method === 'POST' && url === `${prefix}/export`) {
    return new Response(exportReport(report, data), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
  }
  throw new Error('公开报告支持浏览、筛选、收藏和导出。');
}
