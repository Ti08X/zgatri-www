import { SITE } from './site';

export interface ProductCardItem {
  id: string;
  name: string;
  badge: string;
  featured?: boolean;
  summary: string;
  delivery: string;
  priceHint: string;
  highlights: string[];
  /** 个人自助卡网链接（后续有具体商品直链时直接替换此字段即可） */
  shopUrl: string;
  /** 企业/报销可开票卡网链接（留空则仅展示个人自助按钮） */
  tradeUrl?: string;
  /** 关联教程 slug（对应 /guides/<slug>/） */
  guideSlug?: string;
}

const withUtm = (baseUrl: string, campaign: string) =>
  `${baseUrl}/?utm_source=zgatri&utm_medium=card&utm_campaign=${campaign}`;

export const PRODUCTS: ProductCardItem[] = [
  {
    id: 'chatgpt-plus',
    name: 'ChatGPT Plus / Pro 原号代订阅',
    badge: '最热门',
    featured: true,
    summary: '支持给自己的原 OpenAI 账号升级 Plus 或 Pro 档位，保留历史对话与自定义 GPT，全程无需提供账号密码。',
    delivery: '自助发卡 · Session 激活',
    priceHint: '实时价以卡网为准',
    highlights: ['原号直充非共享', '免提供登录密码', '24h 自动发卡密'],
    shopUrl: withUtm(SITE.links.shop, 'chatgpt-plus'),
    tradeUrl: withUtm(SITE.links.trade, 'chatgpt-plus'),
    guideSlug: 'ai-subscription-guide'
  },
  {
    id: 'claude-pro',
    name: 'Claude Pro / Max 独立代订阅',
    badge: '开发首选',
    summary: '面向日常深度写作与 Claude Code 编程需求，支持独立账号升级，站内配套干净网络线路与防封号实操建议。',
    delivery: '独立原号 · 按指引交付',
    priceHint: '实时价以卡网为准',
    highlights: ['独立账号不拼车', '支持 Pro / Max 档位', '附防风控线路建议'],
    shopUrl: withUtm(SITE.links.shop, 'claude-pro'),
    tradeUrl: withUtm(SITE.links.trade, 'claude-pro'),
    guideSlug: 'ai-network-routing-pitfalls'
  },
  {
    id: 'gemini-pro',
    name: 'Gemini AI Pro / Ultra 代订阅',
    badge: '多模态 / 高配',
    summary: '覆盖 Google AI Pro 与高额度 Ultra 档位，省去美区卡段拒付和免税州账单地址折腾，个人或团队均可按需选择。',
    delivery: '官方合规通道交付',
    priceHint: '实时价以卡网为准',
    highlights: ['支持 Pro / Ultra 档位', '无需海外信用卡', '支持企业报销开票'],
    shopUrl: withUtm(SITE.links.shop, 'gemini-pro'),
    tradeUrl: withUtm(SITE.links.trade, 'gemini-pro'),
    guideSlug: 'ai-subscription-guide'
  },
  {
    id: 'codex-sms',
    name: 'Codex / 海外 AI 配套与接码',
    badge: '开发者配套',
    summary: '解决海外 AI 工具注册验证、收不到验证码或开发者 API 中转等常见卡点，按需自助下单即取即用。',
    delivery: '自助下单 · 即时交付',
    priceHint: '实时价以卡网为准',
    highlights: ['覆盖常见 AI 验证场景', '自助下单免等待', '适合开发者自用'],
    shopUrl: withUtm(SITE.links.shop, 'codex-sms'),
    guideSlug: 'personal-ai-hub-practice'
  }
];

export const DEFAULT_GUIDE_PRODUCT_IDS = ['chatgpt-plus', 'claude-pro'];

export function getProductsByIds(ids?: string[]): ProductCardItem[] {
  const targetIds = ids && ids.length > 0 ? ids : DEFAULT_GUIDE_PRODUCT_IDS;
  const map = new Map(PRODUCTS.map((p) => [p.id, p]));
  const matched = targetIds
    .map((id) => map.get(id))
    .filter((item): item is ProductCardItem => Boolean(item));
  return matched.length > 0 ? matched : PRODUCTS.slice(0, 2);
}
