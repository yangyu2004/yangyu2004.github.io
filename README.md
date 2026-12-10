# yangyutopia.cv — 羊羽的个人技术主页与在线履历

暗黑优先、克制精密、零构建依赖的纯静态个人技术主页与可导出简历站（托管于 GitHub Pages，绑定自定义域名 `https://yangyutopia.cv`）。

## 核心特性

- **单一数据源驱动（`site-data.js`）**：个人定位、6 维生产指标刻度、工程履历时间线、架构准则、五维技术栈、代表系统架构拆解、开源矩阵与技术长文全部集中在 `site-data.js`。
- **可展开的系统架构深潜（原生 `<details>`）**：支持按领域筛选核心系统，并一键展开/收起架构数据流（Architecture Flow）、关键工程突破与稳定性/成本护栏。
- **站内技术手记阅读器（原生 `<dialog closedby="any">`）**：支持站内秒开阅读结构化排障复盘与架构手记，并生成 `#doc=<id>` 独立直链方便分享；同时兼容外链（如飞书公开文档、Google Docs `/pub`）。
- **全站快捷键命令面板（`⌘K` / `Ctrl+K`）**：毫秒级模糊检索系统、技术栈、开源仓库、手记文章与快捷指令。
- **高密度简历 PDF 导出（`⌘P` / `Ctrl+P`）**：打印前自动展开全部系统架构要点，打印后恢复原折叠状态，直接输出白底黑字精排简历 PDF。

## 目录结构

```text
.
├── index.html      # 语义化页面骨架、JSON-LD 结构化数据与原生 <dialog> 容器
├── styles.css      # 深/浅色设计令牌、响应式栅格、手风琴过渡与 @media print 简历样式
├── site-data.js    # 全站唯一内容数据源（日常维护只改此文件）
├── app.js          # 零依赖安全 DOM 渲染、领域筛选、⌘K 检索、文章阅读器与打印编排
├── favicon.svg     # 站点矢量图标
├── CNAME           # GitHub Pages 自定义域名绑定（yangyutopia.cv）
├── .nojekyll       # 跳过 Jekyll 构建，直接托管纯静态资产
└── README.md       # 维护与部署指南
```

## 日常如何更新内容

编辑 **`site-data.js`** 对应字段即可：

1. **首屏简介与刻度**：修改 `profile` 与 `telemetry` 数组。
2. **履历与工程准则**：修改 `experiences` 与 `principles` 数组。
3. **技术栈（支持主力高亮）**：在 `stack` 的 `items` 中填写 `{ name: "Spring Boot", core: true }`（高亮）或 `{ name: "RabbitMQ", core: false }`。
4. **代表系统架构深潜**：在 `featuredProjects` 中配置 `summary`、`metrics`、`architectureFlow`、`highlights` 与 `guardrails`。
5. **技术手记（站内直读或外链）**：
   - **站内直读**：在 `docs` 条目中填入唯一 `id` 与 `sections` 数组（支持 `heading`、`paragraphs`、`code`、`bullets`），自动支持 `https://yangyutopia.cv/#doc=<id>` 独立分享链接。
   - **外部链接**：在 `docs` 条目中填入 `url`（不填 `sections`），点击自动新标签页打开。

> **隐私安全红线**：本仓库公开托管于 GitHub Pages，提交前请确保不含真实手机号、住址、服务器公网/内网 IP、密钥凭证、代理节点信息或未脱敏的企业内部代号。

## 本地预览与部署

本地启动静态服务预览：

```bash
python3 -m http.server 8080
```

推送部署至线上（约 30–60 秒自动生效）：

```bash
git add .
git commit -m "docs: update portfolio content"
git push origin main
```
