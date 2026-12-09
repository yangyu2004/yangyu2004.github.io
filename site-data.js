/**
 * yangyutopia.cv 站点内容配置（单一数据源）
 *
 * 以后修改自我介绍、技术栈、项目或联系方式，只需编辑本文件，
 * 然后执行 git add . && git commit -m "update content" && git push 即可自动重新部署。
 *
 * 隐私提醒：本仓库公开托管于 GitHub Pages，请勿在此填入手机号、住址、身份证号或未脱敏的企业内部信息。
 */
window.SITE_DATA = {
  meta: {
    domain: "yangyutopia.cv",
    title: "羊羽 · Java 后端 & AI 应用工程",
    description:
      "羊羽的个人主页 — Java 后端开发与 AI Agent 全栈工程化实践，常住北京。",
    year: "2026",
  },

  profile: {
    name: "羊羽",
    handle: "@yangyu2004",
    location: "北京",
    status: "Java 后端 · AI 应用 / Agent 工程",
    tagline: "Java 后端工程底座 × AI Agent 生产级全栈交付",
    bio: [
      "后端开发工程师，以 Java / Spring / MySQL / Redis 分布式与高并发工程为底座，专注将 LLM 与多 Agent 工作流真正落地到可观测、可控成本的生产系统中。",
      "偏好克制、可靠、易维护的系统设计；工作之外常折腾 AI 编程工具链、自建 VPS 基础设施，也会做些小游戏和短剧创作实验。",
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
        "Node.js (Express)",
      ],
    },
    {
      category: "数据与存储",
      items: ["MySQL", "Redis", "SQLite (WAL)", "MongoDB", "RabbitMQ"],
    },
    {
      category: "AI 应用与 Agent",
      items: [
        "Agent 编排与多路由",
        "结构化输出与校验重试",
        "提示词评测迭代",
        "RAG (pgvector / Qdrant / ES)",
        "LangGraph",
        "多模型网关 / SSE 流式",
        "脱敏与 Token 预算治理",
        "Claude Code / Codex (MCP · Hooks)",
      ],
    },
    {
      category: "基础设施与运维",
      items: [
        "Linux 排障 (systemd / pidstat)",
        "Docker Compose",
        "Nginx 反代鉴权",
        "Certbot / Fail2ban",
        "自建 VPS 架构",
        "Git",
      ],
    },
  ],

  projects: [
    {
      name: "Claude++ (context-vault) & Account Mux",
      badge: "开源",
      url: "https://github.com/yangyu2004/context-vault",
      summary:
        "本地优先的 AI 对话数据管理工具。将官方导出包解析入本地 SQLite 并重建到 Claude / Codex Desktop 会话列表，写入前自动备份、失败自动回滚；配套多账号隔离与记忆共享机制。",
      metrics: ["103 测试通过", "本地 SQLite", "原子备份回滚"],
      tags: ["Node.js", "SQLite", "JSONL", "Vue", "CLI"],
    },
    {
      name: "AI 竞品商单监测与机会雷达",
      badge: "生产实践",
      url: "",
      summary:
        "独立负责的自动化情报闭环。定时追踪 55 个行业内容源，通过 LLM 识别合作形式并与基线比对生成机会池，双向同步至协作表格；将人工复核中的误判样本脱敏回灌，完成提示词 v2→v10 版本化评测与断点续跑。",
      metrics: ["5,363 篇采集", "644 条商机", "1,252 次复核闭环"],
      tags: ["Python", "FastAPI", "SQLite (WAL)", "LLM", "systemd", "Nginx"],
    },
    {
      name: "多平台评论舆情监控与标注台",
      badge: "生产实践",
      url: "",
      summary:
        "汇聚 7 大内容平台评论数据，将打标 Worker 与入库解耦（批量 + 4 路并发 + 退避熔断 + 每日预算上限），自动识别高风险情绪并触发实时告警；配套 Markdown 清洗与 8 人协作标注台（文档锁与审计日志）。",
      metrics: ["40,749 条评论", "972 条高风险告警", "1,270 万 Token ≈ $2.5"],
      tags: ["Python", "FastAPI", "MySQL", "React", "Express", "LLM"],
    },
    {
      name: "多模型 AI 中台与智能体协同平台",
      badge: "生产实践",
      url: "",
      summary:
        "基于 OpenWebUI / LibreChat 定制 OpenAI 兼容多模型网关与 SSE 实时流式推送，落地 36 个业务智能体（枢纽调度 + 专业 Agent）及长连接协同机器人；单台 4C/7G 服务器承载 30+ 自建服务与 12 个容器稳定运行。",
      metrics: ["36 个业务智能体", "30+ 生产服务", "SSE 增量流式"],
      tags: ["Node.js", "LibreChat", "OpenWebUI", "SSE", "Docker", "Nginx"],
    },
    {
      name: "myDV & Antigravity Pulse",
      badge: "开源",
      url: "https://github.com/yangyu2004/myDV",
      summary:
        "业余开源探索：面向大屏的 Kotlin/Compose 原生电视播放器（智能解码兜底、局域网扫码登录），以及面向 AI 编码助手的轻量可观测插件（任务流卡片、生命周期守护与吞吐面板）。",
      metrics: ["Kotlin / Compose", "AI 插件工具链", "持续维护"],
      tags: ["Kotlin", "Jetpack Compose", "JavaScript", "CLI"],
    },
  ],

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
      title: "小游戏",
      detail: "喜欢研究轻量化交互与局域网/网页联机小游戏的快速原型实现。",
    },
    {
      title: "短剧创作",
      detail: "结合 AI 工具探索短剧选题结构、叙事节奏与自动化内容管线。",
    },
  ],
};
