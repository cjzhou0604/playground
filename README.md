# Qoder Workshop · 工具合集

一些自己动手写的 HTML 小工具，集中放在这里，并通过 GitHub Pages 对外访问。
每个工具都是一个独立的 `.html` 文件，不依赖网络、不需要安装，直接双击就能打开。

**在线地址：** https://cjzhou0604.github.io/playground/

## 目录结构

```
.
├── index.html                  # 合集首页（卡片目录 + 内嵌预览）
├── site/
│   ├── catalog.js              # 工具清单数据 —— 加工具改这里
│   ├── app.js                  # 首页交互（搜索、筛选、预览浮层、主题）
│   ├── styles.css
│   └── manifest.webmanifest
├── favicon.svg
└── tools/                      # 每个工具一个独立 HTML 文件
    ├── Sumzle.html             # 猜等式数学游戏
    ├── vector-minesweeper.html # 向量扫雷
    ├── matrix-calculator.html  # 矩阵计算器
    └── english-vocab.html      # 单词本 · 英语单词背诵
```

## 收录的工具

| 工具 | 文件 | 说明 |
| --- | --- | --- |
| Sumzle | `tools/Sumzle.html` | Wordle 变体，答案是一条等式，三档难度、可配猜测次数 |
| 向量扫雷 | `tools/vector-minesweeper.html` | 每个雷是一个单位向量，提示数字是周围雷向量和的模长 |
| 矩阵计算器 | `tools/matrix-calculator.html` | 分数精确计算的线性代数工作台：行列变换、行列式、逆、RREF、解 Ax=b、向量运算 |
| 单词本 | `tools/english-vocab.html` | 熟悉度加权抽卡复习 + 四选一/默写测试，词库可自建、导入导出 |

## 本地预览

```bash
cd "D:/Qoder Workshop"
python -m http.server 8000      # 或 npx serve
# 打开 http://localhost:8000
```

直接双击 `index.html`（`file://`）也能用，只是浏览器会把 iframe 里的工具当成本地文件加载。

## 加一个新工具

1. 把新的 `xxx.html` 放到 `tools/` 目录；
2. 在 [site/catalog.js](site/catalog.js) 的 `QW_TOOLS` 数组里加一条：

```js
{
  slug: 'my-tool',            // 用于 ?tool=my-tool 深链
  name: '我的工具',
  en: 'My Tool',
  file: 'tools/xxx.html',     // 相对根目录
  category: 'tool',           // game 益智游戏 / study 学习工具 / tool 效率工具
  accent: '#66d3f2',          // 卡片主色
  ink: '#10142b',             // 卡片缩略图底色
  updated: '2026-11-25',
  desc: '一句话说明它能做什么。',
  feats: ['要点一', '要点二'],
  tags: ['效率', '离线'],
  art: { kind: 'eq', cells: [ {v:'1'}, {v:'+'} ] }   // eq / matrix / mines，或去掉本行留空
}
```

3. `git add` + `git push`，GitHub Pages 会自动重新发布。

## 发布

仓库设置里 `Settings → Pages → Build and deployment → Source: GitHub Actions`，
推送即由 [`.github/workflows/pages.yml`](.github/workflows/pages.yml) 自动部署到 Pages。
