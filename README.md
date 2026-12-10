# yangyutopia.cv — 羊羽的工程作品集与在线履历

面向 **FDE（前线部署工程师）**、**Java + AI 后端开发**、**AI Agent 系统研发** 与 **AI 应用全栈开发** 的个人工程主页与可打印双页简历（零构建依赖纯静态架构，托管于 GitHub Pages：`https://yangyutopia.cv`）。

## 岗位定向投递直链（Role Lens）

同一套代码支持通过 URL 参数一键切换首屏定位、代表系统排序以及 PDF 导出内容编排：

| 目标岗位视角 | 访问与投递链接 | 首屏置顶系统侧重 |
| --- | --- | --- |
| **综合总览** | `https://yangyutopia.cv/` | 商机雷达 → 13 阶段 Agent 管线 → 舆情风控 → 企业级 Java 后端 |
| **FDE 前线部署** | `https://yangyutopia.cv/?role=fde` | 商机雷达（驻场 5 名商务） → 企业 AI 工作台（4 部门 36 工作流） → 舆情风控 → Java 驻场交付 |
| **Java + AI 后端** | `https://yangyutopia.cv/?role=java-ai` | 企业级 Java（达梦 DM8 / Redis / xxl-job） → 舆情风控（MySQL Outbox） → 统一 SSO 与 AI 网关 → 商机评测雷达 |
| **Agent 系统研发** | `https://yangyutopia.cv/?role=agent` | 13 阶段证据链状态机 → LangGraph 双路召回 NL2SQL → 人工复核回归商机雷达 → 企业智能体路由 |
| **AI 应用全栈** | `https://yangyutopia.cv/?role=ai-app` | 全域评论风控（千万 Token ≈ $2.5） → 商机评测雷达（Prompt v2→v10） → 流式协同审稿台 → 多模型工作台 |

- **定向导出 2 页精简简历 PDF（`⌘P` / `Ctrl+P`）**：先切换到对应岗位标签再点击「导出 2 页简历 PDF」，打印样式表会自动提取该岗位视角下的摘要、完整工作履历、前 4 项核心代表系统、五维技术栈与 3 个原创开源仓库（附带完整 GitHub URL），精准排版为 **2 页 A4 白底黑字简历**。
- **排障手记独立直链（`#doc=<id>`）**：每张核心项目卡片底部可直接打开对应的线上排障实录（如 `#doc=doc-agent-pipeline`、`#doc=doc-gateway-deepdive`、`#doc=doc-production-reliability`）。

## 目录结构

```text
.
├── site-data.js    # 全站唯一内容数据源（岗位视角、履历、技术栈、7 大系统、开源项目与排障手记）
├── index.html      # 语义化页面骨架、JSON-LD 结构化数据与原生 <dialog> 容器
├── styles.css      # 深/浅色设计令牌、移动端横向章节栏、手风琴过渡与 2 页 A4 @media print 简历样式
├── app.js          # 零依赖安全 DOM 渲染、?role= 视角路由、⌘K 检索、文章阅读器与打印状态编排
├── favicon.svg     # 站点矢量图标
├── CNAME           # GitHub Pages 自定义域名绑定（yangyutopia.cv）
└── .nojekyll       # 跳过 Jekyll 构建，直接托管纯静态资产
```

## 本地预览与部署

```bash
# 本地启动静态预览
python3 -m http.server 8080

# 提交并发布至 GitHub Pages（约 30–60 秒生效）
git add .
git commit -m "feat: add target role lenses and 2-page executive print layout"
git push origin main
```

> **公开仓库隐私与合规基线**：严禁写入真实手机号、住址、服务器公网/内网 IP、密钥凭证或未脱敏的客户/雇主内部代号。
