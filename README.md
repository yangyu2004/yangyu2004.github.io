# yangyutopia.cv — 羊羽的工程作品集、多方向在线简历与 GEO 语料站点

面向 **AI 效能与企业 AI 平台（含 FDE）**、**内部工具全栈与研发效能**、**全栈 DevOps 与 AI 基础设施**，以及 **AI Agent 系统研发**、**Java + AI 后端开发** 的个人工程主页、可打印双页简历与生成式引擎优化（GEO）站点（零运行时构建依赖纯静态架构，托管于 GitHub Pages：`https://yangyutopia.cv`）。

## 岗位定向投递直链（Role Lens，含历史参数兼容）

同一套代码支持通过 URL 参数一键切换首屏定位、代表系统排序、页面标题/社交摘要以及 2 页 A4 PDF 导出内容编排：

| 目标岗位视角 | 访问与投递直链 | 兼容历史别名 | 首屏置顶系统侧重 |
| --- | --- | --- | --- |
| **综合总览** | `https://yangyutopia.cv/` | — | 多模型网关与 FinOps → 13 阶段 Agent 管线 → 商机雷达 → 混合算力 SRE |
| **方向 1：AI 效能与企业 AI 平台** | `https://yangyutopia.cv/?role=ai-platform` | `?role=fde` | 多模型容灾网关（180+ 资产 FinOps / 36 工作流） → 商机雷达 → 13 阶段管线 → 评论风控 |
| **方向 2：内部工具全栈与研发效能** | `https://yangyutopia.cv/?role=internal-tools` | `?role=ai-app` | 13 阶段编审工作台（1,500+ 回归单测） → 内部工具矩阵（招聘库/自动分表） → 数据看板 → Java 平台 |
| **方向 3：全栈 DevOps 与 AI 基建** | `https://yangyutopia.cv/?role=devops-infra` | `?role=devops` / `sre` | 混合集群两批零中断加固与灾备 → 多模型网关 7 模块熔断 → 双机断网 7/7 回放发布 → 高密度托管 |
| **专项：Agent 系统研发** | `https://yangyutopia.cv/?role=agent` | — | 13 阶段证据链状态机 → LangGraph 双路召回 NL2SQL → 复核回归商机雷达 → 企业智能体路由 |
| **专项：Java + AI 后端** | `https://yangyutopia.cv/?role=java-ai` | `?role=java` | 企业级 Java（达梦 DM8 / Redis / xxl-job） → 评论风控（MySQL Outbox） → 统一 SSO 与网关 → 商机雷达 |

- **定向导出 2 页精简简历 PDF（`⌘P` / `Ctrl+P`）**：先切换到对应岗位标签再点击「导出 2 页简历 PDF」，打印样式表会自动提取该岗位视角下的摘要、完整工作履历、前 4 项核心代表系统、五维技术栈与 3 个原创开源仓库（附带完整 GitHub URL），精准排版为 **2 页整 A4 白底黑字简历**。
- **在线交互架构演练沙盒（`#demo=<id>`，零后端成本、纯前端确定性状态机）**：
  - [`https://yangyutopia.cv/#demo=gateway-failover`](https://yangyutopia.cv/#demo=gateway-failover)：多模型容灾网关 7 模块错误语义分流熔断与双池切流演练台
  - [`https://yangyutopia.cv/#demo=editorial-anchor`](https://yangyutopia.cv/#demo=editorial-anchor)：13 阶段双层事实锚点核验与 W3C 划词批注防漂移沙盒
  - [`https://yangyutopia.cv/#demo=radar-envelope`](https://yangyutopia.cv/#demo=radar-envelope)：商机雷达复核 PII 正则脱敏与防间接提示词注入 JSON 信封沙盒
- **排障手记独立直链（`#doc=<id>`）**：支持直链打开 5 篇线上真实排障实录（如 `#doc=doc-zero-downtime-sre`、`#doc=doc-gateway-deepdive`、`#doc=doc-agent-pipeline`、`#doc=doc-production-reliability`）。

## 生成式引擎优化（GEO）与机器可读索引架构

为消除传统纯前端 SPA 在无 JS 抓取器（如 `GPTBot`、`OAI-SearchBot`、`PerplexityBot`、`Google-Extended`、`WebFetch`）下的“空壳盲区”，站点内置零依赖静态预渲染与多协议语料同步脚本 `tools/sync-geo.mjs`：

- **首屏静态语义 HTML 预渲染**：`index.html` 内置完整语义化静态 DOM，无 JS 爬虫首次请求即可读取 100% 指标、履历、8 大系统、开源仓库与问答对；浏览器端加载后由 `app.js` 无闪烁接管交互。
- **Schema.org `@graph` 深度知识图谱**：关联 `WebSite`、`ProfilePage`、`Person`、`CreativeWork`、`SoftwareSourceCode`、`TechArticle` 与 `FAQPage`。
- **多协议机器可读语料**：
  - [`/llms.txt`](https://yangyutopia.cv/llms.txt)：遵循 `llms.txt` 规范的高信噪比实体摘要与视角导航。
  - [`/llms-full.txt`](https://yangyutopia.cv/llms-full.txt)：包含全量架构数据流及 5 篇深度排障手记完整正文的 Markdown 语料库。
  - [`/resume.json`](https://yangyutopia.cv/resume.json)：遵循 JSON Resume `v1.0.0` 标准的结构化履历。
  - [`/robots.txt`](https://yangyutopia.cv/robots.txt) & [`/sitemap.xml`](https://yangyutopia.cv/sitemap.xml)：显式放行主流搜索引擎与合规生成式 AI 检索爬虫，同时严格执行 `MITNC-1.0` 许可证的机器可读 TDM Opt-Out 规则。

## 目录结构与维护工作流

```text
.
├── site-data.js        # 全站唯一内容数据源（岗位视角、履历、技术栈、8 大系统、开源项目、5 篇手记与 FAQ）
├── tools/sync-geo.mjs  # 零依赖 GEO 编译器（从 site-data.js 同步静态 HTML、JSON-LD、llms*.txt、resume.json 等）
├── index.html          # 语义化预渲染页面、JSON-LD 图谱、OG 社交卡片元标签与原生 <dialog> 容器
├── styles.css          # 深/浅色设计令牌、移动端横向章节栏、手风琴过渡与 2 页 A4 @media print 简历样式
├── app.js              # 安全 DOM 渲染、?role= 视角路由（含别名兼容）、⌘K 检索、文章阅读器与打印编排
├── llms.txt            # 标准 LLM 检索摘要
├── llms-full.txt       # 完整架构与排障手记全文语料
├── resume.json         # JSON Resume 标准结构化数据
├── robots.txt          # 传统搜索与 AI 检索爬虫策略
├── sitemap.xml         # 站点与机器可读语料 XML 地图
├── og-card.png         # 1200×630 社交与对话分享预览大图
└── CNAME / .nojekyll   # GitHub Pages 自定义域名绑定（yangyutopia.cv）
```

```bash
# 1. 修改 site-data.js 后一键同步全部 GEO 产物与静态预渲染 HTML
node tools/sync-geo.mjs

# 2. 本地启动静态预览
python3 -m http.server 8080
```

> **公开仓库隐私与合规基线**：严禁写入真实手机号、住址、服务器公网/内网 IP、密钥凭证或未脱敏的客户/雇主内部代号。
