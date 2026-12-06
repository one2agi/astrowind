// 站内搜索索引：静态搜索的数据源（vpsknow 用 SearchAction + 搜索弹窗，
// 本站是静态站，改用构建时写死的索引 + 前端即时过滤，不依赖后端）。
// 新增页面后把对应条目加进来即可；不要把后台地址写进索引。
// 机场条目不再手写：从唯一数据源 src/data/airports.ts 派生（顺序按原文件保留）。
import { AIRPORTS, AIRPORT_SEARCH_ORDER, getAirportBySlug, getAirportSearchEntry } from './airports';

const AIRPORT_COUNT = AIRPORTS.length;
export interface SearchEntry {
  title: string;
  description: string;
  href: string;
  keywords: string;
}

export const SEARCH_INDEX: SearchEntry[] = [
  {
    title: '首页',
    description: '先选方向，再看推荐与测评：机场、IP 工具、教程',
    href: '/',
    keywords: '首页 机场 测评 教程',
  },
  {
    title: '机场推荐',
    description: '科学上网订阅：按试用、专线与风险状态筛选',
    href: '/airport/',
    keywords: '机场 梯子 科学上网 订阅 专线 IEPL IPLC',
  },
  {
    title: '测评中心',
    description: '推荐页负责缩小选择，测评页负责核对证据',
    href: '/reviews/',
    keywords: '测评 实测 证据 机场',
  },
  {
    title: '机场测评',
    description: `全部 ${AIRPORT_COUNT} 个机场价格与线路核对，按使用场景分组`,
    href: '/reviews/airport/',
    keywords: '机场测评 WgetCloud MESL TAG SSRDOG',
  },
  {
    title: '住宅代理测试方法',
    description: '按轮换、粘性、地区命中、协议和受控下载核对证据边界',
    href: '/reviews/method/',
    keywords: '测试方法 轮换 粘性 地区命中 协议',
  },
  {
    title: '机场核对方法',
    description: `${AIRPORT_COUNT} 家机场价格与线路的核对口径：官网核对信息，非自建测速`,
    href: '/reviews/airport-method/',
    keywords: '核对方法 官网核对 非自测 机场',
  },
  {
    title: '使用教程',
    description: '从买机、SSH 到建站与排障的递进路线',
    href: '/tutorials/',
    keywords: '教程 SSH 买机 建站 排障 新手',
  },
  {
    title: '科学上网怎么选路线',
    description: '先分清买机场、下客户端还是自建，再按需求选',
    href: '/tutorials/choose-route/',
    keywords: '科学上网 路线 机场 客户端 自建',
  },
  {
    title: '稳定 AI 网络环境',
    description: 'ChatGPT / Cursor 等开发出口怎么规划',
    href: '/tutorials/ai-network/',
    keywords: 'AI ChatGPT Cursor 出口 网络环境',
  },
  {
    title: '账号网络 FAQ',
    description: '账号与网络相关的常见问题与解答',
    href: '/tutorials/account-network-faq/',
    keywords: '账号 FAQ 网络 解锁 指纹',
  },
  {
    title: '代理软件',
    description: '按平台选 Mihomo / Sing-box 客户端',
    href: '/clients/',
    keywords: '代理软件 Mihomo Sing-box Clash 客户端',
  },
  {
    title: '代理客户端下载',
    description: '各平台客户端下载入口',
    href: '/clients/download/',
    keywords: '下载 Clash Verge Shadowrocket Mihomo',
  },
  {
    title: 'IP 工具箱',
    description: 'IP 查询、欺诈检测、BGP 分析、DNS 泄露测试',
    href: '/ip-check/',
    keywords: 'IP查询 欺诈分 BGP DNS泄露 WebRTC Ping MTR',
  },
  {
    title: '关于本站',
    description: 'jichang.world 是什么、内容从哪来、更新到哪天',
    href: '/about/',
    keywords: '关于 联系 使命',
  },
  {
    title: '联系我们',
    description: '暂无公开联系方式',
    href: '/contact/',
    keywords: '联系',
  },
  {
    title: '常见问题',
    description: '机场与代理、IP 检测高频问题',
    href: '/faq/',
    keywords: 'FAQ 常见问题 月付',
  },
  {
    title: '隐私政策',
    description: '本站收集什么、不收集什么、统计与 Cookie 说明',
    href: '/privacy/',
    keywords: '隐私 Cookie 统计',
  },
  { title: '服务条款', description: '使用本站内容与链接前先读的条款', href: '/terms/', keywords: '条款 服务 责任' },
  {
    title: '联盟披露',
    description: '本站链接里哪些可能含佣金、佣金影不影响排序',
    href: '/affiliate/',
    keywords: '联盟 佣金 Affiliate 披露',
  },
  { title: '站内搜索', description: '搜本站全部页面：推荐、测评、教程、工具', href: '/search/', keywords: '搜索 查找' },
  // 机场条目：从数据文件派生（标题/描述/链接/关键词与旧版逐字一致，顺序不变）。
  ...AIRPORT_SEARCH_ORDER.map((slug) => getAirportSearchEntry(getAirportBySlug(slug)!)),
];
