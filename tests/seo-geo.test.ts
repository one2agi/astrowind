// SEO/GEO 回归测试：llms.txt、llms-full.txt、JSON-LD（FAQPage / Review / ItemList）、
// robots.txt、基础 meta、Hero 标题不断孤字、页脚发现链接。
// llms 与 JSON-LD 的值必须从唯一数据源派生，不许手写死数字、死评分。
// 跑之前先跑一次完整构建，保证 dist 是最新的。
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ensureBuilt } from './test-build.ts';
import { AIRPORTS, getAirportsSortedByMonthlyValue } from '../src/data/airports.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');

before(() => {
  ensureBuilt();
});

function readDist(rel: string): string {
  return readFileSync(join(DIST, rel), 'utf8');
}

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** 构建时站址：从 sitemap 里取，不硬编码 example.com / 预览域名。 */
function siteBase(): string {
  const sitemap = readDist('sitemap-0.xml');
  const loc = sitemap.match(/<loc>(https?:\/\/[^<]+?)\//);
  assert.ok(loc, 'sitemap must contain an absolute loc');
  return loc[1];
}

/** 页内全部 JSON-LD 脚本，@graph 拍平。 */
function ldJson(html: string): Record<string, unknown>[] {
  const out: Record<string, unknown>[] = [];
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    const parsed = JSON.parse(m[1]) as Record<string, unknown> | Record<string, unknown>[];
    const arr = Array.isArray(parsed) ? parsed : [parsed];
    for (const item of arr) {
      if (Array.isArray(item['@graph'])) out.push(...(item['@graph'] as Record<string, unknown>[]));
      else out.push(item);
    }
  }
  return out;
}

const SLUGS = ['erwan', 'jifeng', 'yangfan', 'mesl', 'ssrdog', 'tag', 'wgetcloud'];

test('llms.txt exists and lists all 7 airports with price, traffic and group', () => {
  assert.ok(existsSync(join(DIST, 'llms.txt')), 'dist/llms.txt must exist');
  const txt = readDist('llms.txt');
  assert.ok(txt.includes('jichang.world'), 'llms.txt must name the site');
  for (const a of AIRPORTS) {
    assert.ok(txt.includes(a.name), `llms.txt must list ${a.name}`);
    assert.ok(txt.includes(a.price), `llms.txt must list ${a.name} price ${a.price}`);
    assert.ok(txt.includes(a.traffic), `llms.txt must list ${a.name} traffic ${a.traffic}`);
    assert.ok(txt.includes(a.groupLabel), `llms.txt must list ${a.name} group ${a.groupLabel}`);
    assert.ok(txt.includes(`/reviews/airport/${a.slug}/`), `llms.txt must link ${a.name} detail page`);
  }
  assert.ok(txt.includes('/reviews/airport-method/'), 'llms.txt must link the method page');
  assert.ok(txt.includes('官网核对信息，非自建测速'), 'llms.txt must state the method');
  assert.ok(txt.includes('/llms-full.txt'), 'llms.txt must point to the full version');
});

test('llms.txt links use the configured site base and contain no invite codes', () => {
  const txt = readDist('llms.txt');
  const base = siteBase();
  const urls = txt.match(/https?:\/\/[^\s)>\]]+/g) ?? [];
  assert.ok(urls.length > 0, 'llms.txt must contain absolute URLs');
  for (const u of urls) {
    assert.ok(u.startsWith(base), `llms.txt URL ${u} must start with site base ${base}`);
  }
  assert.ok(!txt.includes('code='), 'llms.txt must not leak invite codes');
});

test('llms-full.txt exists and adds per-airport facts and the full FAQ', () => {
  assert.ok(existsSync(join(DIST, 'llms-full.txt')), 'dist/llms-full.txt must exist');
  const txt = readDist('llms-full.txt');
  for (const a of AIRPORTS) {
    for (const f of a.facts) {
      assert.ok(txt.includes(f.value), `llms-full.txt must include ${a.name} fact ${f.value}`);
    }
  }
  // FAQ 页只发一份 FAQPage（7 问全量合并）；问题总数 7 个。
  const faqHtml = readDist('faq/index.html');
  const faqPages = ldJson(faqHtml).filter((s) => s['@type'] === 'FAQPage');
  assert.equal(faqPages.length, 1, 'FAQ page must emit exactly one FAQPage block');
  const questions = faqPages.flatMap((f) => (f.mainEntity as { name: string }[]).map((e) => e.name));
  assert.equal(questions.length, 7, 'FAQPage blocks must hold 7 questions in total');
  for (const q of questions) {
    assert.ok(txt.includes(q), `llms-full.txt must include FAQ question ${q}`);
  }
  assert.ok(!txt.includes('code='), 'llms-full.txt must not leak invite codes');
});

test('FAQ page emits exactly one FAQPage JSON-LD matching the visible Q&A', () => {
  const html = readDist('faq/index.html');
  const schemas = ldJson(html);
  // FAQPage 只发一份（Google 每页只认 1 个）；7 问全量合并。
  const faqPages = schemas.filter((s) => s['@type'] === 'FAQPage');
  assert.equal(faqPages.length, 1, 'FAQ page must emit exactly one FAQPage block');
  const entities = faqPages.flatMap((f) => f.mainEntity as { name: string; acceptedAnswer: { text: string } }[]);
  assert.equal(entities.length, 7, 'FAQPage must have 7 questions in total');
  const visible = stripTags(html);
  for (const e of entities) {
    assert.ok(visible.includes(e.name), `FAQ question ${e.name} must be visible on the page`);
    const answerHead = e.acceptedAnswer.text.slice(0, 15);
    assert.ok(visible.includes(answerHead), `FAQ answer for ${e.name} must match visible text`);
  }
});

test('every detail page emits a Review JSON-LD with the visible description and no invented rating', () => {
  const base = siteBase();
  for (const slug of SLUGS) {
    const html = readDist(`reviews/airport/${slug}/index.html`);
    const schemas = ldJson(html);
    const review = schemas.find((s) => s['@type'] === 'Review');
    assert.ok(review, `${slug} must emit Review JSON-LD`);
    const airport = AIRPORTS.find((a) => a.slug === slug)!;
    assert.equal(review.reviewBody, airport.description, `${slug} reviewBody must be the visible description`);
    assert.equal(
      (review.itemReviewed as { name: string }).name,
      airport.name,
      `${slug} itemReviewed must be ${airport.name}`
    );
    assert.equal(
      (review.itemReviewed as { '@type': string })['@type'],
      'Product',
      `${slug} itemReviewed must be a Product, not a Service`
    );
    const offers = (review.itemReviewed as { offers: { priceCurrency: string; price: number } }).offers;
    assert.equal(offers.priceCurrency, 'CNY', `${slug} offer currency must be CNY`);
    assert.equal(offers.price, airport.offer.price, `${slug} offer price must be the real starting price`);
    assert.equal(review.datePublished, '2026-12-06', `${slug} review datePublished must be the revision date`);
    assert.equal((review.author as { name: string }).name, 'jichang.world', `${slug} review author must be the site`);
    assert.equal(review.url, `${base}/reviews/airport/${slug}/`, `${slug} review url must be the canonical detail URL`);
    assert.ok(!('reviewRating' in review), `${slug} must not invent a reviewRating`);
    assert.ok(!('aggregateRating' in review), `${slug} must not invent an aggregateRating`);
    assert.ok(html.includes(airport.description), `${slug} description must be visible on the page`);
  }
});

test('homepage emits an ItemList of the 7 airports in ascending monthly price', () => {
  const html = readDist('index.html');
  const base = siteBase();
  const schemas = ldJson(html);
  const list = schemas.find((s) => s['@type'] === 'ItemList');
  assert.ok(list, 'homepage must emit ItemList JSON-LD');
  assert.equal(
    list.itemListOrder,
    'https://schema.org/ItemListOrderAscending',
    'ItemList must declare ascending order'
  );
  const items = list.itemListElement as { position: number; name: string; url: string }[];
  const sorted = getAirportsSortedByMonthlyValue();
  assert.equal(items.length, 7, 'ItemList must have 7 airports');
  assert.deepEqual(
    items.map((i) => i.name),
    sorted.map((a) => a.name),
    'ItemList order must match the compare zone (monthly price ascending)'
  );
  items.forEach((item, i) => {
    assert.equal(item.position, i + 1, `ItemList position ${i + 1} must be sequential`);
    assert.equal(
      item.url,
      `${base}/reviews/airport/${sorted[i].slug}/`,
      `ItemList url for ${item.name} must be its detail page`
    );
  });
});

test('robots.txt allows all and references the sitemap on the same site base', () => {
  const robots = readDist('robots.txt');
  const base = siteBase();
  assert.ok(robots.includes('User-agent: *'), 'robots.txt must have a wildcard group');
  assert.ok(!robots.includes('Disallow: /'), 'robots.txt must not block the site');
  assert.ok(
    robots.includes(`Sitemap: ${base}/sitemap-index.xml`),
    `robots.txt must reference ${base}/sitemap-index.xml`
  );
});

test('key pages carry description, canonical, OG and Twitter meta', () => {
  const base = siteBase();
  for (const rel of ['index.html', 'reviews/airport/erwan/index.html', 'faq/index.html']) {
    const html = readDist(rel);
    assert.ok(/<meta[^>]+name="description"[^>]*>/.test(html), `${rel} must have a meta description`);
    const canonical = html.match(/<link[^>]+rel="canonical"[^>]*>/);
    assert.ok(canonical, `${rel} must have a canonical link`);
    assert.ok(canonical[0].includes(base), `${rel} canonical must use the site base`);
    assert.ok(/<meta[^>]+property="og:title"[^>]*>/.test(html), `${rel} must have og:title`);
    assert.ok(/<meta[^>]+property="og:description"[^>]*>/.test(html), `${rel} must have og:description`);
    assert.ok(/<meta[^>]+name="twitter:card"[^>]*>/.test(html), `${rel} must have a twitter card`);
  }
});

test('homepage Hero title uses text-balance so the last character cannot orphan', () => {
  const html = readDist('index.html');
  const h1 = html.match(/<h1[^>]*>/);
  assert.ok(h1, 'homepage must have an h1');
  assert.ok(h1[0].includes('text-balance'), 'homepage h1 must use text-balance');
});

test('footer links the llms files so agents can discover them', () => {
  const html = readDist('index.html');
  assert.ok(html.includes('href="/llms.txt"'), 'footer must link /llms.txt');
  assert.ok(html.includes('href="/llms-full.txt"'), 'footer must link /llms-full.txt');
});

test('sitemap lists the blog, FAQ and method pages', () => {
  const sitemap = readDist('sitemap-0.xml');
  for (const path of ['/blog/', '/faq/', '/reviews/airport-method/']) {
    assert.ok(sitemap.includes(path), `sitemap must list ${path}`);
  }
});
