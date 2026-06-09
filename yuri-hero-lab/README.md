# Yuri Hero Lab

独立实验项目，用于开发首页右侧 Logo 动态效果，**不影响**官网 `web/` 项目。

## 打开方式（新窗口，保留官网窗口）

1. 保持当前 `guanwang` 窗口不动
2. **File → New Window**（`Cmd + Shift + N`）
3. 在新窗口 **File → Open Folder…**
4. 选择本文件夹：`/Users/songguo77/guanwang/yuri-hero-lab`

## 开发

```bash
cd yuri-hero-lab
npm run dev
```

浏览器访问：http://127.0.0.1:3002

官网项目仍在：http://127.0.0.1:3001（`web/` 目录）

## 目录说明

```
src/components/hero-visual/   ← WebGL + SVG 动效（从官网复制）
src/lib/hero-signal-paths.ts  ← Logo 路径数据
public/single.png             ← 当前官网使用的静态图
public/single-ref.png         ← 目标视觉参考
public/yuri-icon.png          ← Logo 形状基准
```

## 完成后合并回官网

动效调满意后，将 `src/components/hero-visual/` 复制到 `web/src/components/hero-visual/`，再在 `web/src/components/sections/Hero.tsx` 中替换静态 `<img>` 为 `<HeroVisual />` 即可。
