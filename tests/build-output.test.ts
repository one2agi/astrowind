// 端到端回归测试：对构建产物 dist/ 断言。
// 这些测试守护“重构前后行为不变”：详情页、Tab 计数、RSS、搜索索引、
// 已删机场的 404、博客路由恢复。跑之前先跑一次完整构建，保证 dist 是最新的。
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { ensureBuilt } from './test-build.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');

before(() => {
  ensureBuilt();
});

function readDist(rel: string): string {
  return readFileSync(join(DIST, rel), 'utf8');
}

function walkHtml(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walkHtml(p, out);
    else if (p.endsWith('.html')) out.push(p);
  }
  return out;
}

const DETAIL_TITLES: Record<string, string> = {
  erwan: '性价比均衡 · 尔湾云',
  jifeng: '性价比均衡 · 疾风云',
  yangfan: '性价比均衡 · 扬帆云',
  mesl: '高端专线 · MESL',
  ssrdog: '高端专线 · SSRDOG',
  tag: '顶级 · TAG Internet',
  wgetcloud: '顶级 · WgetCloud',
};

test('all 7 detail pages exist with the correct group titles', () => {
  for (const [slug, title] of Object.entries(DETAIL_TITLES)) {
    const html = readDist(`reviews/airport/${slug}/index.html`);
    assert.ok(html.includes(`<title>${title}`), `${slug} title must be ${title}`);
    assert.ok(html.includes('购买前必看'), `${slug} must keep the 购买前必看 section`);
  }
});

test('homepage tabs show the derived counts', () => {
  const html = readDist('index.html');
  for (const label of ['全部 (7)', '顶级 (2)', '高端专线 (2)', '性价比均衡 (3)']) {
    assert.ok(html.includes(label), `homepage must show tab ${label}`);
  }
});

test('homepage links all 7 detail pages', () => {
  const html = readDist('index.html');
  for (const slug of Object.keys(DETAIL_TITLES)) {
    assert.ok(html.includes(`/reviews/airport/${slug}/`), `homepage must link ${slug}`);
  }
});

test('WgetCloud related section links both airports', () => {
  const html = readDist('reviews/airport/wgetcloud/index.html');
  assert.ok(html.includes('/reviews/airport/jifeng/'));
  assert.ok(html.includes('/reviews/airport/tag/'));
});

test('RSS has exactly 7 items', () => {
  const rss = readDist('rss.xml');
  assert.equal((rss.match(/<item>/g) ?? []).length, 7);
});

test('built search page indexes 7 airports and 0 sample articles', () => {
  const html = readDist('search/index.html');
  for (const slug of Object.keys(DETAIL_TITLES)) {
    assert.ok(html.includes(`/reviews/airport/${slug}/`), `search index must include ${slug}`);
  }
  for (const sample of [
    'astrowind-template-in-depth',
    'build-websites-with-ai',
    'get-started-website-with-astro-tailwind-css',
    'how-to-customize-astrowind-to-your-brand',
    'markdown-elements-demo-post',
    'useful-resources-to-create-websites',
  ]) {
    assert.ok(!html.includes(sample), `search index must not include sample post ${sample}`);
  }
});

test('search page static count matches the real index size', () => {
  const html = readDist('search/index.html');
  // 静态文案里的数字必须等于页内实际内嵌的索引条目数（从 define:vars 序列化的数组里数），
  // 不能手写死数字——否则下次加页面又会悄悄过期。
  const script = (html.match(/<script>([\s\S]*?)<\/script>/g) ?? []).find((s) => s.includes('const e=['));
  assert.ok(script, 'search page must embed the index array');
  const expected = (script.match(/\{title:/g) ?? []).length;
  assert.ok(expected > 0, 'embedded index must have entries');
  assert.ok(html.includes(`共收录 ${expected} 个页面`), `search page must show the real count ${expected}`);
  assert.ok(!html.includes('共收录 46 个页面'), 'search page must not show the stale 46');
});

test('no stale counts or removed groups in any built page', () => {
  for (const file of walkHtml(DIST)) {
    const html = readFileSync(file, 'utf8');
    assert.ok(!html.includes('8 家'), `${file} must not contain 8 家`);
    assert.ok(!html.includes('入门经济型'), `${file} must not contain 入门经济型`);
    assert.ok(!html.toLowerCase().includes('nexitally'), `${file} must not contain nexitally`);
  }
});

test('blog list route exists', () => {
  assert.ok(existsSync(join(DIST, 'blog/index.html')), 'dist/blog/index.html must exist');
});

test('no sample post pages are emitted', () => {
  for (const sample of [
    'astrowind-template-in-depth',
    'build-websites-with-ai',
    'get-started-website-with-astro-tailwind-css',
    'how-to-customize-astrowind-to-your-brand',
    'landing',
    'markdown-elements-demo-post',
    'useful-resources-to-create-websites',
  ]) {
    assert.ok(!existsSync(join(DIST, sample)), `dist must not contain sample post ${sample}`);
  }
});

test('removed airport detail pages stay absent', () => {
  for (const slug of ['longmao', 'flyingbird', 'boostnet', 'nexitally']) {
    assert.ok(!existsSync(join(DIST, 'reviews/airport', slug)), `dist must not contain ${slug}`);
  }
});

test('sitemap lists the 7 detail pages', () => {
  const sitemap = readDist('sitemap-0.xml');
  for (const slug of Object.keys(DETAIL_TITLES)) {
    assert.ok(sitemap.includes(`/reviews/airport/${slug}/`), `sitemap must list ${slug}`);
  }
});

test('every detail page shows the full plan ladder and a source note', () => {
  const thirdParty = ['tag', 'wgetcloud', 'yangfan', 'ssrdog'];
  const official = ['erwan', 'jifeng', 'mesl'];
  for (const slug of Object.keys(DETAIL_TITLES)) {
    const html = readDist(`reviews/airport/${slug}/index.html`);
    assert.ok(html.includes('套餐阶梯'), `${slug} must show the 套餐阶梯 section`);
    assert.ok(html.includes('购买前必看'), `${slug} must keep the 购买前必看 section`);
    assert.ok(html.includes('劝退线'), `${slug} must show its own 劝退线`);
    assert.ok(html.includes('解锁清单'), `${slug} must show the 解锁清单 row`);
    assert.ok(html.includes('协议与客户端'), `${slug} must show the 协议与客户端 row`);
    assert.ok(!html.includes('本站未逐家核实'), `${slug} must not keep the old 未逐家核实 disclaimer`);
  }
  for (const slug of thirdParty) {
    const html = readDist(`reviews/airport/${slug}/index.html`);
    assert.ok(
      html.includes('第三方资料整理，未经官网逐家核实'),
      `${slug} must label its data as third-party, not officially verified`
    );
  }
  for (const slug of official) {
    const html = readDist(`reviews/airport/${slug}/index.html`);
    assert.ok(html.includes('官网登录核实'), `${slug} must label its data as officially verified`);
  }
});

test('ip-check page has no placeholder API module but keeps the live checks', () => {
  const html = readDist('ip-check/index.html');
  assert.ok(!html.includes('api.example.com'), 'ip-check must not expose the api.example.com placeholder');
  assert.ok(!html.includes('后台接口连通性'), 'ip-check must not keep the backend connectivity module');
  assert.ok(!html.includes('未配置真实接口地址'), 'ip-check must not keep the placeholder warning');
  assert.ok(html.includes('api.ipify.org'), 'ip-check must keep the ipify live check');
  assert.ok(html.includes('WebRTC'), 'ip-check must keep the WebRTC check');
});

test('homepage has the monthly-only filter, the MESL annual-only warning and honest copy', () => {
  const html = readDist('index.html');
  assert.ok(html.includes('仅看支持月付'), 'homepage must offer the 仅看支持月付 filter');
  assert.ok(html.includes('data-monthly="false"'), 'compare items must carry data-monthly for the filter');
  assert.ok(html.includes('⚠️ 仅年付起'), 'MESL must carry the orange 仅年付 warning tag');
  assert.ok(html.includes('第三方资料整理'), 'homepage subtitle must distinguish third-party data');
  assert.ok(html.includes('官网登录核实'), 'homepage subtitle must state the officially verified count');
});

test('no stale price or low-price copy survives in any built page', () => {
  for (const file of walkHtml(DIST)) {
    const html = readFileSync(file, 'utf8');
    assert.ok(!html.includes('超低门槛'), `${file} must not contain 超低门槛`);
    assert.ok(!html.includes('低价入门首选'), `${file} must not contain 低价入门首选`);
    assert.ok(!html.includes('¥11.90'), `${file} must not contain the old ¥11.90 price`);
    assert.ok(!html.includes('¥67.5'), `${file} must not contain the old ¥67.5 price`);
    // ¥15.99 例外：扬帆云套餐备注里作为涨价前旧价引用（“从 ¥15.99 涨至 ¥19.99”），不是现价。
    assert.ok(!html.includes('ewanwtt.net'), `${file} must not contain the old ewanwtt.net invite domain`);
    assert.ok(!html.includes('j134.net'), `${file} must not contain the old j134.net invite domain`);
  }
});
