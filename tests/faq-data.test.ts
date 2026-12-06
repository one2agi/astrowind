// FAQ 问答唯一来源：faq/index.astro 与 llms-full.txt 共用，改一处两处都变。
// 文案从 faq/index.astro 原样搬运（标题 + 答案 HTML 含站内链接），不改措辞。
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { FAQ_GROUPS } from '../src/data/faq.ts';

test('FAQ data holds 2 groups and 7 questions', () => {
  assert.equal(FAQ_GROUPS.length, 2);
  assert.deepEqual(
    FAQ_GROUPS.map((g) => g.id),
    ['airport', 'site']
  );
  const total = FAQ_GROUPS.reduce((n, g) => n + g.items.length, 0);
  assert.equal(total, 7);
});

test('every FAQ item has a title and a non-empty description', () => {
  for (const g of FAQ_GROUPS) {
    for (const item of g.items) {
      assert.ok(item.title.length > 0, 'FAQ item must have a title');
      assert.ok(item.description.length > 0, `FAQ ${item.title} must have a description`);
    }
  }
});

test('FAQ questions match the live page wording', () => {
  const titles = FAQ_GROUPS.flatMap((g) => g.items.map((i) => i.title));
  assert.deepEqual(titles, [
    '机场怎么选？先看什么？',
    '机场节点标签写着“住宅 IP”，可信吗？',
    '客户端怎么选？',
    'IP 检测应该查什么？',
    '本站内容免费吗？',
    '推荐链接里有佣金吗？',
    '测评结论是怎么来的？',
  ]);
});
