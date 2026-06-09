# Yuri 官网 Copy JSON 使用说明

## 文件清单

| 文件 | 用途 |
|------|------|
| `homepage.zh-CN.json` | **主文件**：嵌套结构，含 `figmaLayerPath`、`segments` 富文本、完整数组数据 |
| `flat.zh-CN.json` | **扁平 i18n**：供 next-intl / i18next / Figma Variables 批量导入 |
| `figma-manifest.json` | **Figma 绑定清单**：116 个文本节点，含 `key` + `figmaLayerPath` + `plain` |
| `copy.types.ts` | TypeScript 类型定义 |
| `index.ts` | 工具函数：`getSection`、`getFlat`、`buildFigmaManifest` |
| `RichText.tsx` | React 富文本组件（segments 渲染） |
| `copy-schema.json` | JSON Schema，可用于校验与 IDE 自动补全 |

## Figma 设计稿

已创建 Copy Spec 文件（图层命名与 JSON 对齐）：

**[Yuri Website Copy v1](https://www.figma.com/design/Qh0Dk8Yx8awLoL1I43GgIe)**

页面结构：`Section/Hero` → `Pain-Points` → `Workflow` → `Products` → `Solutions` → `Differentiation` → `Cooperation` → `Footer-CTA`

## Figma 使用

### 图层命名对齐
每个文案节点含 `figmaLayerPath`，建议 Figma 帧结构与之对应，例如：

```
Section/Hero
  ├── Title
  ├── Subtitle
  ├── Audience-Tag
  ├── Differentiator
  ├── CTA-Primary
  └── CTA-Secondary
```

### 文本粘贴
- 直接使用各字段的 `plain` 值（无 Markdown）
- 多行标题用 `lines` 数组，每行一个文本层
- 标签类内容用 `tags` 数组，复制到 Tag 组件

### 富文本强调
含 `segments` 的字段，`emphasis: true` 对应加粗/高亮样式：

```json
{ "text": "Boss 意志", "emphasis": true }
```

### Figma Variables（可选）
将 `flat.zh-CN.json` 中 key 导入为 String Variables，命名规则：`copy/{key}`，例如 `copy/hero.title.line1`。

## 前端使用

### Next.js + next-intl 示例

```ts
import copy from '@/copy/homepage.zh-CN.json';

// 按 section 取 copy
const { title, subtitle, ctas } = copy.sections.hero;

// 渲染富文本
function RichText({ segments }: { segments: { text: string; emphasis?: boolean }[] }) {
  return (
    <>
      {segments.map((s, i) =>
        s.emphasis ? <strong key={i}>{s.text}</strong> : <span key={i}>{s.text}</span>
      )}
    </>
  );
}
```

### 扁平 key 访问

```ts
import flat from '@/copy/flat.zh-CN.json';

const heroTitle = flat['hero.title.line1'];
```

### Section 锚点映射

| anchor | section id |
|--------|------------|
| `#products` | `products` |
| `#solutions` | `solutions` |
| `#how-it-works` | `workflow` |
| `#cooperation` | `cooperation` |
| `#contact` | `footerCta` |

## 版本

- v1.0.0 — 基于《官网文案-修订版.md》，2026-06-03
