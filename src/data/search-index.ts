// 站内搜索索引：静态搜索的数据源（vpsknow 用 SearchAction + 搜索弹窗，
// 本站是静态站，改用构建时写死的索引 + 前端即时过滤，不依赖后端）。
// 新增页面后把对应条目加进来即可；不要把后台地址写进索引。
export interface SearchEntry {
  title: string;
  description: string;
  href: string;
  keywords: string;
}

export const SEARCH_INDEX: SearchEntry[] = [
  {
    title: '首页',
    description: '先选方向，再看推荐与实测：VPS、机场、住宅 IP、云主机',
    href: '/',
    keywords: '首页 VPS 机场 住宅IP 云主机 测评 教程',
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
    keywords: '测评 实测 证据 VPS 机场 住宅代理',
  },
  {
    title: '机场测评',
    description: '全部 14 个机场实测：第一梯队 6 个，第二梯队 8 个',
    href: '/reviews/airport/',
    keywords: '机场测评 WgetCloud Nexitally MESL TAG SSRDOG BoostNet 飞鸟 龙猫 肥猫',
  },
  {
    title: '住宅代理测试方法',
    description: '按轮换、粘性、地区命中、协议和受控下载核对证据边界',
    href: '/reviews/method/',
    keywords: '测试方法 轮换 粘性 地区命中 协议',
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
    description: '暂无公开联系方式', href: '/contact/',
    keywords: '联系',
  },
  {
    title: '常见问题',
    description: 'VPS 选购、机场与代理、IP 检测、建站与运维高频问题',
    href: '/faq/',
    keywords: 'FAQ 常见问题 CN2 SSH 月付',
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
  {
    title: 'WgetCloud 机场测评',
    description: '第一梯队第 1 名：¥99/月 230G，华为云 BGP + IEPL 专线',
    href: '/reviews/airport/wgetcloud/',
    keywords: 'WgetCloud 99 230G BGP IEPL Netflix',
  },
  {
    title: 'Nexitally 机场测评',
    description: '第一梯队第 2 名：¥74.55/月 200G，2000Mbps',
    href: '/reviews/airport/nexitally/',
    keywords: 'Nexitally 奶昔 74.55 200G IEPL',
  },
  {
    title: 'MESL 机场测评',
    description: '第一梯队第 3 名：¥155/年 50G/月，10Gbps',
    href: '/reviews/airport/mesl/',
    keywords: 'MESL 155 50G IPLC IEPL',
  },
  {
    title: 'TAG Internet 机场测评',
    description: '第一梯队第 4 名：¥185/季 250G/月，海南-香港 IEPL',
    href: '/reviews/airport/tag/',
    keywords: 'TAG 185 250G IEPL',
  },
  {
    title: 'SSRDOG 机场测评',
    description: '第一梯队第 5 名：¥67.5/季 150G/月，深港 IEPL',
    href: '/reviews/airport/ssrdog/',
    keywords: 'SSRDOG 67.5 150G IEPL AnyTLS',
  },
  {
    title: 'BoostNet 机场测评',
    description: '第一梯队第 6 名：¥200/年 20G/月，50+ 深港 IEPL',
    href: '/reviews/airport/boostnet/',
    keywords: 'BoostNet 200 20G AnyTLS',
  },
  {
    title: '飞鸟机场测评',
    description: '第二梯队第 1 名：¥15/月 100G，全线 IPLC',
    href: '/reviews/airport/flyingbird/',
    keywords: '飞鸟 15 100G IPLC 住宅IP',
  },
  {
    title: '龙猫云机场测评',
    description: '第二梯队第 2 名：¥15/月 100G，广深 BGP + IPLC',
    href: '/reviews/airport/longmao/',
    keywords: '龙猫 15 100G IPLC',
  },
  {
    title: '肥猫云机场测评',
    description: '第二梯队第 3 名：¥20/月 120G，IEPL + BGP 入口',
    href: '/reviews/airport/feimao/',
    keywords: '肥猫 20 120G IEPL',
  },
  {
    title: '大哥云机场测评',
    description: '第二梯队第 4 名：¥19.90/月 100G，2000M 峰值带宽',
    href: '/reviews/airport/dage/',
    keywords: '大哥 19.9 100G IPLC',
  },
  {
    title: '尔湾云机场测评',
    description: '第二梯队第 5 名：¥11.90/月 50G，IPLC + 隧道中转',
    href: '/reviews/airport/erwan/',
    keywords: '尔湾 11.9 50G IPLC',
  },
  {
    title: '扬帆云机场测评',
    description: '第二梯队第 6 名：¥15.99/月 100G，4K/8K 极清',
    href: '/reviews/airport/yangfan/',
    keywords: '扬帆 15.99 100G IPLC',
  },
  {
    title: '疾风云机场测评',
    description: '第二梯队第 7 名：¥15/月 100G，全节点 1.0x 透明倍率',
    href: '/reviews/airport/jifeng/',
    keywords: '疾风 15 100G IPLC',
  },
  {
    title: '闪狐云机场测评',
    description: '第二梯队第 8 名：¥20/月 120G，低延迟大带宽',
    href: '/reviews/airport/shanhu/',
    keywords: '闪狐 20 120G IPLC',
  },
];
