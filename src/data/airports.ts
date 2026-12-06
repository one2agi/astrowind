// 机场数据唯一来源：本站 7 家机场的全部展示数据。
// 对比区、详情页、索引页、搜索索引、RSS 都从这里派生；增删改一家机场只改这里。
// 数据值从现有文件原样搬运（详情页、AirportCompare、搜索索引），不编新数据、不改文案。
// 唯一例外：WgetCloud 详情页的返回索引卡文案原先没有“（全部 7 个机场）”，
// 其余 6 页都有；[slug].astro 统一按“全部 N 个机场”生成（见相关测试注释）。
//
// 数据来源（2026.12 核对）：
// - 尔湾云、疾风云、MESL：官网登录核实（套餐/支付/退款/解锁/协议/节点）。
// - TAG、WgetCloud、扬帆云、SSRDOG：第三方资料整理（Tavily 多站交叉），未经官网逐家核实；
//   详情页用 detail.source 标注，绝不写成官网核实。
// - 价格：尔湾云/疾风云按官网商店最低档 ¥24.99/月 100GB；扬帆云按第三方多站一致的现价
//   ¥19.99/月（LV1 于 2026 年 4 月从 ¥15.99 涨价）；SSRDOG 按 2026 年更新的两站说法，
//   轻量季付 ¥105 起（2026 年 4 月取消月付）；MESL、TAG、WgetCloud 价格不动。
// - 邀请码以 Notion 平台信息库为准：尔湾云 erwan6.net、疾风云 jif637.net（code 不变）。

export type AirportGroup = 'top' | 'premium' | 'balanced';

export interface AirportFact {
  label: string;
  value: string;
}

export interface RelatedAirport {
  slug: string;
  blurb: string;
}

export interface AirportSearchEntry {
  title: string;
  description: string;
  href: string;
  keywords: string;
}

/** 完整套餐阶梯的一档：价格/流量/设备/速率按官网或第三方资料原文，不编。 */
export interface PlanTier {
  name: string;
  price: string;
  traffic: string;
  devices?: string;
  speed?: string;
  note?: string;
}

/**
 * 详情页“购买前必看”逐项数据。未核实项如实写“未标明/未找到”，不编。
 * source: 'official' = 2026.12 官网登录核实；
 * 'third-party' = 第三方资料整理，未经官网逐家核实（详情页小字标注）。
 */
export interface AirportDetail {
  payment: string;
  refund: string;
  unlock: string;
  protocols: string;
  nodes: string;
  /** 每家单独的“适合谁” */
  fit: string;
  /** 每家单独的“不太适合谁” */
  notFit: string;
  /** 每家一句独特的劝退线 */
  warn: string;
  source: 'official' | 'third-party';
}

export interface Airport {
  slug: string;
  name: string;
  group: AirportGroup;
  groupLabel: string;
  /** 折合月价（数值，单位元/月）：月付原价、季付÷3、年付÷12；对比区默认按它升序 */
  monthlyValue: number;
  price: string;
  traffic: string;
  line: string;
  description: string;
  facts: AirportFact[];
  officialUrl: string;
  /** 仅年付/季付起步的机场才填：起付周期标签 */
  billing?: string;
  /** 仅年付/季付起步的机场才填：折合月价文案 */
  monthly?: string;
  /** 同类机场对比的 2 张卡：slug + 当页文案（各页文案原样搬运） */
  related: RelatedAirport[];
  /** Top 3 精选标记：pick 角标 + 核心优势文案 */
  top3?: { pick: string; advantage: string };
  searchDescription: string;
  searchKeywords: string;
  /** 索引页卡片描述 = line + cardSuffix（仅 MESL、SSRDOG、TAG 有月价后缀） */
  cardSuffix?: string;
  /** 完整套餐阶梯（详情页表格） */
  plans: PlanTier[];
  /** 套餐表下的补充说明（流量规则、优惠码、调价备注等） */
  plansNote?: string;
  /** 购买前必看逐项数据 */
  detail: AirportDetail;
  /** Review offers 的真实起步价（数字）与计费周期：月付原价、季付/年的起步档标价 */
  offer: { price: number; period: '月' | '季' | '年' };
}

export const GROUP_LABELS: Record<AirportGroup, string> = {
  top: '顶级',
  premium: '高端专线',
  balanced: '性价比均衡',
};

/** 按折合月价升序排列（与对比区现行顺序一致）。 */
export const AIRPORTS: Airport[] = [
  {
    slug: 'mesl',
    name: 'MESL',
    group: 'premium',
    groupLabel: '高端专线',
    monthlyValue: 12.92,
    price: '¥155/年起',
    traffic: '50G/月',
    line: 'BGP + IPLC / IEPL 专线，10Gbps 超大带宽，170+ 原生及家宽 IP。',
    description: '高端专线：10Gbps 超大带宽与纯净家宽 IP 专家。BGP + IPLC / IEPL 专线，170+ 原生及家宽 IP。',
    facts: [
      { label: '起步资费', value: '¥155/年（50G/月）' },
      { label: '物理线路', value: 'BGP + IPLC / IEPL 专线' },
      { label: '核心亮点', value: '10Gbps 超大带宽，170+ 原生及家宽 IP' },
      { label: '场景分组', value: '高端专线' },
    ],
    officialUrl: 'https://dash.makemesl.com/#/register?code=qNIhSDbI',
    billing: '仅年付起',
    monthly: '折合约 ¥12.9/月',
    related: [
      { slug: 'tag', blurb: '顶级：¥185/季 250G/月，海南-香港 IEPL。' },
      { slug: 'ssrdog', blurb: '高端专线：¥105/季 150G/月，深港 IEPL。' },
    ],
    top3: { pick: '年付大带宽', advantage: '10Gbps 超大带宽，170+ 原生及家宽 IP。' },
    searchDescription: '¥155/年 50G/月，10Gbps',
    searchKeywords: 'MESL 155 50G IPLC IEPL',
    cardSuffix: '年付折合约 ¥12.9/月。',
    plans: [
      { name: 'Premium 50G', price: '¥155/年', traffic: '50GB/月', devices: '5 台', speed: '10Gbps' },
      { name: 'Premium 100G', price: '¥72/季', traffic: '100GB/月', devices: '5 台', speed: '10Gbps' },
      { name: 'Premium 200G', price: '¥50/月', traffic: '200GB/月', devices: '5 台', speed: '10Gbps' },
      { name: 'Premium 300G', price: '¥70/月', traffic: '300GB/月', devices: '5 台', speed: '10Gbps' },
      { name: 'Premium 500G', price: '¥110/月', traffic: '500GB/月', devices: '5 台', speed: '10Gbps' },
      { name: 'Premium 1024G', price: '¥210/月', traffic: '1024GB/月', devices: '5 台', speed: '10Gbps' },
      { name: 'Premium Team', price: '¥599/月', traffic: '3072GB/月', devices: '20 台', speed: '10Gbps' },
      {
        name: 'Premium Enterprise',
        price: '¥1000/月',
        traffic: '1000GB/月',
        devices: '定制',
        speed: '10Gbps',
      },
      { name: '新疆优化 100G', price: '¥35/月', traffic: '100GB/月', devices: '5 台', speed: '10Gbps' },
      { name: '新疆优化 200G', price: '¥60/月', traffic: '200GB/月', devices: '5 台', speed: '10Gbps' },
    ],
    plansNote: '各套餐固定计费周期，无多档切换；均标 BGP+IPLC+IEPL、170+ 节点；标价即售价，未单独标明续费价。',
    detail: {
      payment: '支付宝、微信、支付宝（备用）、微信（备用），均收 5% 手续费；未见 USDT。',
      refund: '文档站内搜“退款”“试用”“支付”均无结果，未找到相关条款，未核实。',
      unlock: '套餐页标明解锁 Netflix 4K、Disney+、HBO Max、ChatGPT Plus、动画疯、TikTok；Claude 未标明。',
      protocols:
        '主协议 anytls，Shadowsocks 已弃用；官方客户端覆盖 Windows、macOS、iOS、Android、tvOS、Android TV、Linux、OpenWrt、梅林、HarmonyOS NEXT（ClashBox），另有 Mesl 自有客户端与 Clash Verge、Shadowrocket、Surge 教程。',
      nodes:
        '170+ 节点；家宽地区见 2026-10-27 文档（香港、澳门、台湾、日本、韩国、新加坡、马来西亚、泰国、越南、菲律宾、澳大利亚、新西兰、美国、加拿大、墨西哥、阿根廷、乌拉圭、厄瓜多尔、英国、德国、法国、奥地利、拉脱维亚、捷克、土耳其、巴林、哈萨克斯坦、埃塞俄比亚），以客户端实际显示为准。',
      fit: '预算充足、把机场当主力生产力工具、需要 10Gbps 大带宽与家宽 IP 的用户。',
      notFit: '想先月付试水的人——起步档只支持年付，先看清再下单。',
      warn: '起步档 ¥155/年只支持年付，不能先月付试水；退款条款官网查不到。',
      source: 'official',
    },
    offer: { price: 155, period: '年' },
  },
  {
    slug: 'yangfan',
    name: '扬帆云',
    group: 'balanced',
    groupLabel: '性价比均衡',
    monthlyValue: 19.99,
    price: '¥19.99/月起',
    traffic: '100GB',
    line: '公网中转 + IPLC 专线，4K/8K 极清播放。',
    description: '性价比均衡：4K/8K 高清流媒体播放首选。公网中转 + IPLC 专线，高码率极清优化。',
    facts: [
      { label: '起步资费', value: '¥19.99/月（100GB）' },
      { label: '物理线路', value: '公网中转 + IPLC 专线' },
      { label: '核心亮点', value: '4K/8K 极清播放，高码率极清优化' },
      { label: '场景分组', value: '性价比均衡' },
    ],
    officialUrl: 'https://yftg1.com/register?code=7yRKVWba',
    related: [
      { slug: 'erwan', blurb: '性价比均衡：¥24.99/月 100GB，IPLC + 隧道中转。' },
      { slug: 'jifeng', blurb: '性价比均衡：¥24.99/月 100GB，全节点 1.0x 透明倍率。' },
    ],
    top3: { pick: '均衡主力', advantage: '4K/8K 极清播放，高码率极清优化。' },
    searchDescription: '¥19.99/月 100GB，4K/8K 极清',
    searchKeywords: '扬帆 19.99 100GB IPLC',
    plans: [
      { name: 'LV1', price: '¥19.99/月', traffic: '100GB', devices: '2 台', speed: '200Mbps' },
      { name: 'LV2', price: '¥29.99/月', traffic: '200GB', devices: '3 台', speed: '300Mbps' },
      { name: 'LV3', price: '¥39.99/月', traffic: '400GB', devices: '3–4 台', speed: '500Mbps' },
      { name: 'LV4', price: '¥49.99/月', traffic: '700GB', devices: '6 台', speed: '2Gbps' },
      { name: '旗舰版·大流量', price: '¥88.99/月', traffic: '1200GB', devices: '6–8 台', speed: '不限速' },
    ],
    plansNote: 'LV1 于 2026 年 4 月从 ¥15.99 涨至 ¥19.99；另有不限时流量包（LV1 ¥119 一次性 100GB，用完为止）。',
    detail: {
      payment: '支付宝、微信（多站一致）。',
      refund: '免费试用不支持（多站一致）；退款条款具体内容未找到。',
      unlock:
        'Netflix、Disney+、ChatGPT、Claude（多站一致）；TVB、HBO、Gemini、Midjourney 各仅一站；TikTok 仅一站提到。',
      protocols:
        'V2Ray / VMess（多站一致）；线路说法不一（IEPL 专线 / 公网直连 / 隧道中转优化）；客户端说法冲突（官方 UniClash，站点代码 yangfan；或通用客户端均支持），以官网当前要求为准。',
      nodes: '50+ 个节点，8 个地区（美、日、韩、港、台、新、法、马来西亚）；2025 年开业。',
      fit: '看重 4K/8K 极清播放、想月付试水的用户。',
      notFit: '需要官方明确保障的解锁、或依赖第三方客户端的人——客户端要求各站说法冲突。',
      warn: '第三方资料：LV1 2026 年 4 月从 ¥15.99 涨到 ¥19.99；免费试用不支持，退款条款未找到。',
      source: 'third-party',
    },
    offer: { price: 19.99, period: '月' },
  },
  {
    slug: 'erwan',
    name: '尔湾云',
    group: 'balanced',
    groupLabel: '性价比均衡',
    monthlyValue: 24.99,
    price: '¥24.99/月起',
    traffic: '100GB',
    line: 'IPLC 专线 + 隧道中转，原生住宅 IP，支持月付。',
    description: '性价比均衡：月付试水与原生住宅 IP。IPLC 专线 + 隧道中转，原生住宅 IP。',
    facts: [
      { label: '起步资费', value: '¥24.99/月（100GB）' },
      { label: '物理线路', value: 'IPLC 专线 + 隧道中转' },
      { label: '核心亮点', value: '原生住宅 IP，支持月付' },
      { label: '场景分组', value: '性价比均衡' },
    ],
    officialUrl: 'https://erwan6.net/auth/register?code=fq9y1j',
    related: [
      { slug: 'mesl', blurb: '高端专线：¥155/年 50G/月，10Gbps 超大带宽。' },
      { slug: 'yangfan', blurb: '性价比均衡：¥19.99/月 100G，4K/8K 极清。' },
    ],
    top3: { pick: '原生住宅 IP 首选', advantage: '原生住宅 IP，支持月付试水。' },
    searchDescription: '¥24.99/月 100GB，IPLC + 隧道中转',
    searchKeywords: '尔湾 24.99 100GB IPLC',
    plans: [
      { name: '基础版', price: '¥24.99/月', traffic: '100GB', devices: '2 台', speed: '50Mbps' },
      { name: '标准版', price: '¥39.99/月', traffic: '200GB', devices: '3 台', speed: '140Mbps' },
      { name: '高级版', price: '¥49.99/月', traffic: '350GB', devices: '5 台', speed: '270Mbps' },
      { name: '旗舰版', price: '¥79.99/月', traffic: '600GB', devices: '8 台', speed: '500Mbps' },
      { name: '旗舰版 Max', price: '¥119.99/月', traffic: '1200GB', devices: '10 台', speed: '500Mbps' },
      {
        name: '独享定制（美国住宅 IP）',
        price: '¥200/月',
        traffic: '600GB',
        devices: '2 台',
        note: '6 个月起',
      },
    ],
    plansNote:
      '流量到期清零、不结转；年付 = 月价 ×12；优惠码 year69 / 2year65 / 3year60 / halfyear9（截至 12 月 31 日）。',
    detail: {
      payment: '支付宝（推荐）、微信支付（星星微信、小康两个通道，各限 ¥1~¥1000）、余额支付；未见信用卡、USDT。',
      refund: '文档中心搜不到退款条款；结算弹窗写“未先折算造成的损失不予补偿、不予退款”；官网未写免费试用。',
      unlock:
        '普通套餐未逐项标明 Netflix、Disney+、HBO Max、ChatGPT、Claude、TikTok；仅独享定制标注“流媒体 / ChatGPT / TikTok 全解锁”，文档称其“专为 ChatGPT/Claude 防封号”。',
      protocols:
        '节点名含 VLESS、V2Ray、anytls、hy2；订阅支持 Clash、SingBox、Surge、Shadowrocket、Stash、Quantumult X、V2RayN、Surfboard；官方 UniClash 客户端（站点代码 erwan）；Trojan、Shadowsocks 未见明确标注。',
      nodes: '约 95 个，8 个地区（香港、台湾、新加坡、日本、法国、美国、韩国、马来西亚）。',
      fit: '想要原生住宅 IP、日常看视频办公兼顾、愿意月付试水的用户。',
      notFit: '想上年付大流量、或对退款条款有硬性要求的人——官网没写退款条款。',
      warn: '官网最低档 ¥24.99/月起，没有更低的月付档；退款条款官网查不到，下单前想清楚。',
      source: 'official',
    },
    offer: { price: 24.99, period: '月' },
  },
  {
    slug: 'jifeng',
    name: '疾风云',
    group: 'balanced',
    groupLabel: '性价比均衡',
    monthlyValue: 24.99,
    price: '¥24.99/月起',
    traffic: '100GB',
    line: 'BGP 中转 + IPLC 专线，全节点 1.0x 透明倍率，每日签到领流量。',
    description: '性价比均衡：全节点 1.0x 透明倍率与每日签到领量。BGP 中转 + IPLC 专线，全节点 1.0x 透明扣费。',
    facts: [
      { label: '起步资费', value: '¥24.99/月（100GB）' },
      { label: '物理线路', value: 'BGP 中转 + IPLC 专线' },
      { label: '核心亮点', value: '全节点 1.0x 透明倍率，每日签到领流量' },
      { label: '场景分组', value: '性价比均衡' },
    ],
    officialUrl: 'https://jif637.net?code=uL6I',
    related: [
      { slug: 'yangfan', blurb: '性价比均衡：¥19.99/月 100G，4K/8K 极清。' },
      { slug: 'ssrdog', blurb: '高端专线：¥105/季 150G/月，深港 IEPL。' },
    ],
    searchDescription: '¥24.99/月 100GB，全节点 1.0x 透明倍率',
    searchKeywords: '疾风 24.99 100GB IPLC',
    plans: [
      { name: '基础版', price: '¥24.99/月', traffic: '100GB', devices: '3 台', speed: '最高 60M' },
      { name: '标准版', price: '¥39.99/月', traffic: '200GB', devices: '3 台', speed: '最高 150M' },
      { name: '高级版', price: '¥49.99/月', traffic: '350GB', devices: '5 台', speed: '最高 300M' },
      { name: '旗舰版', price: '¥79.99/月', traffic: '600GB', devices: '8 台', speed: '不限速' },
      { name: '旗舰版大流量', price: '¥119.99/月', traffic: '1200GB', devices: '10 台', speed: '不限速' },
    ],
    plansNote:
      '流量每 30 天重置（自购买日起），未用不结转；套餐可叠加；优惠码 halfyear9 / jf5169 / jff5165（截至 12 月 31 日），另有年付码 JF1111 7 折。',
    detail: {
      payment: '支付宝、微信支付、余额支付；未见信用卡、USDT。',
      refund: '首页“购买须知”写“新老用户均可 7 天无理由退款”；免费试用官网未写。',
      unlock:
        '官网只笼统写“解锁流媒体”“支持 AI 解锁”，Netflix、Disney+、HBO Max、ChatGPT、Claude、TikTok 均未逐项标明。',
      protocols:
        '商店页写支持 Clash / SSR / V2ray；节点设置页提到 V2Ray 节点 UUID；节点名中出现 anytls、hy2；官方 uniclash（站点代码 jifeng）+ Clash Verge、Clash Meta、Shadowrocket；Trojan、VLESS、Shadowsocks 未见明确标注。',
      nodes: '约 110 个，8 个地区（香港、台湾、新加坡、日本、法国、美国、韩国、马来西亚）。',
      fit: '看重全节点 1.0x 透明倍率、喜欢每日签到领流量的日常主力用户。',
      notFit: '需要逐项标明的流媒体 / AI 解锁、或对解锁有硬性要求的人——官网只写了笼统的“解锁流媒体”。',
      warn: '官网没逐项标明解锁清单，Netflix、ChatGPT 能不能用要自己实测；流量 30 天重置、不结转。',
      source: 'official',
    },
    offer: { price: 24.99, period: '月' },
  },
  {
    slug: 'ssrdog',
    name: 'SSRDOG',
    group: 'premium',
    groupLabel: '高端专线',
    monthlyValue: 35,
    price: '¥105/季起',
    traffic: '150GB/月',
    line: '深港 IEPL 专线，500Mbps，AnyTLS，阅后即焚订阅保护。',
    description: '高端专线：AnyTLS 新协议与 500Mbps 极速专线。深港 IEPL 专线，阅后即焚订阅保护。',
    facts: [
      { label: '起步资费', value: '¥105/季（150GB/月）' },
      { label: '物理线路', value: '深港 IEPL 专线' },
      { label: '核心亮点', value: '500Mbps 带宽，AnyTLS 协议，阅后即焚订阅保护' },
      { label: '场景分组', value: '高端专线' },
    ],
    officialUrl: 'https://st2.hosbb.com/#/register?code=gbLC6Z1R',
    billing: '仅季付起',
    monthly: '折合约 ¥35/月',
    related: [
      { slug: 'tag', blurb: '顶级：¥185/季 250G/月，海南-香港 IEPL。' },
      { slug: 'jifeng', blurb: '性价比均衡：¥24.99/月 100GB，BGP 中转 + IPLC 专线。' },
    ],
    searchDescription: '¥105/季 150GB/月，深港 IEPL',
    searchKeywords: 'SSRDOG 105 150GB IEPL AnyTLS',
    cardSuffix: '季付折合约 ¥35/月。',
    plans: [
      { name: '轻量', price: '¥105/季', traffic: '150GB/月', devices: '3 台', speed: '300Mbps' },
      { name: '标准', price: '¥135/季', traffic: '300GB/月', devices: '5 台', speed: '500Mbps' },
    ],
    plansNote: '2026 年 4 月取消月付、季付起步（两站一致）；旧月付版 ¥25/150GB 已停。',
    detail: {
      payment: '支付宝、微信（仅一站明确）。',
      refund: '注册送 3G / 12–24 小时试用（多站一致）；退款说法仅一站（24 小时内无条件退款）且可信度低。',
      unlock: 'Netflix、Disney+、YouTube、ChatGPT（多站一致）；HBO Max、TikTok 两站；Claude 仅一站。',
      protocols:
        'Shadowsocks（多站一致）；2026 年一站称转向 AnyTLS + 专线；官方定制一键客户端（Android、Mac、Windows）+ Clash、Shadowrocket 等；订阅链接阅后即焚（2026 年 6 月更新，一站）。',
      nodes:
        '节点数说法冲突（66+ vs 15+)；地区：香港、台湾、新加坡、日本、美国、英国、韩国、加拿大；2022 年成立；线路 IPLC/IEPL 专线。',
      fit: '预算中等、想用季付、看重深港 IEPL 与阅后即焚订阅保护的用户。',
      notFit: '想月付试水的人——2026 年 4 月起已取消月付，季付起步。',
      warn: '第三方资料：2026 年 4 月已取消月付，季付 ¥105 起；退款说法仅一站且可信度低。',
      source: 'third-party',
    },
    offer: { price: 105, period: '季' },
  },
  {
    slug: 'tag',
    name: 'TAG Internet',
    group: 'top',
    groupLabel: '顶级',
    monthlyValue: 61.67,
    price: '¥185/季起',
    traffic: '250G/月',
    line: '海南-香港 IEPL 专线，全球 100+ 国家冷门节点，原生住宅 IP。',
    description: '顶级：全球 100+ 国家冷门节点漫游王。海南-香港 IEPL 专线，稀缺本地家宽原生 IP。',
    facts: [
      { label: '起步资费', value: '¥185/季（250G/月）' },
      { label: '物理线路', value: '海南-香港 IEPL 专线' },
      { label: '核心亮点', value: '全球 100+ 国家冷门节点，原生住宅 IP' },
      { label: '场景分组', value: '顶级' },
    ],
    officialUrl: 'https://tagss.pro/#/auth/IU7uKdqf',
    billing: '仅季付起',
    monthly: '折合约 ¥61.7/月',
    related: [
      { slug: 'mesl', blurb: '高端专线：¥155/年 50G/月，10Gbps。' },
      { slug: 'ssrdog', blurb: '高端专线：¥105/季 150G/月，深港 IEPL。' },
    ],
    searchDescription: '¥185/季 250G/月，海南-香港 IEPL',
    searchKeywords: 'TAG 185 250G IEPL',
    cardSuffix: '季付折合约 ¥61.7/月。',
    plans: [
      {
        name: 'Special',
        price: '¥162/年',
        traffic: '200GB/年',
        devices: '5 台',
        note: '全年总量、手动重置 ¥92/次',
      },
      { name: 'Bronze', price: '¥185/季', traffic: '250GB/月', devices: '10 台' },
      { name: 'Silver', price: '¥114/月', traffic: '500GB/月', devices: '10 台' },
      { name: 'Gold', price: '¥219/月', traffic: '999GB/月', devices: '10 台' },
      { name: 'Team', price: '¥658/月', traffic: '3000GB/月', devices: '30 台' },
      { name: '私人节点定制', price: '¥999/月起', traffic: '1TB/月', note: '每月 1TB' },
    ],
    plansNote:
      '各来源价格相差 ¥5–10/档，以 2026 年更新的 jichangce.com 为最新；Special 的 200GB 是全年总量，不是每月重置。',
    detail: {
      payment: '支付宝、微信、USDT（多站一致；USDT 有手续费）。',
      refund: '不提供退款服务（仅一站）；免费试用未找到。',
      unlock:
        'Netflix、Disney+、Hulu、HBO、DAZN；ChatGPT、Claude、Gemini（多站一致）；TikTok 不保证可用；仅限中国大陆使用，海外及新疆不可用（一站）。',
      protocols:
        'Shadowsocks（多站一致）；电脑与安卓一键专属客户端，iOS 用 Shadowrocket；支持第三方订阅链接与软路由；支持 UDP。',
      nodes:
        '100+ 国家和地区，250+ 条线路（多站一致；另一说法 330+)；地区：香港、日本、新加坡、美国、台湾、韩国、马来西亚、泰国、英国、德国、法国、加拿大、阿根廷、巴西。',
      fit: '需要 100+ 国家冷门节点、原生住宅 IP、预算充足的漫游型用户。',
      notFit: '想用 TikTok、人在海外或新疆的用户——TikTok 不保证可用，且仅限中国大陆使用。',
      warn: '第三方资料：不提供退款服务的说法仅一站；Special 档 200GB 是全年总量、不是每月重置。',
      source: 'third-party',
    },
    offer: { price: 185, period: '季' },
  },
  {
    slug: 'wgetcloud',
    name: 'WgetCloud',
    group: 'top',
    groupLabel: '顶级',
    monthlyValue: 99,
    price: '¥99/月起',
    traffic: '230G',
    line: '华为云 BGP + IEPL 专线，企业级 SLA。解锁 Netflix / Disney+ / HBO Max / ChatGPT / Claude。',
    description: '顶级：商务办公与企业级 SLA 标杆。华为云 BGP + IEPL 专线，企业级 SLA 保障，单节点严格限额 400 人。',
    facts: [
      { label: '起步资费', value: '¥99/月（230G）' },
      { label: '物理线路', value: '华为云 BGP + IEPL 专线，自建骨干 BGP / IEPL 跨境' },
      { label: '核心亮点', value: '企业级 SLA 保障，单节点严格限额 400 人' },
      { label: '解锁能力', value: '全系深度解锁 Netflix、Disney+、HBO Max、ChatGPT、Claude' },
      { label: '适用人群', value: '外贸企业跨境协作、SLA 高可用保障、跨国高频视频会议与核心商务团队' },
    ],
    officialUrl: 'https://invite.wgetcloud.ltd/auth/register?code=3JoxCs',
    related: [
      { slug: 'jifeng', blurb: '性价比均衡：¥24.99/月 100GB，BGP 中转 + IPLC 专线。' },
      { slug: 'tag', blurb: '顶级：¥185/季 250G/月，海南-香港 IEPL。' },
    ],
    searchDescription: '¥99/月 230G，华为云 BGP + IEPL 专线',
    searchKeywords: 'WgetCloud 99 230G BGP IEPL Netflix',
    plans: [
      { name: '基础', price: '¥297/季', traffic: '230GB/月', note: '月付 ¥79/月 160GB' },
      { name: '优质', price: '¥327/季', traffic: '250GB/月', note: '月付 ¥89/月 180GB' },
      { name: '精品', price: '¥357/季', traffic: '270GB/月', note: '月付 ¥99/月 200GB' },
    ],
    plansNote:
      '2026-11-23 最新核对（tuijianvpn）；季付价格多站说法冲突（¥225/¥253/¥281 为更早快照）；3/4/5 指同时在线公网 IP 数；个人套餐禁止多人共享，新疆不可用；2026 年 3 月涨价约 20%。',
    detail: {
      payment: '支付宝（多站一致）；微信、USDT 各仅一站明确。',
      refund: '两来源直接矛盾（7 天退款 vs 不支持转让或退款），未找到；免费试用说法不一。',
      unlock:
        'Netflix、Disney+、ChatGPT 按节点 / 地区而异（多站提到但注明不保证现时可用）；Claude 仅一站；HBO Max 两站；TikTok 仅一站；欧洲节点多数不支持 Netflix。',
      protocols:
        'Trojan（多站一致；2023 年已取消 Shadowsocks、Vmess）；官方定制客户端（Windows、macOS）；第三方 Clash、Shadowrocket、Surge、Quantumult X、v2rayN、Surfboard 一键导入。',
      nodes:
        '实测 62 个节点（2026-09-20）；精品档 19 个地区；线路 BGP 入口 + 亚马逊 Global Accelerator 专线；2021 年开业。',
      fit: '外贸企业跨境协作、需要企业级 SLA 与高并发连接的商务团队。',
      notFit: '预算有限、想先低价试水的人——起步 ¥99/月，且欧洲节点多数不支持 Netflix。',
      warn: '第三方资料：退款两来源直接矛盾（7 天退款 vs 不支持退款）；解锁按节点而异，不保证现时可用。',
      source: 'third-party',
    },
    offer: { price: 99, period: '月' },
  },
];

/** Top 3 精选的展示顺序（与现行 AirportCompare 的 TOP3 顺序一致）。 */
export const TOP3_ORDER = ['erwan', 'yangfan', 'mesl'] as const;

/**
 * 搜索索引里机场条目的现行顺序（按原 search-index.ts 的条目顺序原样保留，
 * 不按折合月价重排，避免搜索结果顺序无故变化）。
 */
export const AIRPORT_SEARCH_ORDER = ['wgetcloud', 'mesl', 'tag', 'ssrdog', 'erwan', 'yangfan', 'jifeng'] as const;

export function getAirportBySlug(slug: string): Airport | undefined {
  return AIRPORTS.find((a) => a.slug === slug);
}

export function getAirportsSortedByMonthlyValue(): Airport[] {
  return [...AIRPORTS].sort((a, b) => a.monthlyValue - b.monthlyValue);
}

export function getGroupCounts(): Record<AirportGroup, number> {
  const counts: Record<AirportGroup, number> = { top: 0, premium: 0, balanced: 0 };
  for (const a of AIRPORTS) counts[a.group] += 1;
  return counts;
}

export function getTop3(): { airport: Airport; pick: string; advantage: string }[] {
  return TOP3_ORDER.map((slug) => {
    const airport = getAirportBySlug(slug)!;
    return { airport, pick: airport.top3!.pick, advantage: airport.top3!.advantage };
  });
}

export function getRelatedAirports(airport: Airport): { airport: Airport; blurb: string }[] {
  return airport.related.map((r) => ({ airport: getAirportBySlug(r.slug)!, blurb: r.blurb }));
}

export function getAirportSearchEntry(airport: Airport): AirportSearchEntry {
  // 中文名直接拼（尔湾云机场测评），拉丁名中间留空格（WgetCloud 机场测评）——与现行搜索索引一致。
  const title = /[㐀-鿿]/.test(airport.name) ? `${airport.name}机场测评` : `${airport.name} 机场测评`;
  return {
    title,
    description: airport.searchDescription,
    href: `/reviews/airport/${airport.slug}/`,
    keywords: airport.searchKeywords,
  };
}

/** 索引页卡片描述 = 对比区线路文案 + 月价后缀（仅 MESL、SSRDOG 有后缀）。 */
export function getAirportCardDescription(airport: Airport): string {
  return airport.line + (airport.cardSuffix ?? '');
}
