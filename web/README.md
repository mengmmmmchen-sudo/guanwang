# Yuri 官网

基于 `ui.png` 视觉风格与 `../copy/homepage.zh-CN.json` 修订版文案构建的 Next.js 官网。

## 开发

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)

## 技术栈

- Next.js 16 (App Router)
- Tailwind CSS v4
- 文案数据源：`src/data/homepage.json`（同步自 `../copy/homepage.zh-CN.json`）

## 页面结构

| Section | 组件 | 说明 |
|---------|------|------|
| Hero | `Hero.tsx` | 黑底 + 星形装饰，方案 B 副标题 |
| 痛点 | `PainPoints.tsx` | 4 张卡片 |
| 工作流 | `Workflow.tsx` | 5 步横向流程 |
| 产品 | `Products.tsx` | 2×2 产品卡片 |
| 解决方案 | `Solutions.tsx` | CEO / Builder / 执行团队 |
| 差异化 | `Differentiation.tsx` | 对比表（黑底） |
| 合作模式 | `Cooperation.tsx` | S1 / S2 时间线 |
| Footer CTA | `FooterCta.tsx` | 黑条 CTA |
| Footer | `Footer.tsx` | 链接 + 联系 |

## 设计 Token

- 黑：`#0a0a0a`
- 米白：`#f5f0e8`
- 标题：Noto Serif SC
- 正文：Inter

## 更新文案

修改 `../copy/homepage.zh-CN.json` 后同步：

```bash
cp ../copy/homepage.zh-CN.json src/data/homepage.json
```

英文文案独立维护于 `src/data/homepage.en.json`。只改英文排版/布局时见 [docs/I18N-EN-ONLY.md](./docs/I18N-EN-ONLY.md)。
