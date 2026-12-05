import { getRssString } from '@astrojs/rss';

import { SITE, METADATA, I18N } from 'astrowind:config';
import { SEARCH_INDEX } from '~/data/search-index';
import { getPermalink } from '~/utils/permalinks';

// 本站已禁用博客（apps.blog.isEnabled: false，[...blog] 路由也已删），
// 旧版把 RSS 可用性绑在博客开关上：博客一关 /rss.xml 就 404。
// 而且 fetchPosts() 只能产出模板博客文章，不是本站真正的机场测评内容。
// 改成直接从站内搜索索引取 14 个机场测评条目做 feed：标题 / 描述 /
// 链接与站内搜索同一份数据源，新增机场测评后只改索引即可。
// 测评页没有发布日期，pubDate 按 @astrojs/rss 的可选字段省略，不编造日期。
export const prerender = true;

const AIRPORT_REVIEW_HREF = /^\/reviews\/airport\/[^/]+\/$/;

export const GET = async () => {
  const items = SEARCH_INDEX.filter((entry) => AIRPORT_REVIEW_HREF.test(entry.href));

  const rss = await getRssString({
    title: `${SITE.name} 机场测评`,
    description: METADATA?.description || '',
    site: import.meta.env.SITE,

    items: items.map((entry) => ({
      link: getPermalink(entry.href, 'page'),
      title: entry.title,
      description: entry.description,
    })),

    // config.yaml 里 trailingSlash 写的是 'ignore'（字符串），@astrojs/rss 只认 boolean；
    // 这里按 unknown 读并转回布尔值：'ignore' 按带尾斜杠算。
    trailingSlash:
      (SITE as { trailingSlash?: unknown }).trailingSlash === 'ignore' ? true : Boolean(SITE.trailingSlash),
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: [
      `<language>${I18N?.language || 'en'}</language>`,
      `<lastBuildDate>${new Date().toUTCString()}</lastBuildDate>`,
      `<atom:link href="${new URL(getPermalink('rss.xml', 'asset'), import.meta.env.SITE)}" rel="self" type="application/rss+xml" />`,
    ].join(''),
  });

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
};
