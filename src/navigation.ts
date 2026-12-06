// 导航按 vpsknow 首页的 8 个入口 + 测评中心结构改写；页脚按 vpsknow 的
// 热门资源导航 / 核心推荐 / 关于与法律三组改写。
import { getPermalink, getAsset } from './utils/permalinks';
import { AIRPORTS } from './data/airports';

export const headerData = {
  links: [
    {
      text: '机场与工具',
      links: [
        { text: '机场推荐', href: getPermalink('/airport/') },
        { text: '测评中心', href: getPermalink('/reviews/') },
        { text: '使用教程', href: getPermalink('/tutorials/') },
        { text: 'IP 工具箱', href: getPermalink('/ip-check/') },
        { text: '代理软件', href: getPermalink('/clients/') },
      ],
    },
    {
      text: '新手通道',
      links: [
        { text: '我是新手', href: '/#beginner' },
        { text: '我要优化', href: '/#compare' },
        { text: '科学上网', href: '/#direction' },
        { text: 'AI 网络环境', href: getPermalink('/ip-check/') },
      ],
    },
    {
      text: '关于',
      links: [
        { text: '关于本站', href: getPermalink('/about/') },
        { text: '常见问题', href: getPermalink('/faq/') },
        { text: '最新对比', href: '/#compare' },
      ],
    },
    { text: '站内搜索', href: getPermalink('/search/') },
    { text: '文章', href: getPermalink('/blog/') },
  ],
  actions: [],
};

export const footerData = {
  links: [
    {
      title: '热门资源导航',
      links: [
        { text: '机场测评中心', href: getPermalink('/reviews/') },
        { text: '稳定机场推荐', href: getPermalink('/airport/') },
        { text: '代理软件 / 客户端下载', href: getPermalink('/clients/download/') },
        { text: 'IP 查询 / 工具箱', href: getPermalink('/ip-check/') },
        { text: '机场测评', href: getPermalink('/reviews/airport/') },
        { text: '文章', href: getPermalink('/blog/') },
      ],
    },
    {
      title: '💎 核心推荐',
      links: [
        { text: '稳定机场推荐', href: getPermalink('/airport/') },
        { text: '测评中心', href: getPermalink('/reviews/') },
        { text: '机场选路教程', href: getPermalink('/tutorials/choose-route/') },
      ],
    },
    {
      title: '工具与参考',
      links: [
        { text: 'IP 工具箱', href: getPermalink('/ip-check/') },
        { text: '代理软件', href: getPermalink('/clients/') },
        { text: '测评中心', href: getPermalink('/reviews/') },
        { text: '使用教程', href: getPermalink('/tutorials/') },
        // AI 摘要文件：agent-readiness 要求发现文件必须从已读页面链过去，
        // 否则没有代理会去猜路径。getAsset 不补尾斜杠（getPermalink 会补成 /llms.txt/）。
        { text: 'llms.txt（AI 摘要）', href: getAsset('/llms.txt') },
        { text: 'llms-full.txt（AI 全文）', href: getAsset('/llms-full.txt') },
      ],
    },
    {
      title: '关于与法律',
      links: [
        { text: '关于本站', href: getPermalink('/about/') },
        { text: '联系我们', href: getPermalink('/contact/') },
        { text: '常见问题', href: getPermalink('/faq/') },
        { text: '隐私政策', href: getPermalink('/privacy/') },
        { text: '服务条款', href: getPermalink('/terms/') },
        { text: '联盟披露', href: getPermalink('/affiliate/') },
      ],
    },
  ],
  secondaryLinks: [
    { text: '返回首页', href: getPermalink('/') },
    { text: '测评中心', href: getPermalink('/reviews/') },
    { text: '站内搜索', href: getPermalink('/search/') },
  ],
  socialLinks: [{ ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') }],
  footNote: `
    jichang.world · 内容更新于 2026-12-05。${AIRPORTS.length} 家机场价格与线路来自 jichang.world 榜单原文，页面结构参考 vpsknow.com。
  `,
};
