---
title: Claude Pro / Max 国内怎么订阅（2026）？KYC 护照要求、原号风控与 API 中转对比
description: 对比 Claude Pro、Max 5x 原号代订阅与 Claude Code API 额度，说明护照 KYC、订阅质保、参考价和开票条件。
category: tutorial
categoryLabel: 使用教程
date: "2026-12-19"
updatedDate: "2026-12-19"
readTime: 4 分钟
featured: true
products: [claude]
skus: [claude-pro, claude-max-5x, claude-api-100]
faqs:
  - q: "Claude Pro 和 Max 5x 都要用护照过 KYC 吗？"
    a: "这两个原号代订阅档位都要求下单前完成 KYC。证件签发地为中国大陆时，选择中国大陆，并在官方验证页面使用本人有效护照。"
  - q: "Claude 原号封号属于订阅质保吗？"
    a: "原号 Pro / Max 5x 质保订阅周期，封号不在质保范围内。请以下单卡网的商品页条款为准。"
  - q: "Claude API 额度能用 Claude Code 和开发票吗？"
    a: "可以。zgatri.trade 的 Claude API 中转 $100 额度参考价 ¥100，实时价以卡网为准。支持 Claude Code，提供普票 3% 或专票 4%，使用时无需个人 Claude 官方账号 KYC。"
---

**直接结论**：要用 Claude 网页会员，先用护照完成 KYC，再选 Pro 或 Max 5x。主要用 Claude Code，可选按量扣费、支持开票的 API 额度。

## Claude Pro、Max 5x 和 API 额度怎么选？

| 方案 | 参考价 | 前置条件 | 适合场景 |
| --- | --- | --- | --- |
| Claude Pro 原号自助 | ¥157/月 | 先过护照 KYC | 日常对话、写作与文档分析 |
| Claude Max 5x 原号自助 | ¥790/月 | 先过护照 KYC | 高频使用 Claude Code 或处理长文档 |
| Claude API 中转 $100 额度 | ¥100，按用量扣费 | 无需个人官方账号 KYC | Claude Code、API 开发或需要发票 |

参考价，实时价以卡网为准。[Claude 档位页](/claude/)提供对应卡网入口。本站不收款。

## 原号下单前怎么完成护照 KYC？

先登录自己的 Claude 账号，按照官方身份验证页面的提示操作。证件签发地为中国大陆时，选择「中国大陆」，用本人有效护照完成验证。收到通过结果后再下单。步骤与常见失败原因见 [Claude KYC 护照验证指南](/guides/claude-kyc-verification-guide/)。

Pro 和 Max 5x 的质保覆盖约定的订阅周期，官方封号不在质保范围内。遇到登录或验证异常时，可以先用[环境自检](/env-check/)查看浏览器配置，再区分登录验证、账号状态与订阅异常。

## API 为什么不会因个人 Claude 账号封号而失效？

API 中转使用独立额度，支持 Claude Code，不依赖你的个人 Claude 官方账号，因此没有这类官方账号封号导致额度中断的风险。额度按调用消耗扣费，网关可用性与售后按商品页约定执行。要用 Claude 网页会员功能，请选择 Pro 或 Max。

需要报销时，可购买[Claude API 满血中转 $100 额度（¥100）](https://zgatri.trade/products/Claude-100)并保留支付凭证。这是 API 用量额度，非 Claude Pro/Max 官方会员订阅。支持增值税普票 3% 或专票 4%，办理步骤见[开票说明](/invoice/)。
