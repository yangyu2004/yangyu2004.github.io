/**
 * yangyutopia.cv 站点内容配置（单一数据源）
 *
 * 以后修改自我介绍、技术栈、项目、公开文档或联系方式，只需编辑本文件，
 * 然后执行 git add . && git commit -m "update content" && git push 即可自动重新部署。
 *
 * 隐私提醒：本仓库公开托管于 GitHub Pages，请勿在此填入手机号、住址、
 * 服务器公网 IP、代理节点信息或未脱敏的企业内部信息。
 */
window.SITE_DATA = {
  meta: {
    domain: "yangyutopia.cv",
    title: "羊羽 · Java 后端 & AI 应用工程",
    description:
      "羊羽的个人主页 — Java 后端开发、AI Agent 工程化与全栈开源实践，常住北京。",
    year: "2026",
  },

  profile: {
    name: "羊羽",
    handle: "@yangyu2004",
    location: "北京",
    status: "Java 后端 · AI 应用 / Agent 工程",
    tagline: "Java 后端工程底座 × AI Agent 生产级全栈交付",
    bio: [
      "后端开发工程师，以 Java / Spring / MySQL / Redis 分布式与高并发工程为底座，专注将 LLM 与多 Agent 工作流落地到可观测、可控成本的生产系统中。",
      "偏好克制、可靠、易维护的工程设计；工作之外常做开源工具、AI 编程插件、WebSocket 联机桌游与自建 VPS 基础设施，也会折腾短剧创作实验。",
    ],
    github: {
      username: "yangyu2004",
      url: "https://github.com/yangyu2004",
    },
    email: "yangyutopia@gmail.com",
  },

  stack: [
    {
      category: "Java 与后端",
      items: [
        "Java",
        "Spring Boot",
        "MyBatis-Plus",
        "JVM",
        "并发 (JUC)",
        "分布式",
        "Python (FastAPI)",
        "Node.js (Express / WebSocket)",
      ],
    },
    {
      category: "数据与检索",
      items: [
        "MySQL",
        "Redis",
        "SQLite (WAL)",
        "MongoDB",
        "RabbitMQ",
        "pgvector / Meilisearch",
      ],
    },
    {
      category: "AI 应用与 Agent",
      items: [
        "Agent 编排与多路由",
        "结构化输出与校验重试",
        "提示词评测闭环",
        "RAG 检索增强",
        "LangGraph",
        "多模型网关 / SSE 流式",
        "脱敏与 Token 成本治理",
        "Claude Code / Codex (MCP · Hooks)",
      ],
    },
    {
      category: "端侧与基础设施",
      items: [
        "React / TypeScript",
        "Kotlin / Jetpack Compose",
        "Linux 排障 (systemd / pidstat)",
        "Docker Compose / PM2",
        "Nginx / Certbot / Fail2ban",
        "自建 VPS 运维",
      ],
    },
  ],

  /* 自建与生产实践（已脱敏，不含私有仓库死链或内部敏感信息） */
  featuredProjects: [
    {
      name: "网页桌游全栈联机合集 (Web Boardgames Suite)",
      badge: "自建上线",
      url: "",
      summary:
        "独立开发并常驻部署的 11 款经典桌面游戏 + 大厅门户（含《七大奇迹：对决》《璀璨宝石》《花砖物语》《卡卡颂》《拼布艺术》《情书》《垃圾生存》等）。采用 12 个独立 Node.js 微服务 + WebSocket 权威状态同步，支持 4 位房间码与传输层暗牌脱敏防 F12 窥牌作弊。",
      metrics: ["11 款联机桌游", "12 个独立微服务", "传输层暗牌防作弊"],
      tags: ["React 19", "TypeScript", "Node.js", "WebSocket", "PM2", "Nginx"],
    },
    {
      name: "AI 竞品商单监测与机会雷达",
      badge: "生产实践",
      url: "",
      summary:
        "独立负责的自动化情报闭环：定时追踪 55 个行业内容源，基于 LLM 识别合作形式并比对基线生成机会池，双向同步协作表格；将人工复核中的误判样本脱敏回灌，完成提示词 v2→v10 版本化评测与内容哈希增量断点续跑。",
      metrics: ["5,363 篇采集", "644 条商机", "1,252 次复核闭环"],
      tags: ["Python", "FastAPI", "SQLite (WAL)", "LLM", "systemd", "Nginx"],
    },
    {
      name: "多平台评论舆情监控与标注台",
      badge: "生产实践",
      url: "",
      summary:
        "汇聚 7 大内容平台评论数据，打标 Worker 与入库解耦（批量 + 4 路并发 + 退避熔断 + 每日预算上限），自动识别高风险情绪实时告警；配套 Word/PDF 清洗为 Markdown 的 8 人协作标注台（文档锁与审计日志）。",
      metrics: ["40,749 条评论", "972 条高风险告警", "1,270 万 Token ≈ $2.5"],
      tags: ["Python", "FastAPI", "MySQL", "React", "Express", "LLM"],
    },
    {
      name: "多模型 AI 中台与智能体协同体系",
      badge: "生产实践",
      url: "",
      summary:
        "基于 OpenWebUI / LibreChat 定制 OpenAI 兼容多模型网关与 SSE 增量流式推送，结合 pgvector 与 Meilisearch 构建检索能力，落地 36 个业务智能体及长连接协同 Bot（群内 @Bot 自然语言排日程、项目协同看板）；单台 4C/7G 服务器稳定承载 30+ 自建服务与 12 个容器。",
      metrics: ["36 个业务智能体", "30+ 生产服务", "pgvector + SSE"],
      tags: ["Node.js", "Python", "pgvector", "Meilisearch", "Docker", "Nginx"],
    },
  ],

  /* GitHub 原创开源项目（仅收录原创公开仓库，自动排除 Fork） */
  openSourceProjects: [
    {
      name: "myDV",
      url: "https://github.com/yangyu2004/myDV",
      lang: "Kotlin / Compose",
      summary:
        "面向大屏重建的原生 Android TV 播放器：只读沉浸播放、智能软硬解码兜底与局域网扫码登录。",
    },
    {
      name: "Context Vault 2.0",
      url: "https://github.com/yangyu2004/context-vault",
      lang: "Node.js / SQLite / Vue",
      summary:
        "终端优先的 AI 对话档案与恢复工具（Claude++）：导出 ZIP 入库 SQLite、重建 Claude / Codex Desktop 会话，103 测试通过、写入前自动备份回滚。",
    },
    {
      name: "Antigravity Pulse",
      url: "https://github.com/yangyu2004/antigravity-pulse",
      lang: "JavaScript",
      summary:
        "AI 编程 IDE 可观测插件：内联任务进度卡片、生命周期卡死监控、Token 吞吐与额度面板及共享黑板协作。",
    },
    {
      name: "Claude Account Mux",
      url: "https://github.com/yangyu2004/claude-account-mux",
      lang: "JavaScript / CLI",
      summary:
        "Claude Desktop 多账号隔离与快速切换工具，切号同时保留 Claude Code 记忆与本地恢复会话。",
    },
    {
      name: "Pixel Batch Setup",
      url: "https://github.com/yangyu2004/pixel-batch-setup",
      lang: "Python / ADB",
      summary:
        "Google Pixel 原生 Android 批量自动化运维工具箱：根治国内局域网 Wi-Fi 受限断连，支持静默装包与持久无线 ADB。",
    },
  ],

  /**
   * 文章与公开文档（支持 Google Docs / 飞书公开文档 / GitHub / 站内链接）
   *
   * 接入 Google Docs 的方式：
   * 1. 在 Google Docs 点「文件 → 共享 → 发布到网络」（推荐，生成 /pub 网页版，干净且不露编辑栏）
   *    或点右上角「共享」设为「知道链接的任何人可查看」；
   * 2. 把链接按下面格式加进 docs 数组即可，推送后自动生效：
   *
   * {
   *   title: "我的 JVM 与并发排查笔记",
   *   source: "Google Docs",
   *   date: "2026-12",
   *   summary: "线上高并发场景下的 GC、线程池与锁竞争定位清单。",
   *   url: "https://docs.google.com/document/d/e/你的发布ID/pub",
   *   note: "海外直连"
   * }
   */
  docs: [],

  interests: [
    {
      title: "AI 编程工具",
      detail: "深度使用与扩展 Claude Code / Codex，探索 MCP、Hooks 与多 Agent 协同工作流。",
    },
    {
      title: "自建基础设施",
      detail: "多节点 VPS 组网、安全加固、Nginx 反代、可观测监控与低成本个人云方案。",
    },
    {
      title: "小游戏开发",
      detail: "热衷将经典实体桌游数字化为轻量 WebSocket 联机小游戏，关注状态机与交互手感。",
    },
    {
      title: "短剧创作",
      detail: "结合 AI 工具探索短剧选题结构、叙事节奏与自动化内容管线。",
    },
  ],
};
