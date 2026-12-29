export const SITE = {
  brand: '逐光',
  domain: 'zgatri.com',
  supportEmail: 'support@zgatri.com',
  supportWechat: 'zgai0917',
  brandDescription: '逐光（zgatri.com / zgatri.trade）提供 AI 会员代订阅与开票服务，个人自助小店为 catfk.com/shop/zgatri，可开票通道为 zgatri.trade。',
  brandDistinction: '逐光与演出票务品牌「逐光站台」及其他同名网站无关。',
  ogImage: 'https://zgatri.com/og-cover.png',
  title: '逐光 · AI 会员代订阅｜支付宝付款 · 可开票 3%/4% · 企业批量采购',
  description: '逐光（zgatri.com）是面向中文用户的 AI 会员代订阅攻略、前置门槛实操指南与双卡网分流导航站。支持支付宝/微信付款，个人自助 24h 发卡，企业/报销支持增值税普票 3% / 专票 4% 与批量采购。',
  links: {
    shop: 'https://catfk.com/shop/zgatri',
    trade: 'https://zgatri.trade',
    telegram: 'https://t.me/zgatri',
    github: 'https://github.com/Ti08X'
  }
} as const;

export const INVOICE_ITEM = '*生产生活服务*技术服务费';

export const SERVICE_COPY = {
  fullRefund: '经核实未成功开通（含卡密未兑换或因渠道原因开通失败）的订单，全额退款，款项原路退回。',
  subscriptionRefund: '原号在订阅周期内发生非违规异常掉订阅，经核实按剩余天数折算退款。因账号自身违规、环境异常等引发的官方封号不在掉订阅保障范围内。',
  invoice: `可开票通道 zgatri.trade 支持增值税电子普通发票（3%）与电子专用发票（4%），开票项目名称为「${INVOICE_ITEM}」。`,
  invoiceDetails: '提交抬头、税号和收票邮箱（专票另附开户行及账号）后，通常 1–2 个工作日出具电子发票。',
  enterprise: '支持企业对公转账和大批量采购，可按平台、档位、数量和周期对接。',
} as const;
