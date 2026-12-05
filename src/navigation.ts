// 导航按 vpsknow 首页的 8 个入口 + 测评中心结构改写；页脚按 vpsknow 的
// 热门资源导航 / 核心推荐 / 关于与法律三组改写。
import { getPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: '决策入口',
      links: [
        { text: '机场推荐', href: getPermalink('/airport/') },
        { text: '测评中心', href: getPermalink('/reviews/') },
        { text: 'IP 工具箱', href: getPermalink('/ip-check/') },
      ],
    },
    {
      text: '工具与学习',
      links: [
        { text: '测评中心', href: getPermalink('/reviews/') },
        { text: '使用教程', href: getPermalink('/tutorials/') },
        { text: 'IP 工具箱', href: getPermalink('/ip-check/') },
        { text: '代理软件', href: getPermalink('/clients/') },
      ],
    },
    {
      text: '新手通道',
      links: [
        { text: '我是新手', href: getPermalink('/#beginner') },
        { text: '我要优化', href: getPermalink('/#beginner') },
        { text: '科学上网', href: getPermalink('/#beginner') },
        { text: 'AI 网络环境', href: getPermalink('/#beginner') },
      ],
    },
    {
      text: '关于',
      links: [
        { text: '关于本站', href: getPermalink('/about/') },
        { text: '常见问题', href: getPermalink('/faq/') },
        { text: '最新实测', href: getPermalink('/#latest') },
      ],
    },
    { text: '站内搜索', href: getPermalink('/search/') },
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
    jichang.world · 内容更新于 2026-12-05。机场实测来自 jichang.world 榜单原文，页面结构参考 vpsknow.com。
  `,
};
