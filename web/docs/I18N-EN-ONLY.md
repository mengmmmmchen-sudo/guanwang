# 英文版独立修改指南

> 目标：**改英文时不意外改动中文**。本站不是两套完全独立的代码，而是「一套组件 + 双语文案 + 英文专用样式分支」。

## 架构一览

```
路由（薄包装，只传 locale）
├── app/page.tsx              → locale="zh"   路径：/、/technology …
└── app/en/page.tsx           → locale="en"   路径：/en、/en/technology …
         │
         ▼
视图（共用） views/*.tsx
         │
         ▼
组件（共用） components/sections|layout|ui/*.tsx
         │
         ├── 文案：getSections(locale) / getCopy(locale)
         └── 样式：isEn 分支 或  globals.css [data-locale="en"]
         │
         ▼
文案 JSON（完全分离）
├── data/homepage.json        ← 仅中文
└── data/homepage.en.json     ← 仅英文
```

`LocaleProvider`（`app/layout.tsx` 为 zh，`app/en/layout.tsx` 为 en）会在 DOM 上设置 `data-locale="zh|en"`，供 CSS 选择器使用。

---

## 修改类型速查

| 你想改什么 | 改哪个文件 | 是否影响中文 |
|-----------|-----------|-------------|
| 英文标题、段落、链接文案 | `data/homepage.en.json` | **否** |
| 中文文案 | `data/homepage.json` | 仅中文 |
| 英文 SEO（title/description） | `app/en/**/page.tsx` 的 metadata | **否** |
| 英文-only 字体、行距、卡片 padding | `globals.css` 中 `[data-locale="en"]` 块 | **否** |
| 英文-only 布局（更大 box、不同列数） | 组件内 `isEn ? … : …` 或 `locale === "en"` | **否**（仅改 en 侧） |
| 英文-only 某区块 className | 同上 | **否** |
| 组件结构、grid 列数、共用 padding | `components/**` 无条件修改 | **是，中英文一起变** |
| 等高、Reveal、subgrid 等布局修复 | `components/**` 无条件修改 | **是**（通常有意两边一致） |

---

## 安全操作（推荐）

### 1. 只改英文文案

```bash
# 只编辑这一份
web/src/data/homepage.en.json
```

不要动 `homepage.json`。改完本地访问 `/en` 预览，访问 `/` 确认中文未变。

### 2. 只改英文排版（全局）

在 `web/src/app/globals.css` 的 **`[data-locale="en"]`** 区域追加规则，例如：

```css
[data-locale="en"] .my-section-class {
  padding: 2.5rem;
  line-height: 1.75;
}
```

**不要**在 `:root`、`body` 或无 `[data-locale="en"]` 前缀的选择器里改会影响中文。

当前已有的英文全局规则包括：`.font-serif`、`.leading-*`、`.text-sm`、`.max-w-*`、`.interactive-card`、`.workflow-step-card` 等。

### 3. 只改英文排版（单组件）

在组件中读取 `locale` 或 `isEn`，**只改三元表达式中英文字面量那一侧**：

```tsx
const isEn = locale === "en";

<article
  className={
    isEn
      ? "min-h-[280px] p-9 md:p-10"   // ← 只改这里
      : "p-8"                          // ← 中文保持不动
  }
>
```

Client 组件（`Hero`、`Nav`、`Trust`）可用 `useLocale()`；Server 组件通过 props 传入 `locale="en"|"zh"`。

---

## 组件排查表（当前状态）

### 已有英文专用布局分支（改 en 侧安全）

| 组件 | 机制 | 说明 |
|------|------|------|
| `Hero.tsx` | `locale === "en"` | 字号、行距、副标题分行、body 宽度 |
| `Workflow.tsx` | `isEn` | 2×2 / 4 列、min-height、padding |
| `Trust.tsx` | `isEn` | gap、min-height、padding、字号 |
| `PageHero.tsx` | `locale === "en"` | 标题/描述 max-width、行距 |

### 仅通过 `[data-locale="en"]` CSS 影响英文

| 组件 / 类名 | 说明 |
|-------------|------|
| `.interactive-card` | 英文 padding 加大（Products、Positioning、Solutions 等） |
| `.font-serif` | 英文改用 Georgia，中文仍用 Noto Serif SC |
| `.leading-*` / `.text-sm` | 英文行距放宽 |
| `.workflow-step-card` | 英文 min-height |

### 共用布局（改则中英文一起变）

| 组件 | 说明 |
|------|------|
| `Positioning.tsx` | 三列等高、Reveal fill |
| `Products.tsx` | 2×2 网格、等高（无 isEn，靠 global interactive-card） |
| `Solutions.tsx` | 三列角色卡片 |
| `TechnologyGrid.tsx` | subgrid 三列 |
| `Cooperation.tsx` | 两列阶段卡片 |
| `ContentBlock.tsx` | 二级页条目 grid |
| `RelatedLinks.tsx` | 相关阅读卡片 |
| `Footer.tsx` / `Nav.tsx` | 结构共用，文案来自 JSON |
| `SectionHeading.tsx` | 标题组件共用 |

若英文仍觉挤、中文满意：**不要**直接改上表共用 padding/grid，应加 `isEn` 分支或 `[data-locale="en"]` 规则。

### 文案-only（结构共用，改 JSON 即可）

`Differentiation`、`PainPoints`、`FooterCta`、`Positioning`（文案部分）等：只读 `getSections(locale)`，不动组件则只改对应 JSON。

---

## 路由与文案文件对照

| 中文路径 | 英文路径 | 视图 | 文案来源 |
|---------|---------|------|---------|
| `/` | `/en` | `HomePage` | sections.* |
| `/technology` | `/en/technology` | `TechnologyPage` | pages.technology |
| `/about` | `/en/about` | `AboutPage` | pages.about |
| `/cooperation` | `/en/cooperation` | `CooperationPage` | sections.cooperation |
| `/solutions` | `/en/solutions` | `SolutionsIndexPage` | sections.solutions |
| `/solutions/[slug]` | `/en/solutions/[slug]` | `SolutionPage` | sections.solutions.roles |
| `/products/[slug]` | `/en/products/[slug]` | `ProductPage` | pages.products.* |
| `/cases` | `/en/cases` | `CasesPage` | ui.cases |

---

## 提交前检查清单

- [ ] 中文文案只动 `homepage.json`，英文只动 `homepage.en.json`
- [ ] 改 `globals.css` 时，英文样式是否都包在 `[data-locale="en"]` 内
- [ ] 改组件 className 时，是否用了 `isEn` / `locale === "en"` 分支
- [ ] 本地同时打开 `/` 与 `/en` 对比同一区块
- [ ] 未误改 `app/page.tsx`、`app/technology/page.tsx` 等中文路由的 `locale="zh"`
- [ ] 未在共用逻辑里删除中文专用样式（如 Hero 句号 accent 仅 `locale === "zh"`）

---

## 常见误操作

1. **改 `Products.tsx` 的 `p-8` 为 `p-10`** → 中英文产品卡一起变大  
   → 应：`isEn ? "p-10" : "p-8"` 或 `[data-locale="en"] .products-card`

2. **在 `SectionHeading.tsx` 加大所有标题字号** → 中英文一起变  
   → 应：`[data-locale="en"] .font-serif` 或 PageHero / Hero 内 en 分支

3. **只更新了 `homepage.en.json` 但中文变了** → 检查是否改错文件或改了共用组件

4. **英文路由 404** → 英文页需同时存在 `app/en/...` 与 `views/...`，不要只加视图不加路由

---

## 若未来要「英文布局完全独立」

可选方案（当前未采用，成本更高）：

- 拆 `HomePageEn.tsx` / 英文专用 section 组件
- 或 CSS Modules / 类名前缀 `en:` 全面隔离

现阶段推荐继续：**JSON 分离 + `[data-locale="en"]` + `isEn` 分支**，维护成本最低。

---

## 相关文件索引

| 文件 | 职责 |
|------|------|
| `src/lib/i18n.ts` | locale 类型、路径 `/en` 前缀、语言切换 |
| `src/lib/copy.ts` | `getCopy("zh"\|"en")` |
| `src/lib/locale.tsx` | `LocaleProvider`、`data-locale` |
| `src/data/homepage.json` | 中文 copy |
| `src/data/homepage.en.json` | 英文 copy |
| `src/app/globals.css` | `[data-locale="en"]` 英文排版 |
| `src/app/en/layout.tsx` | 英文 LocaleProvider |
