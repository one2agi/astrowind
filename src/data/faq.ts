// FAQ 问答唯一来源：faq/index.astro 与 llms-full.txt 共用，改一处两处都变。
// 文案从 faq/index.astro 原样搬运（标题 + 答案 HTML 含站内链接），不改措辞。

export interface FaqItem {
  title: string;
  description: string;
  icon: string;
}

export interface FaqGroup {
  id: string;
  tagline: string;
  title: string;
  items: FaqItem[];
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'airport',
    tagline: '✈️ 机场与代理',
    title: '机场与代理',
    items: [
      {
        title: '机场怎么选？先看什么？',
        description:
          '先分清买机场、下客户端还是自建；选机场先看线路（IEPL / IPLC 专线）、晚高峰表现、解锁情况，再看试用与月付。榜单见 <a class="text-primary underline" href="/airport/">机场推荐</a>，测评见 <a class="text-primary underline" href="/reviews/airport/">机场测评</a>。',
        icon: 'tabler:rocket',
      },
      {
        title: '机场节点标签写着“住宅 IP”，可信吗？',
        description:
          '标签不是证据。家宽、原生等说法都要核对 ASN、IP 类型与实际路由；节点标签不能代替实际核对，选机场先看线路、晚高峰与解锁情况。',
        icon: 'tabler:world',
      },
      {
        title: '客户端怎么选？',
        description:
          'Windows 优先 Mihomo 生态（如 Clash Verge Rev）；安卓免费开源选择更多； iOS 既有免费开源应用，也有 Shadowrocket 等买断选择。先确认订阅格式与协议支持，再看维护状态，见 <a class="text-primary underline" href="/clients/">代理软件</a>。',
        icon: 'tabler:apps',
      },
      {
        title: 'IP 检测应该查什么？',
        description:
          '先看当前出口 IP / ASN，再看欺诈分与黑名单、路由与回程、DNS / WebRTC 泄露。不要只看一个评分，工具与硬规则见 <a class="text-primary underline" href="/ip-check/">IP 工具箱</a>。',
        icon: 'tabler:shield-check',
      },
    ],
  },
  {
    id: 'site',
    tagline: '📜 法律与站点',
    title: '法律与站点',
    items: [
      {
        title: '本站内容免费吗？',
        description: '是，内容永久开放，无需注册。',
        icon: 'tabler:star',
      },
      {
        title: '推荐链接里有佣金吗？',
        description:
          '部分推荐链接可能含联盟佣金，佣金不增加你的任何额外费用，也不影响推荐排序。完整说明见 <a class="text-primary underline" href="/affiliate/">联盟披露</a>。',
        icon: 'tabler:currency-dollar',
      },
      {
        title: '测评结论是怎么来的？',
        description:
          '7 家的价格、流量、线路取自 jichang.world 两篇榜单原文；官网直达链接逐个打开核对过目标地址与邀请码；核对口径与边界见 <a class="text-primary underline" href="/reviews/airport-method/">机场核对方法</a>。',
        icon: 'tabler:flask',
      },
    ],
  },
];
