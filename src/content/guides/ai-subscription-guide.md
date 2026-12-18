---
title: AI 会员自助代订阅完整操作指引
description: 说明个人自助通道与开票通道的区别，以及拿到卡密后如何通过 Session 三步完成激活。
category: tutorial
categoryLabel: 使用教程
date: "2026-12-12"
updatedDate: "2026-12-17"
readTime: 3 分钟
featured: true
products:
  - chatgpt
  - gemini
faqs:
  - q: "原号自助代订阅需要提供 ChatGPT 登录密码吗？"
    a: "不需要。自助激活仅使用官方登录后的临时 Session JSON 与卡密，全程不触碰你的密码，激活后保留全部历史聊天记录。"
  - q: "个人自助和企业开票通道有什么区别？"
    a: "个人日常自用选 catfk.com/shop/zgatri（24 小时自动发卡、不可开票）；需要公司报销或正规发票选 zgatri.trade（支持普票 3% / 专票 4%，1-2 个工作日出票）。"
  - q: "打开 api/auth/session 页面返回空括号 {} 怎么办？"
    a: "说明当前浏览器窗口未登录官方账号或会话已过期，先在同一浏览器正常登录官网后再刷新 session 页面即可。"
---

## 先选对通道

- **个人日常自用（不开票）**：直接前往 [catfk.com/shop/zgatri](https://catfk.com/shop/zgatri)，自助下单后自动发放卡密和激活地址，全程几分钟即可完成。
- **公司采购 / 需要报销（可开票）**：前往 [zgatri.trade](https://zgatri.trade) 下单，支持增值税普通发票（3%）与专用发票（4%），下单后保留支付截图联系出票（一般 1–2 天）。

## 三步自助激活流程

1. 下单完成后，保存页面返回的**卡密**与**自助激活网址**。
2. 在同一浏览器登录对应官方账号，打开官方会话页面（例如 `chatgpt.com/api/auth/session`），全选并复制整段 JSON 内容。
3. 打开自助激活网址，粘贴卡密与 Session 提交，等待数秒后刷新官方页面即可看到订阅生效。

> 全程不需要提供账号密码，只使用一次性登录会话信息。

## 常见问题

- **复制 Session 时提示未登录**：先确保同一浏览器已正常登录官网，再刷新 `api/auth/session` 页面。
- **需要帮助或开票对接**：直接通过 [Telegram @zgatri](https://t.me/zgatri) 联系即可。
