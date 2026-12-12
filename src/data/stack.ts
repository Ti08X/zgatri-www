export interface StackSku {
  name: string;
  price: string;
}

export interface StackCoupon {
  label: string;
  code: string;
}

export interface StackItem {
  id: string;
  name: string;
  category: 'vps' | 'network' | 'tool';
  categoryLabel: string;
  badge?: string;
  badgeType?: 'accent' | 'ok' | 'default';
  description: string;
  skus?: StackSku[];
  coupons?: StackCoupon[];
  note?: string;
  fitFor: string;
  url: string;
  linkLabel: string;
  reportUrl?: string;
  reportLabel?: string;
}

export const STACK_ITEMS: StackItem[] = [
  {
    id: 'tianjiyun',
    name: '天机云 · AI 专用机场',
    category: 'network',
    categoryLabel: '机场 / 线路',
    badge: '主力自用',
    badgeType: 'accent',
    description:
      '专为 AI 服务优化的机场线路，日常跑 Claude、Gemini 等海外 AI 工具稳定顺手。按需求分两档套餐：个人畅享只含普通节点，AI 住宅版包含住宅节点（住宅节点 3 倍倍率）。',
    skus: [
      { name: '个人畅享（普通节点，不含住宅）', price: '¥19 / 月' },
      { name: 'AI 住宅（含住宅节点 · 3x 倍率）', price: '¥39 / 月' }
    ],
    coupons: [
      { label: '月付 95 折', code: 'oyS1cfFK' },
      { label: '季/半年 9 折', code: 'QjiBZDVT' },
      { label: '年付 8 折', code: 'XBD3X01j' }
    ],
    fitFor: '适合：AI 工具日常与防风控',
    url: 'https://cn-panel.tianjiyun.org/?code=5R8owmVe',
    linkLabel: '直达面板 ↗'
  },
  {
    id: 'v6vps-hk',
    name: 'v6vps · 香港三网优化 VPS',
    category: 'vps',
    categoryLabel: 'VPS 服务器',
    badge: '三网优化',
    badgeType: 'ok',
    description:
      '香港节点，电信 CN2、联通 9929、移动 CMIN2 回程优化，配 10GB SSD、KVM 架构与独享 IPv4（流量双向计费）。适合亚太低延迟办公、业务中转、轻量建站或挂脚本，晚高峰表现稳。',
    skus: [
      { name: '1C / 1G / 300Mbps / 500GB（原 $5.99）', price: '$4.79 / 月' },
      { name: '2C / 2G / 500Mbps / 1TB（原 $19.90）', price: '$15.92 / 月' }
    ],
    coupons: [{ label: '8 折循环', code: 'V4CN80' }],
    note: '提示：基础版性价比最高；新商家建议先月付体验。',
    fitFor: '适合：低延迟建站 / 中转 / 挂脚本',
    url: 'https://my.v6vps.com/aff/101591',
    linkLabel: '前往官网 ↗',
    reportUrl: 'https://nodequality.com/r/Td8qTgiiNI7d6fupEVckvAgToTxb6Qoe',
    reportLabel: '晚高峰实测报告 ↗'
  },
  {
    id: 'tool-tailscale',
    name: 'Tailscale 私有内网',
    category: 'tool',
    categoryLabel: '组网工具',
    badge: '免费够用',
    badgeType: 'ok',
    description:
      '零配置把 Mac、手机与云服务器连成一张加密内网，SSH 和内部服务完全不暴露公网，安全省心。',
    fitFor: 'tailscale.com',
    url: 'https://tailscale.com',
    linkLabel: '官网 ↗'
  },
  {
    id: 'tool-cloudflare',
    name: 'Cloudflare Pages + Workers',
    category: 'tool',
    categoryLabel: '托管部署',
    badge: '零服务器费',
    badgeType: 'ok',
    description:
      '轻量静态站、文档与定时同步脚本的免费托管方案，自带全球 CDN 与 HTTPS，个人免费额度很宽裕。',
    fitFor: 'cloudflare.com',
    url: 'https://www.cloudflare.com',
    linkLabel: '官网 ↗'
  }
];
