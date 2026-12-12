# 逐光 · zgatri.com (Astro v2)

基于 **Astro + Cloudflare Pages** 重构的个人中转站，采用暖纸编辑风视觉体系。

## 本地开发与构建

```bash
npm install
npm run dev      # 本地预览 http://127.0.0.1:4321
npm run build    # 生成静态站点到 dist/
npm run preview  # 预览构建产物
```

## 日常怎么加内容

- **改导航 / 外链**：编辑 `src/data/site.ts`
- **新增 / 修改 VPS、机场、工具推荐**：编辑 `src/data/stack.ts`，加一条对象即可自动上架并参与分类筛选
- **新增教程 / 实操文章**：在 `src/content/guides/` 下新建一个 `.md` 文件（参照现有 frontmatter），自动出现在首页最近更新与 `/guides/` 列表

## Cloudflare Pages 部署设置

- **构建命令**：`npm run build`
- **输出目录**：`dist`
- **Node 版本**：20+（推荐 22/24）
