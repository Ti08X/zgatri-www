import { SITE } from './site';

export type PlatformId = 'chatgpt' | 'claude' | 'gemini' | 'codex';

export interface SkuItem {
  id: string;
  platformId: PlatformId;
  name: string;
  tier: string;
  desc: string;
  badge?: string;
  featured?: boolean;
  shopPrice?: string;
  shopUrl?: string;
  tradePrice?: string;
  tradeUrl?: string;
  prerequisite?: string;
}

export interface PlatformProduct {
  id: PlatformId;
  vendor: string;
  shortName: string;
  name: string;
  subtitle: string;
  iconKey: 'gpt' | 'claude' | 'gemini' | 'codex';
  badge?: string;
  featured?: boolean;
  startingPrice: string;
  priceUnit: string;
  delivery: string;
  summary: string;
  highlights: string[];
  prerequisites: string[];
  defaultShopUrl: string;
  defaultTradeUrl?: string;
  guideSlugs: string[];
  faqs: Array<{ q: string; a: string }>;
  skus: SkuItem[];
}

export const PRODUCTS: PlatformProduct[] = [
  {
    id: 'chatgpt',
    vendor: 'OpenAI',
    shortName: 'ChatGPT',
    name: 'ChatGPT Plus / Pro 原号代订阅与成品方案',
    subtitle: 'Go / Plus / Pro 5x·10x·25x 全档位',
    iconKey: 'gpt',
    badge: '最热门',
    featured: true,
    startingPrice: '¥50',
    priceUnit: '/月起',
    delivery: '自助发卡 · Session 激活',
    summary:
      '覆盖入门 Go、主力 Plus 与高阶 Pro 5x/10x/25x 原号代订阅，以及双质保成品号；全程免提供官方密码，保留原号历史对话与自定义 GPT。',
    highlights: ['原账号升级，保留历史对话', 'Session 激活，不碰登录密码', '24 小时自动发卡密即用'],
    prerequisites: [
      '原号代订阅仅适用于当前无未到期订阅（Go / Plus / Pro）的普通账号，不可叠加覆盖。',
      '若账号此前通过 iOS App Store 或 Google Play 订阅过，需等官方彻底过期 2–5 天后再提交激活。',
      '获取 Session 时在同一浏览器访问 chatgpt.com/api/auth/session 复制完整 JSON，激活过程中切勿退出登录。',
      '不建议全新注册空号直接上 Pro 高倍率档位；成品号收到后建议尽快在设置里换绑自己的邮箱。'
    ],
    defaultShopUrl: 'https://catfk.com/item/2kpxaj',
    defaultTradeUrl: 'https://zgatri.trade/products/chatgpt-plus',
    guideSlugs: [
      'chatgpt-jiangzhi-fenghao-paicha-2026',
      'chatgpt-session-token-guide',
      'ai-subscription-guide',
      'ai-subscription-invoice-reimbursement-guide'
    ],
    faqs: [
      {
        q: 'ChatGPT 原号代订阅需要提供 OpenAI 账号密码吗？',
        a: '不需要。个人自助卡密仅需官方登录后的临时 Session JSON 即可完成升级，全程不触碰登录密码，原号聊天记录与项目完整保留。'
      },
      {
        q: 'Plus 和 Pro 5x / 10x / 25x 该怎么选？',
        a: '日常写作、整理资料、轻度编程选 Plus（自助参考价 ¥125/月）即可；高频写代码与长任务按预算选 Pro 5x（100 档）、10x（200 档）或顶配 25x（500 档）。'
      },
      {
        q: '个人自助站和可开票通道价格有什么区别？',
        a: '两个卡网独立结算：catfk.com/shop/zgatri 面向个人快速自助（不可开票），zgatri.trade 支持企业采购与个人报销开票（普票 3% / 专票 4%），实时价与库存以对应商品页为准。'
      }
    ],
    skus: [
      {
        id: 'chatgpt-plus-ph',
        platformId: 'chatgpt',
        name: 'ChatGPT Plus 月卡（原号菲区）',
        tier: 'Plus 月卡 · 主推',
        badge: '最热门',
        featured: true,
        desc: '正规官方渠道原号开通，24 小时自助发卡密 + Session 激活，支持官网下载账单与收据，质保 30 天。',
        shopPrice: '¥125',
        shopUrl: 'https://catfk.com/item/2kpxaj',
        tradePrice: '¥135',
        tradeUrl: 'https://zgatri.trade/products/chatgpt-plus',
        prerequisite: '仅限当前无未到期订阅的账号，免账密 Session 激活，质保 30 天。'
      },
      {
        id: 'chatgpt-plus-ios',
        platformId: 'chatgpt',
        name: 'ChatGPT Plus 月卡（iOS 礼品卡开票版）',
        tier: 'Plus 月卡 · iOS 通道',
        badge: '可开票',
        desc: '通过正规 iOS 礼品卡渠道完成官方订阅，适合需要公司报销或偏好 App Store 渠道的个人原号。',
        tradePrice: '¥150',
        tradeUrl: 'https://zgatri.trade/products/chatgpt%20plus',
        prerequisite: '拍下后按指引立即激活，勿囤货；仅限当前无有效订阅账号。'
      },
      {
        id: 'chatgpt-go',
        platformId: 'chatgpt',
        name: 'ChatGPT Go 月卡（轻度入门）',
        tier: 'Go 轻享档',
        desc: '印区官方卡密自助激活，适合日常轻度对话与资料检索，门槛最低的官方订阅档位，质保 1 个月。',
        shopPrice: '¥50',
        shopUrl: 'https://catfk.com/item/j45u8m',
        prerequisite: '仅限无订阅账号；升级 Go 后当月无法再叠加覆盖 Plus。'
      },
      {
        id: 'chatgpt-pro-5x',
        platformId: 'chatgpt',
        name: 'ChatGPT Pro 5x（官方 Pro 100 档）',
        tier: 'Pro 5x · 100 档',
        desc: '适合重度研究与开发入门，比 Plus 提供更高额度与算力上限，自助发卡密或走开票通道均可。',
        shopPrice: '¥680',
        shopUrl: 'https://catfk.com/item/7d6gkw',
        tradePrice: '¥690',
        tradeUrl: 'https://zgatri.trade/products/chatgpt-pro-5x-chile',
        prerequisite: '仅限无未到期订阅的 Free 账号，不建议新注册空号直接拍 Pro。'
      },
      {
        id: 'chatgpt-pro-5x-ios',
        platformId: 'chatgpt',
        name: 'ChatGPT Pro 5x（iOS 礼品卡开票版）',
        tier: 'Pro 5x · iOS 通道',
        badge: '可开票',
        desc: '正规 iOS 礼品卡通道升级 Pro 5x 档位，支持开具企业报销凭证，质保 30 天订阅稳定。',
        tradePrice: '¥700',
        tradeUrl: 'https://zgatri.trade/products/chatgpt%205x%20pro',
        prerequisite: '拍下后立即激活勿囤货，下单前确认当前账号无其余订阅。'
      },
      {
        id: 'chatgpt-pro-10x',
        platformId: 'chatgpt',
        name: 'ChatGPT Pro 10x（官方 Pro 200 档）',
        tier: 'Pro 10x · 200 档',
        badge: '主力高配',
        desc: '写代码与长任务主力档位，大幅提升高阶模型与 Codex 使用上限，自助与开票通道同价。',
        shopPrice: '¥1280',
        shopUrl: 'https://catfk.com/item/8o22fx',
        tradePrice: '¥1280',
        tradeUrl: 'https://zgatri.trade/products/chatgpt%20pro%2010x',
        prerequisite: '原号直接开通，下单前请确保账号当前无未到期会员。'
      },
      {
        id: 'chatgpt-pro-25x',
        platformId: 'chatgpt',
        name: 'ChatGPT Pro 25x（官方 Pro 500 档）',
        tier: 'Pro 25x · 顶配 500',
        desc: '官方旗舰最高倍率额度，面向全天候高强度工程任务与团队科研场景，支持个人自助与企业开票。',
        shopPrice: '¥3250',
        shopUrl: 'https://catfk.com/item/h8nuzm',
        tradePrice: '¥3400',
        tradeUrl: 'https://zgatri.trade/products/chatgpt-pro-25x-chile',
        prerequisite: '顶配档位建议用常用老号开通，确认无在途订阅后再下单。'
      },
      {
        id: 'chatgpt-plus-ready-1m',
        platformId: 'chatgpt',
        name: 'ChatGPT Plus 成品号（1 个月 · 双质保）',
        tier: '成品号 · 1 个月',
        desc: '包含独立账号与官方激活卡密，下单现开有账单，支持后续续费与换绑自己邮箱，质保订阅+封号。',
        shopPrice: '¥75',
        shopUrl: 'https://catfk.com/item/rjx2rp',
        prerequisite: '收到后建议踢出其他设备并尽快在设置里换绑自己邮箱，勿随意关闭 MFA。'
      },
      {
        id: 'chatgpt-plus-ready-2m',
        platformId: 'chatgpt',
        name: 'ChatGPT Plus 成品号（2 个月 · 双质保）',
        tier: '成品号 · 2 个月',
        desc: '正规月卡连充 2 个月成品号方案，含双质保（保订阅+保封号），支持换绑与后续续费。',
        shopPrice: '¥160',
        shopUrl: 'https://catfk.com/item/98tbgs',
        prerequisite: '收到后按指引完成激活与邮箱换绑，保持稳定网络环境使用。'
      },
      {
        id: 'chatgpt-plus-ready-3m',
        platformId: 'chatgpt',
        name: 'ChatGPT Plus 成品号（3 个月 · 双质保）',
        tier: '成品号 · 3 个月',
        desc: '适合一季度省心自用，含账号与卡密、官方账单可查、支持换绑邮箱与双质保。',
        shopPrice: '¥280',
        shopUrl: 'https://catfk.com/item/e37il4',
        prerequisite: '收到后尽快换绑为本人常用邮箱并妥善保存 2FA 信息。'
      }
    ]
  },
  {
    id: 'claude',
    vendor: 'Anthropic',
    shortName: 'Claude',
    name: 'Claude Pro / Max 原号代订阅与 API 中转额度',
    subtitle: 'Pro / Max 5x / Claude Code $100 API',
    iconKey: 'claude',
    badge: '开发主力',
    startingPrice: '¥100',
    priceUnit: '起',
    delivery: '原号 KYC 自助 / API 中转',
    summary:
      '提供个人原号 Claude Pro / Max 5x 自助代订阅（需先过护照 KYC），以及无需个人 Claude 官方账号的 Claude Code $100 中转额度（可开票）。',
    highlights: ['原号升级不拼车，拒绝共享号', '先过 KYC 再拍不踩雷', '提供 API 中转备选'],
    prerequisites: [
      '拍 Claude Pro 或 Max 5x 原号代订阅前，账号必须先完成 KYC（地区选中国大陆并用护照验证），未过 KYC 无法开通。',
      'Anthropic 近期风控较严，原号卡密商品「质保订阅周期不保封号」（遇掉订阅按规则售后，封号不在质保范围）。',
      '日常使用务必固定干净的家宽或独立住宅出口，避免频繁跨区跳 IP。',
      '如果不想折腾 KYC 或担心封号影响代码开发，推荐直接选择 $100 API 中转额度（¥100，可开票，无需个人 Claude 官方账号）。'
    ],
    defaultShopUrl: 'https://catfk.com/item/ve83qw',
    defaultTradeUrl: 'https://zgatri.trade/products/Claude-100',
    guideSlugs: [
      'claude-pro-max-guonei-dingyue-2026',
      'claude-kyc-verification-guide',
      'ai-network-routing-pitfalls',
      'ai-subscription-invoice-reimbursement-guide'
    ],
    faqs: [
      {
        q: '为什么 Claude Pro / Max 拍之前必须先过 KYC？',
        a: '近期 Anthropic 对支付与新订阅账号触发身份验证的概率极高，未通过 KYC 的账号在兑换激活阶段会直接被官方拦截无法到账，因此务必先选中国大陆用护照过完 KYC 再下单。'
      },
      {
        q: '担心 Claude 封号影响 Claude Code 编程怎么办？',
        a: '可以选择开票通道里的「Claude 中转站 $100 额度（¥100）」，按 Token 消耗扣费、支持 Opus/Fable 满血模型与 Claude Code，没有官方账号 KYC 和封号风险，还能开发票报销。'
      }
    ],
    skus: [
      {
        id: 'claude-pro',
        platformId: 'claude',
        name: 'Claude Pro 月卡（原号自助）',
        tier: 'Pro 月卡',
        badge: '独立原号',
        featured: true,
        desc: '充到你自己的 Claude 账号（非共享、非镜像），免交登录密码，30 天订阅周期质保。',
        shopPrice: '¥157',
        shopUrl: 'https://catfk.com/item/ve83qw',
        prerequisite: '必须先完成 KYC（选中国大陆用护照），质保订阅不保封号，介意风控请选 API 额度。'
      },
      {
        id: 'claude-max-5x',
        platformId: 'claude',
        name: 'Claude Max 5x 月卡（5 倍用量）',
        tier: 'Max 5x 高配',
        desc: '官方 Pro 5 倍对话与上下文额度，适合高频使用 Claude Code 或重度长文档分析用户。',
        shopPrice: '¥790',
        shopUrl: 'https://catfk.com/item/ieln51',
        prerequisite: '必须先完成 KYC（选中国大陆用护照），质保掉订阅不保封号。'
      },
      {
        id: 'claude-api-100',
        platformId: 'claude',
        name: 'Claude API 中转 $100 额度（满血 CC）',
        tier: 'API $100 额度',
        badge: '可开票',
        desc: '面向 Claude Code 与 API 开发场景，支持满血高阶模型按量扣费，无需个人 Claude 官方账号。',
        tradePrice: '¥100',
        tradeUrl: 'https://zgatri.trade/products/Claude-100',
        prerequisite: '本商品为中转站 $100 使用额度，非官方网页 Pro 会员，支持企业报销开票。'
      }
    ]
  },
  {
    id: 'gemini',
    vendor: 'Google',
    shortName: 'Gemini',
    name: 'Gemini AI Pro / Ultra 原号代订阅',
    subtitle: 'Pro 5TB / Ultra 5x 20TB / Ultra 20x 30TB',
    iconKey: 'gemini',
    badge: '高配云空间',
    startingPrice: '¥138',
    priceUnit: '/月起',
    delivery: '官方渠道原号开通',
    summary:
      '涵盖个人性价比高的 Gemini Pro 5TB 与美区旗舰 Ultra 5x / 20x（最高附赠 30TB Google One 云空间与 2.5 万 Flow 点数），均充入本人谷歌账号。',
    highlights: ['免海外卡与免税州地址折腾', '个人独享非家庭组', '支持 Pro 及 20x Ultra 顶配'],
    prerequisites: [
      '仅限当前无 Google AI / Google One 活跃会员的 Free 账号，已有订阅不可直接覆盖。',
      '下单前必须前往 payments.google.com 关闭所有付款资料，并退出/解绑家庭组付款方式。',
      '关闭付款资料前，请先取消活跃的 Play / Google One 订阅、结清未付订单并花完 Play 余额。',
      '使用时避开香港及大陆直连 IP，固定美/日/新/台等官方支持地区的干净节点。'
    ],
    defaultShopUrl: 'https://catfk.com/item/vwqegm',
    defaultTradeUrl: 'https://zgatri.trade/products/gemini-ultra-5x-ios',
    guideSlugs: [
      'gemini-ultra-pro-guonei-kaitong-2026',
      'gemini-close-payments-profile-guide',
      'ai-network-routing-pitfalls',
      'ai-subscription-invoice-reimbursement-guide'
    ],
    faqs: [
      {
        q: '为什么开通 Gemini 前一定要关闭 Google 付款资料？',
        a: '谷歌账号若绑定过旧的付款资料或处于家庭组中，会导致官方升级通道地区冲突或直接拒付。按站内教程先关闭旧付款资料并退出家庭组，成功率最高。'
      },
      {
        q: 'Gemini Ultra 5x 和 20x 主要差在哪里？',
        a: '两者均为美区官方渠道原号开通，Ultra 5x 含 20TB 云空间与每月 1 万 Flow 视频创作点数；Ultra 20x 含 30TB 云空间、每月 2.5 万 Flow 点数及最高模型调用上限。'
      }
    ],
    skus: [
      {
        id: 'gemini-pro-5tb',
        platformId: 'gemini',
        name: 'Gemini Pro + 5TB 云空间（月卡）',
        tier: 'Pro 5TB · 个人主推',
        badge: '高性价比',
        featured: true,
        desc: '充入本人谷歌账号，个人独享非家庭组拼车，含最新 Gemini 高阶模型与 5TB 云空间，质保 1 个月订阅。',
        shopPrice: '¥138',
        shopUrl: 'https://catfk.com/item/vwqegm',
        prerequisite: '仅限无会员 Free 账号；下单前须关闭 payments.google.com 付款资料并退出家庭组。'
      },
      {
        id: 'gemini-ultra-5x',
        platformId: 'gemini',
        name: 'Gemini Ultra 5x + 20TB 云空间（美区月卡）',
        tier: 'Ultra 5x · 20TB',
        desc: '相对 Pro 5 倍算力上限，附赠 20TB Google One 云存储与每月 1 万 Flow 创作点数，支持开票通道。',
        shopPrice: '¥760',
        shopUrl: 'https://catfk.com/item/2og4rd',
        tradePrice: '¥800',
        tradeUrl: 'https://zgatri.trade/products/gemini-ultra-5x-ios',
        prerequisite: '仅限无活跃会员的 Free 账号，拍前需关闭谷歌付款资料与家庭组。'
      },
      {
        id: 'gemini-ultra-20x',
        platformId: 'gemini',
        name: 'Gemini Ultra 20x + 30TB 云空间（美区顶配）',
        tier: 'Ultra 20x · 30TB',
        badge: '旗舰满配',
        desc: '个人订阅天花板：20 倍额度、30TB 云盘、2.5 万 Flow 点数与高阶编程/研究额度，两店同价。',
        shopPrice: '¥1500',
        shopUrl: 'https://catfk.com/item/p7vyt7',
        tradePrice: '¥1500',
        tradeUrl: 'https://zgatri.trade/products/gemini-ultra-20x-ios',
        prerequisite: '仅限 Free 账号，拍前需关闭谷歌付款资料与家庭组；质保掉订阅不保封号。'
      }
    ]
  },
  {
    id: 'codex',
    vendor: 'Developer',
    shortName: 'Codex 接码',
    name: 'Codex 美国实体号单次短信接码',
    subtitle: '美国实体号码 · 自动发卡即用',
    iconKey: 'codex',
    badge: '开发者配套',
    startingPrice: '¥5.1',
    priceUnit: '/次起',
    delivery: '自动发卡 · 在线接码',
    summary:
      '专为 OpenAI Codex 注册/使用过程中卡在海外手机号验证设计，提供美国实体手机号单次接码，自动发放卡密与在线取码。',
    highlights: ['美国实体号码，通过率高', '自动发 CDK，在线刷新收码', '无效可取消重换最多 5 次'],
    prerequisites: [
      '该号码为短期单次接码，**只能用于绑定 Codex**，切勿用于其他平台或长期安全找回。',
      '若当前号码收不到短信，每领号等满 2 分钟并先取消旧号后，同一张卡最多可重换 5 次直到收到验证码。',
      '发送验证码前先确认当前浏览器 IP 稳定，避免频繁点击重发触发限流。'
    ],
    defaultShopUrl: 'https://catfk.com/item/78pa3l',
    defaultTradeUrl: 'https://zgatri.trade/products/us-sms-verification',
    guideSlugs: [
      'codex-sms-verification-guide'
    ],
    faqs: [
      {
        q: '这个美国号码可以用来注册微信、Telegram 或长期收银行短信吗？',
        a: '不可以。该服务为单次专用的 Codex 验证实体号，仅限短期绑定一次 Codex 使用，不支持其他业务也不支持二次找回。'
      },
      {
        q: '万一拿到的号码一直收不到短信怎么办？',
        a: '领号后等满 2 分钟仍未收到，可在接码页面确认取消旧号后，用同一张卡密重新获取新号码（最多可换 5 次直到来码）。'
      }
    ],
    skus: [
      {
        id: 'codex-us-sms',
        platformId: 'codex',
        name: 'Codex 美国实体号单次接码',
        tier: '单次接码 · 美国实体号',
        badge: '开发者常用',
        featured: true,
        desc: '下单自动发 CDK，输入兑换后获取美国实体号码，填入 OpenAI 验证页发送短信并刷新取码。',
        shopPrice: '¥5.1',
        shopUrl: 'https://catfk.com/item/78pa3l',
        tradePrice: '¥6',
        tradeUrl: 'https://zgatri.trade/products/us-sms-verification',
        prerequisite: '仅限 Codex 验证使用；无效等满 2 分钟取消旧号可用同一张卡最多重换 5 次。'
      }
    ]
  }
];

const LEGACY_PLATFORM_ALIAS: Record<string, PlatformId> = {
  'chatgpt-plus': 'chatgpt',
  'claude-pro': 'claude',
  'gemini-pro': 'gemini',
  'codex-sms': 'codex'
};

export const ALL_SKUS: SkuItem[] = PRODUCTS.flatMap((p) => p.skus);

export function getPlatformById(id: string): PlatformProduct | undefined {
  const mapped = (LEGACY_PLATFORM_ALIAS[id] ?? id) as PlatformId;
  return PRODUCTS.find((p) => p.id === mapped);
}

export function getProductsByIds(ids?: string[]): PlatformProduct[] {
  const targetIds = ids && ids.length > 0 ? ids : ['chatgpt', 'claude'];
  const seen = new Set<PlatformId>();
  const matched: PlatformProduct[] = [];
  for (const rawId of targetIds) {
    const item = getPlatformById(rawId);
    if (item && !seen.has(item.id)) {
      seen.add(item.id);
      matched.push(item);
    }
  }
  return matched.length > 0 ? matched : PRODUCTS.slice(0, 2);
}

export function getRelatedSkus(skuIds?: string[], platformIds?: string[]): SkuItem[] {
  if (skuIds && skuIds.length > 0) {
    const map = new Map(ALL_SKUS.map((s) => [s.id, s]));
    const matched = skuIds
      .map((id) => map.get(id))
      .filter((s): s is SkuItem => Boolean(s));
    if (matched.length > 0) return matched;
  }

  const platforms = getProductsByIds(platformIds);
  const picked: SkuItem[] = [];
  for (const p of platforms) {
    const primary = p.skus.find((s) => s.featured) ?? p.skus[0];
    if (primary) picked.push(primary);
    if (platforms.length === 1 && p.skus.length > 1) {
      for (const extra of p.skus.slice(1, 3)) {
        if (extra.id !== primary?.id) picked.push(extra);
      }
    }
  }
  return picked.slice(0, 4);
}

export const CHANNELS = {
  shopHome: SITE.links.shop,
  tradeHome: SITE.links.trade
};
