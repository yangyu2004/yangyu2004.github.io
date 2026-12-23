/**
 * yangyutopia.cv — 站点全量内容配置（单一数据源 Single Source of Truth）
 *
 * 维护约定：
 * 1. 日常更新个人简介、岗位视角（roleLenses）、履历、技术栈、项目深潜、开源仓库、排障手记或 FAQ，只需修改本文件，
 *    然后执行 `node tools/sync-geo.mjs` 自动同步 index.html 静态预渲染块、JSON-LD、llms.txt、llms-full.txt、resume.json 与 sitemap.xml。
 * 2. 支持通过 URL 参数定向投递不同岗位视角（含历史参数无缝兼容）：
 *    - https://yangyutopia.cv/                      （默认综合视角）
 *    - https://yangyutopia.cv/?role=ai-platform     （方向 1：AI 效能与企业 AI 平台 / FDE，兼容 ?role=fde）
 *    - https://yangyutopia.cv/?role=internal-tools  （方向 2：内部工具全栈与研发效能，兼容 ?role=ai-app）
 *    - https://yangyutopia.cv/?role=devops-infra    （方向 3：全栈 DevOps 与 AI 基础设施）
 *    - https://yangyutopia.cv/?role=agent           （专项：AI Agent 系统研发）
 *    - https://yangyutopia.cv/?role=java-ai         （专项：Java + AI 后端开发）
 * 3. 修改后执行：node tools/sync-geo.mjs && git add . && git commit -m "docs: update cv and geo assets" && git push origin main
 *
 * 隐私与合规红线（公开仓库）：
 * - 严禁写入真实手机号、身份证号、精确住址、服务器公网/内网 IP 或任何密钥凭证。
 * - 仅收录合规的企业工程实践与纯技术开源工具；企业项目统一采用工程脱敏表述，不暴露客户/雇主内部代号与未公开链接。
 */
window.SITE_DATA = {
  meta: {
    domain: "yangyutopia.cv",
    siteUrl: "https://yangyutopia.cv",
    title: "羊羽 · AI 效能平台 / 内部工具全栈 / 全栈 DevOps 与 Agent 工程",
    description:
      "羊羽 (@yangyu2004) 的个人技术主页与在线工程履历 — 覆盖企业级多模型 API 网关与 FinOps 治理、内部核心业务系统全栈研发、混合算力零中断 DevOps/SRE 及有界状态机 Agent 生产交付。",
    keywords: [
      "AI Enablement Engineer",
      "AI 效能工程师",
      "企业 AI 平台工程师",
      "内部工具全栈工程师",
      "研发效能工程师",
      "全栈 DevOps",
      "AI 基础设施工程师",
      "Forward Deployed Engineer",
      "AI Agent 系统工程师",
      "Java AI 后端开发",
      "LLM Gateway",
      "FinOps",
      "LangGraph",
      "yangyu2004",
      "羊羽",
    ],
    year: "2026",
    updatedAt: "2026.12",
    lastModifiedISO: "2026-12-23",
  },

  profile: {
    name: "羊羽",
    alternateNames: ["yangyu2004", "Yangyu"],
    handle: "@yangyu2004",
    location: "北京",
    regionCode: "CN-BJ",
    timezone: "UTC+8",
    status: "AI 效能与企业 AI 平台 · 内部工具全栈 · 混合算力 DevOps / Java 底座",
    tagline: "扎根业务现场，以多模型容灾网关、确定性状态机与严苛发布门禁交付可控成本的生产级系统",
    focusRoles:
      "AI 效能 / 企业 AI 平台工程师 · 内部工具全栈 / 研发效能工程师 · 全栈 DevOps / AI 基础设施工程师 · AI Agent / Java 后端工程师",
    bio: [
      "全栈与企业 AI 平台工程师，具备企业级 Java（Spring Boot / 达梦 DM8 / MySQL / 分布式调度）后端根基与高密度 AI 原生系统端到端交付经验。现于 2 人精干技术团队直接对接商务、编辑、运营、财务四条业务线，独立主导多供应商 LLM 容灾网关与 180+ 资产 FinOps 治理、竞品商机雷达、全域评论风控、跨子站统一 SSO 及办公自动化矩阵，并共建主导 13 阶段内容生产 Agent 管线的流式协同、旁路守护与双机发布体系。",
      "坚持「确定性逻辑归状态机与静态校验，开放语义推理有界交给模型，线上变更严守只读预检与可逆回滚」：在单台 4C/7G 云主机协同本地算力工作站的成本边界内稳态托管 34+ 常驻生产服务与 12 个容器，落地 7 模块网关原生熔断、两批零中断系统内核加固、1,500+ 自动化回归门禁与千万级 Token 美元级成本控制。",
    ],
    github: {
      username: "yangyu2004",
      url: "https://github.com/yangyu2004",
    },
    email: "yangyutopia@gmail.com",
  },

  /* 历史 URL 参数兼容别名映射 */
  roleLensAliases: {
    fde: "ai-platform",
    "ai-enablement": "ai-platform",
    "ai-app": "internal-tools",
    fullstack: "internal-tools",
    devops: "devops-infra",
    sre: "devops-infra",
    java: "java-ai",
  },

  /* 六大目标岗位定向阅读视角（聚焦 1 AI效能平台 / 2 内部工具全栈 / 3 全栈DevOps 三大主投方向 + Agent / Java 专项） */
  roleLenses: [
    {
      id: "all",
      label: "综合总览",
      shortLabel: "综合",
      status: "AI 效能与企业 AI 平台 · 内部工具全栈 · 混合算力 DevOps / Java 底座",
      tagline: "扎根业务现场，以多模型容灾网关、确定性状态机与严苛发布门禁交付可控成本的生产级系统",
      lensNote:
        "综合总览视角：全景呈现「AI 网关与效能平台 + 核心内部工具全栈 + 混合算力零中断运维」闭环；切换上方标签可定向重排项目并一键导出 2 页定制 PDF 简历。",
      bio: [
        "全栈与企业 AI 平台工程师，具备企业级 Java（Spring Boot / 达梦 DM8 / MySQL / 分布式调度）后端根基与高密度 AI 原生系统端到端交付经验。现于 2 人精干技术团队直接对接商务、编辑、运营、财务四条业务线，独立主导多供应商 LLM 容灾网关与 180+ 资产 FinOps 治理、竞品商机雷达、全域评论风控、跨子站统一 SSO 及办公自动化矩阵，并共建主导 13 阶段内容生产 Agent 管线的流式协同、旁路守护与双机发布体系。",
        "坚持「确定性逻辑归状态机与静态校验，开放语义推理有界交给模型，线上变更严守只读预检与可逆回滚」：在单台 4C/7G 云主机协同本地算力工作站的成本边界内稳态托管 34+ 常驻生产服务与 12 个容器，落地 7 模块网关原生熔断、两批零中断系统内核加固、1,500+ 自动化回归门禁与千万级 Token 美元级成本控制。",
      ],
      projectOrder: [
        "enterprise-ai-hub-suite",
        "editorial-agent-pipeline",
        "business-intelligence-radar",
        "hybrid-infra-security-sre",
        "omnimedia-risk-platform",
        "java-enterprise-systems",
        "nl2sql-langgraph-engine",
        "web-boardgames-suite",
      ],
    },
    {
      id: "ai-platform",
      label: "AI 效能与平台",
      shortLabel: "AI效能",
      status: "AI Enablement & Platform Engineer / FDE · 多模型网关容灾、FinOps 治理与业务落地",
      tagline: "打通企业多模型容灾网关、180+ 资产 FinOps 治理、36 个角色化工作流与评测回流闭环",
      lensNote:
        "方向 1 · AI 效能与企业 AI 平台视角（?role=ai-platform，兼容 ?role=fde）：重点置顶多租户 LLM 网关 7 模块熔断、180+ 资产成本治理、36 个部门工作流及业务现场评测闭环。",
      bio: [
        "深耕企业 AI 基础设施供给与跨业务线规模化落地（AI Enablement / FDE）：从零构建多业务池双向隔离的多供应商 LLM 聚合网关，开发 7 模块错误语义分流熔断补丁与 30s 实时配额看板（高峰成功率 98%+、95.4% 会话粘性缓存命中）；将分散台账清洗整合为 180+ 企业 AI 资产总库，落实到期自动预警、明文凭据剥离与月度精细化 FinOps 成本对账。",
        "直接嵌入商务、编辑、运营、财务一线流程把痛点转化为高采纳率 AI 工具：将 4 部门 51 项零散需求收敛为「6 路由枢纽 + 30 场景工作流」与 12+ 协同自动化机器人；为商务构建竞品雷达挖掘 644 条增量商机（1,252 次复核安全回流驱动 Prompt v2→v10），并以约 $2.5 的千万 Token 成本完成 40,749 条跨平台评论风控分级。",
      ],
      projectOrder: [
        "enterprise-ai-hub-suite",
        "business-intelligence-radar",
        "editorial-agent-pipeline",
        "omnimedia-risk-platform",
        "hybrid-infra-security-sre",
        "nl2sql-langgraph-engine",
        "java-enterprise-systems",
        "web-boardgames-suite",
      ],
    },
    {
      id: "internal-tools",
      label: "内部工具全栈",
      shortLabel: "全栈效能",
      status: "Internal Tools & Developer Productivity Engineer · 全栈业务工作台与质量门禁建设",
      tagline: "以 Python / Node.js / Java + React 全栈敏捷交付内部核心生产平台，用自动化测试与旁路解耦替代人肉救火",
      lensNote:
        "方向 2 · 内部工具全栈与研发效能视角（?role=internal-tools，兼容 ?role=ai-app）：重点置顶核心编审工作台全栈迭代（1,500+ 回归单测）、企业协同工具矩阵、数据看板口径治理与自研 IDE 效能插件。",
      bio: [
        "兼具扎实的 Java（Spring Boot / MyBatis-Plus / 达梦 DM8）工程功底与 Python（FastAPI）、Node.js（Express）、TypeScript / React 全栈端到端交付能力。在无专职 PM 的 2 人技术团队中，独立或主导交付内容协同编审台、竞品商机雷达、全域数据看板、8 人领锁标注台、移动端适配招聘库（实时同步 13 部门）及会议室按月自动分表引擎等 10+ 套内部核心系统。",
        "深度实践研发效能与质量工程：建立标准化分层 PR 模板、单仓 1,500+ 自动化回归套件与多轮异源独立只读 Code Review 门禁，近 5 周密集推进与合入 50+ 生产级变更零回滚事故；在现网冻结期设计零改动独立旁路通知守护进程平滑上线，并自研非侵入式多会话总控任务黑板插件（Antigravity Pulse v0.13.0）。",
      ],
      projectOrder: [
        "editorial-agent-pipeline",
        "enterprise-ai-hub-suite",
        "omnimedia-risk-platform",
        "java-enterprise-systems",
        "business-intelligence-radar",
        "hybrid-infra-security-sre",
        "web-boardgames-suite",
        "nl2sql-langgraph-engine",
      ],
    },
    {
      id: "devops-infra",
      label: "全栈 DevOps",
      shortLabel: "DevOps",
      status: "Full-Stack DevOps & AI Infrastructure Engineer · 混合算力运维、零中断加固与高可用容灾",
      tagline: "在受限成本下稳态托管 34+ 生产服务与双机 AI 集群，兼具 SRE 变更纪律与代码级根因排障能力",
      lensNote:
        "方向 3 · 全栈 DevOps 与 AI 基础设施视角（?role=devops-infra）：重点置顶两批零中断系统内核加固、网关只读卷热补丁容灾、双机空窗发布与断网 7/7 回放验收、入侵取证及自动化备份恢复演练。",
      bio: [
        "具备云主机（Linux）与本地工作站（macOS / 虚拟化沙箱）混合算力集群独立架构运维能力，同时拥有 Python / Node.js / Java 服务端研发功底，能够直接深入应用代码与协议层编写熔断补丁、旁路守护进程与监控看板，而非停留于表层脚本运维。",
        "在单台 4C/7G 云主机 + 多台算力节点上稳态编排 34+ 常驻服务、12 个容器与 13 个 HTTPS 入口：主导生产管理后台两批零业务中断纵深加固（含 187 软件包与 7 个 Linux 内核包平滑升级、SSH 公钥 32 天日志审计、Nginx auth_request 滑动续期反代）；建立「只读预检 → 空窗切版 → SHA-256 校验 → 断网 7/7 样本回放验收 → 原子回滚」发布体系与每日自动全量备份恢复演练闭环。",
      ],
      projectOrder: [
        "hybrid-infra-security-sre",
        "enterprise-ai-hub-suite",
        "editorial-agent-pipeline",
        "omnimedia-risk-platform",
        "java-enterprise-systems",
        "business-intelligence-radar",
        "nl2sql-langgraph-engine",
        "web-boardgames-suite",
      ],
    },
    {
      id: "agent",
      label: "Agent 系统",
      shortLabel: "Agent",
      status: "AI Agent Systems Engineer · 多阶段有界状态机、双层事实核验与流式人机协同",
      tagline: "拆解单体黑盒 Prompt，构建有界状态机、断言—信源双重校验与流式停滞自愈的生产级 Agent",
      lensNote:
        "专项 · Agent 系统研发视角（?role=agent）：重点置顶 13 阶段证据链状态机、LangGraph 7 节点双路召回自纠错引擎、420s 流式停滞看门狗与 W3C 批注防漂移人机接力。",
      bio: [
        "专注于复杂长链路 Agent 的生产级可靠性工程。共建并主导核心演进 13 阶段商业深度写作 Agent 管线（前 6 步事实调查与反证搜索 + 后 7 步结构化编排）、NDJSON/SSE 三通道流式协同桥接层及无侵入旁路阶段通知服务；设计基于 LangGraph 的双路混合召回 NL2SQL 自纠错引擎，并在企业内部编排落地「6 路由枢纽 + 30 场景工作流」。",
        "系统化治理生产 Agent 三大痛点：用「0.2s 静态引用/行长检查 + 独立只读模型核对原文语义」双门禁抑制幻觉与曲解；按线上真实分位数遥测区分全局硬超时与 420s 流式无输出停滞看门狗根治静默挂起；用 W3C 四元组上下文指纹解决多人划词批注在模型局部重写后的偏移丢失。",
      ],
      projectOrder: [
        "editorial-agent-pipeline",
        "nl2sql-langgraph-engine",
        "business-intelligence-radar",
        "enterprise-ai-hub-suite",
        "omnimedia-risk-platform",
        "hybrid-infra-security-sre",
        "java-enterprise-systems",
        "web-boardgames-suite",
      ],
    },
    {
      id: "java-ai",
      label: "Java + AI 后端",
      shortLabel: "Java+AI",
      status: "Java & AI Backend Engineer · Spring Boot 企业级底座与高可靠 AI 服务端工程",
      tagline: "以 Spring Boot 事务幂等、SQL 调优与持久化队列思维，构建高可靠的企业级 AI 后端服务",
      lensNote:
        "专项 · Java + AI 后端视角（?role=java-ai）：重点置顶 Spring Boot / MyBatis-Plus / 达梦 DM8 / Redis / xxl-job 生产调优，以及事务外发箱（Outbox）、热快照缓存与网关熔断在 AI 系统中的落地。",
      bio: [
        "具备扎实的 Java 企业级后端交付基础与生产级 AI 系统工程能力。在科研院所实操考核平台与港口大宗物流 TMS 项目中，基于 Spring Boot、MyBatis-Plus、达梦 DM8、MySQL、Redis 与 xxl-job 交付过视频时间窗防重放答题闭环、POI+ECharts 自动化简报引擎、三级关联查询 N+1 治理（耗时 -52.5%）与乐观并发幂等定时下架。",
        "将传统后端的严谨纪律深度迁移至大模型服务端开发：在评论风控与企业多模型网关中落地 MySQL Transactional Outbox 持久化告警队列（租约认领、指数退避、死信隔离）、多供应商网关 7 模块错误分类熔断、Nginx auth_request 跨服务滑动续期 SSO，以及 9.62s → 8ms 的热快照预热改造。",
      ],
      projectOrder: [
        "java-enterprise-systems",
        "omnimedia-risk-platform",
        "enterprise-ai-hub-suite",
        "business-intelligence-radar",
        "nl2sql-langgraph-engine",
        "hybrid-infra-security-sre",
        "editorial-agent-pipeline",
        "web-boardgames-suite",
      ],
    },
  ],

  /* 首屏 4 项业务结果与生产工程核心指标（附透明统计口径） */
  telemetry: [
    {
      value: "98%+ / 95.4%",
      label: "多模型网关可用率与缓存命中",
      detail:
        "7 模块错误分流熔断 + 60s 主动探活容灾（高峰 0 次 429 阻塞）· 纳管 180+ AI 资产与 36 个部门工作流",
    },
    {
      value: "644 条",
      label: "增量商机线索挖掘",
      detail:
        "监测 55 核心 + 288 扩展源 · 5,363 篇采集 → 4,835 篇有效正文 → 872 篇商单，驱动 1,252 次复核回流",
    },
    {
      value: "40,749",
      label: "评论风险流批分级",
      detail:
        "拦截 972 条高危公关预警 · 20 条×4 路微批将 1,270 万 Token 压在 ≈ $2.5 · 看板热快照 9.62s → 8ms",
    },
    {
      value: "34+ 服务",
      label: "混合集群零中断稳态托管",
      detail:
        "单台 4C/7G 云主机 + 本地工作站 · 两批零中断内核加固 · 1,500+ 回归单测门禁与断网 7/7 样本回放验收",
    },
  ],

  telemetryFootnote:
    "口径说明：现职混合生产环境由单台 4C/7G 云主机协同本地算力工作站承载 34+ 常驻服务与 12 个容器；多模型容灾网关、FinOps 资产总库、商机雷达、评论风控、统一 SSO 与办公自动化矩阵由本人独立端到端交付，13 阶段写作管线为 2 人团队共建（本人主导流式桥接、旁路守护、停滞看门狗、双上游降级与双机发布验收）。",

  /* 工程履历与演进脉络（企业名称已按公开仓库规范脱敏为行业与业务域描述） */
  experiences: [
    {
      period: "2026.04 — 至今",
      role: "AI 效能平台与全栈工程师（技术部核心研发 / 基础设施负责人）",
      org: "商业内容与数字媒体科技团队 · 技术部（北京）",
      badge: "现职 · 2 人技术团队",
      summary:
        "直接嵌入商务、编辑、运营、财务四条非技术业务线，一人横跨「企业 AI 网关与 FinOps 治理 + 内部核心业务系统全栈研发 + 混合算力集群 DevOps/SRE」，承担从需求抽象、架构开发、自动化评测门禁到零中断发布运维的完整闭环。",
      highlights: [
        "多模型容灾网关与 180+ 资产 FinOps 治理：从零部署多业务池双向隔离的 LLM 聚合网关（抹平 7+ 模型家族 SSE 流式差异，会话粘性路由缓存命中率 95.4%），开发 7 模块原生熔断补丁与 30s 免登配额看板（高峰成功率 98%+）；清洗整合 4 套分散台账建立锁权《AI 资产总库》（纳管 180+ 账号/密钥资产，剥离 200+ 明文残留），落地到期自动提醒与月度精细化成本对账冲抵。",
        "内部工具全栈矩阵与业务情报闭环：独立交付竞品商单雷达（4,835 篇有效分析挖掘 644 条增量商机，联动 1,252 次业务复核驱动 Prompt v2→v10）、7 平台评论风控看板（分级 40,749 条评论、首屏 9.62s 降至 8ms）、36 个角色化 AI 工作流、移动端适配招聘系统（实时同步 13 部门）、会议室按月自动分表引擎及零落盘算薪工具。",
        "13 阶段写作 Agent 管线全栈攻坚与质量门禁：主导 NDJSON/SSE 三通道流式桥接、420s 流式停滞看门狗、31 个外部采集接口双上游自动降级、动图保帧强校验回滚与 XSS 清理；现网冻结期设计零改动独立旁路通知守护进程平滑上线；建立 1,500+ 回归用例、多轮异源独立只读 Code Review 与断网 7/7 样本回放验收体系（近 5 周高频推进/合入 50+ PR 零回滚事故）。",
        "混合算力集群零中断加固与高密度 SRE：单台 4C/7G 云主机 + 本地工作站稳态托管 34+ 常驻服务与 12 个容器；完成生产后台两批零中断安全加固（含 187 软件包与 7 个内核包升级、32 天日志审计清理 SSH 公钥、Nginx auth_request 30 天滑动续期 SSO）、节点入侵取证、多机长连接双活脑裂解除及每日 03:50 全量备份恢复演练。",
      ],
      tech: [
        "Python (FastAPI)",
        "Node.js (ESM)",
        "TypeScript / React",
        "LLM Gateway & FinOps",
        "MySQL (Outbox) / SQLite (WAL)",
        "Docker / Linux SRE",
        "Nginx SSO",
        "Pytest (1,500+ 回归)",
      ],
    },
    {
      period: "2025.09 — 2026.02",
      role: "Java 后端与 AI 应用开发工程师",
      org: "科研院所数字化实操考核与测评平台项目（北京）",
      badge: "企业级 Java · 驻场项目交付",
      summary:
        "驻场参与在线实操考核与智能化测评平台完整交付周期，负责题库与动态视频答题核心后端、可视化 PPT 简报自动生成服务、国产达梦数据库（DM8）兼容适配、私有化推理环境部署及慢接口 SQL 调优。",
      highlights: [
        "动态时间窗考核闭环与达梦 DM8 适配：基于 Spring Boot + MyBatis-Plus + 达梦 DM8 + Redis 构建多题型题库与积分联动体系，完成 DM8 方言与分页事务兼容；利用 Redis 会话状态机与原子幂等标记实现实操教学视频「指定时间窗动态弹窗答题 + 防重放自动判分」。",
        "可视化 PPT 评估报告自动导出与跨系统容错：基于 Apache POI 构建结构化简报生成引擎，动态解析并嵌入前端 ECharts 渲染图表替代人工汇总排版，并通过连接池化 HttpClient 实现跨系统带超时重试的容错同步。",
        "三级树状查询 N+1 性能折半：定位「项目—阶段—步骤」强关联详情接口的三层嵌套查库瓶颈，重构为 MyBatis 批量 IN 预取 + Java 内存哈希表分组组装，单次请求数据库往返由 O(N) 收敛至固定 4 次，接口平均耗时由 61ms 降至 29ms（-52.5%）。",
      ],
      tech: [
        "Java",
        "Spring Boot",
        "MyBatis-Plus",
        "达梦数据库 (DM8)",
        "Redis",
        "Apache POI / ECharts",
        "Docker / Linux",
      ],
    },
    {
      period: "2025.03 — 2025.07",
      role: "Java 后端研发实习生",
      org: "沿海港口大宗物流科技企业 · 无车承运 TMS 平台",
      badge: "Java 后端与定时调度",
      summary:
        "参与港口大宗货运核心运输管理系统（TMS）后端研发，负责运力生命周期状态流转、分布式定时任务幂等调度与重载车辆 GPS 电子围栏判定。",
      highlights: [
        "运力生命周期与多班次替班流：基于 Spring Boot / JeecgBoot 实现货运司机入驻资质核验、营运证照绑定、离职冻结状态机及多班次车辆替班交接业务流。",
        "货源时效分布式幂等调度：基于 xxl-job 定时扫描大宗货源发布时间窗与有效期，结合带前置状态条件的乐观并发更新保障超时自动下架与异常重试幂等性。",
        "车辆 GPS 轨迹流与港区电子围栏：对接行业货运公共定位接口拉取车辆实时经纬度流，先经矩形包围盒粗筛再结合高德空间距离接口完成港区装卸作业电子围栏自动触发。",
      ],
      tech: [
        "Java",
        "Spring Boot",
        "JeecgBoot",
        "MyBatis-Plus",
        "MySQL / Druid",
        "Redis",
        "xxl-job",
      ],
    },
    {
      period: "2021.09 — 2025.06",
      role: "计算机科学与技术 · 工学学士（全日制统招本科）",
      org: "河北科技学院",
      badge: "教育背景",
      summary:
        "系统修读数据结构与算法、操作系统、计算机网络、数据库系统原理与软件工程；独立完成基于 LangGraph + Qdrant + Elasticsearch 的双路混合召回 NL2SQL 问数引擎与 Spring Boot 后端工程实践。",
      highlights: [],
      tech: ["数据结构与算法", "操作系统", "计算机网络", "数据库系统原理", "软件工程"],
    },
  ],

  /* 工程设计准则（去口号化，对应具体线上架构取舍） */
  principles: [
    {
      index: "P1",
      title: "确定性状态机包裹概率推理",
      detail:
        "拒绝把复杂业务规则堆进千行单体 Prompt。用有界状态机拆解阶段输入输出 Schema，用 0.2s 静态校验脚本拦截孤儿引用与格式越界，再由独立只读模型对照原文核验语义忠实度。",
    },
    {
      index: "P2",
      title: "无侵入旁路演进与停滞自愈",
      detail:
        "现网冻结或高风险变更优先采用独立旁路守护与只读卷热补丁挂载实现零重启交付；长耗时流式调用严格区分全局硬超时与 420s 无输出停滞看门狗（Stall Watchdog），告警仅在状态跃迁点触发。",
    },
    {
      index: "P3",
      title: "人工复核回流与 FinOps 单位成本控制",
      detail:
        "将业务人员日常漏判/误判沉淀为离线回归集（经 PII 脱敏与纯数据 JSON 隔离封装），驱动 Prompt 版本化演进；配合内容哈希幂等、会话粘性缓存、微批限流与 180+ 资产台账对账，实现全链路成本可审计。",
    },
    {
      index: "P4",
      title: "只读预检（Dry-Run）与断网回放可逆发布",
      detail:
        "生产变更坚持「只读基线巡检 → 空窗原子切版 → SHA-256 与断网样本回放一致性验收 → 秒级回滚」；数据库回填默认事务回滚预演，高敏数据坚持最小权限与内存零落盘驻留。",
    },
  ],

  /* 五维结构化技术栈矩阵（仅收录有真实项目落地的技术项，core: true 渲染为主力高亮徽标） */
  stack: [
    {
      category: "AI 网关、Agent 与 FinOps",
      items: [
        { name: "多供应商 LLM 容灾网关 & 7 模块熔断", core: true },
        { name: "多阶段有界状态机 / LangGraph", core: true },
        { name: "引用锚点 & 独立只读模型语义核验", core: true },
        { name: "人工复核样本回流 & Prompt 回归评测", core: true },
        { name: "AI 资产 FinOps 治理 & 实时配额看板", core: true },
        { name: "会话粘性路由 (95.4% Cache 命中)", core: false },
        { name: "向量 + BM25 双路混合召回 (NL2SQL)", core: false },
      ],
    },
    {
      category: "Java 与全栈服务端工程",
      items: [
        { name: "Python (FastAPI / Pydantic v2 / 异步守护)", core: true },
        { name: "Node.js (Express / ESM 热补丁 / WebSocket)", core: true },
        { name: "Java (Spring Boot / MyBatis-Plus)", core: true },
        { name: "企业协同开放平台 (API / 多维表引擎 / 卡片 Bot)", core: true },
        { name: "xxl-job 分布式定时调度", core: false },
        { name: "Apache POI / HttpClient 连接池", core: false },
      ],
    },
    {
      category: "数据存储与混合检索",
      items: [
        { name: "MySQL (事务 / Outbox 持久化队列)", core: true },
        { name: "SQLite (WAL 并发 / node:sqlite / FTS)", core: true },
        { name: "Redis (会话状态机 / 幂等锁 / 缓存)", core: true },
        { name: "达梦数据库 (DM8 国产适配)", core: false },
        { name: "PostgreSQL (pgvector)", core: false },
        { name: "Qdrant / Elasticsearch (BM25)", core: false },
      ],
    },
    {
      category: "前端工作台与跨端研发",
      items: [
        { name: "TypeScript 5 / React 19", core: true },
        { name: "现代原生 Web (Dialog / ProseMirror / SSE)", core: true },
        { name: "Vue 3 / ECharts / SVG 实时看板", core: false },
        { name: "Kotlin / Jetpack Compose for TV", core: true },
        { name: "AndroidX Media3 (硬解防死锁)", core: false },
        { name: "Playwright + FFmpeg 确定性帧步进", core: false },
      ],
    },
    {
      category: "DevOps、安全加固与质量门禁",
      items: [
        { name: "Linux (Ubuntu) / macOS 混合算力集群 SRE", core: true },
        { name: "Nginx (auth_request SSO / 安全头反代)", core: true },
        { name: "Docker Compose / 只读卷沙箱隔离", core: true },
        { name: "UFW / fail2ban / SSH 审计 & 零中断内核升级", core: true },
        { name: "Tailscale / frp 连接池异地混合组网", core: false },
        { name: "Pytest (1,500+ 回归) / Vitest / 异源独立复审", core: true },
      ],
    },
  ],

  /* 项目分类过滤器定义 */
  projectCategories: [
    { id: "all", label: "全部系统" },
    { id: "ai-platform", label: "AI 平台、Agent 与内部工具" },
    { id: "infra-sre", label: "DevOps、安全加固与高可用基建" },
    { id: "backend-data", label: "Java 后端与数据检索" },
    { id: "fullstack-realtime", label: "全栈同构实时状态机" },
  ],

  /* 八大代表系统与架构深潜（覆盖 1 AI效能平台 / 2 内部工具全栈 / 3 全栈DevOps / Agent / Java 全矩阵，导出 PDF 自动精选当前视角前 4 项） */
  featuredProjects: [
    {
      id: "enterprise-ai-hub-suite",
      category: "ai-platform",
      name: "企业多模型容灾网关、180+ 资产 FinOps 治理与内部数字化工具矩阵",
      badge: "核心生产 · 独立架构与交付",
      url: "",
      summary:
        "支撑商务、编辑、运营、财务 4 个部门日常生产的统一 AI 与数字化底座：从零构建多业务池双向隔离的多供应商 LLM 容灾网关（7 模块原生熔断 + 30s 实时配额看板）与 180+ 资产 FinOps 总库；深度二开企业 AI 工作台落地 36 个角色化工作流，并交付跨子站 30 天滑动续期 SSO、移动端招聘库、会议室按月自动分表引擎与零落盘算薪套件。",
      metrics: [
        "高峰 98%+ 可用 / 95.4% 缓存命中",
        "7 模块网关熔断 · 180+ 资产 FinOps",
        "51 诉求 → 36 个角色化 AI 工作流",
        "招聘库 13 部门同步 & 自动月度分表",
      ],
      tags: [
        "多供应商 LLM 网关",
        "Node.js (ESM 补丁) / Python",
        "OpenWebUI / LibreChat 二开",
        "Nginx auth_request SSO",
        "多维表自动化引擎",
        "FinOps 成本治理",
      ],
      relatedDocId: "doc-gateway-deepdive",
      relatedDocLabel: "实战手记：Nginx 吞 Cookie 与网关 400 熔断 →",
      relatedDemoId: "gateway-failover",
      relatedDemoLabel: "交互演练：网关 400 熔断切流 ▸",
      detailsTitle: "展开架构细节：双池隔离与 7 模块熔断、180+ 资产 FinOps、跨子站 SSO 及内部工具矩阵",
      architectureFlow:
        "统一 SSO 鉴权边缘 (Nginx auth_request + 单值续期头映射) ─▶ ┬─ 多供应商 LLM 容灾网关 (双业务池双向隔离 / 7 模块错误分流熔断 / 60s 主动探活 / 30s 配额看板)\n                                                            ├─ 企业 AI 工作台 (6 部门路由枢纽 + 30 场景工作流 / 24h 会话粘性缓存 / 三级 RBAC)\n                                                            └─ 内部工具矩阵 (180+ 资产 FinOps 总库 / 13 部门招聘库 / 会议室月度自动分表 / 零落盘算薪)",
      highlights: [
        "双池双向隔离网关与 7 模块原生熔断：抹平 7+ 模型家族 SSE 流式差异并实施终态验证后的会话粘性路由（Prompt Cache 命中率 95.4%）；针对上游适配器将凭证/配额失效非标包装为 HTTP 400 截断 Failover 链路的盲区，独立开发 7 模块错误语义分流补丁（12 枚只读补丁热挂载零在途切换），自动摘除毒丸通道并配合 30s 免登看板与静默修复看门狗消除 5% 阈值误报。",
        "四表合一 FinOps 资产治理与无痕迹安全 SOP：将分散在 4 套历史台账的记录去重清洗为锁权《AI 资产总库》（14 列 + 5 视图，纳管 180+ 账号与密钥资产），剥离 200+ 处历史明文凭据残留，上线到期自动提醒工作流与月度支出精细化对账冲抵机制。",
        "内部核心工具快速全栈交付：落地「6 部门路由 + 30 业务工作流」与三级 RBAC 权限树；攻克 Nginx auth_request 多同名 Set-Cookie 吞票与 CSRF 覆盖缺陷实现 30 天滑动续期 SSO（53 项联测全过）；独立开发移动端适配招聘系统（实时同步 13 个真实部门架构与 Offer 直传预览）、会议室预约按月自动建表与跨月迁移引擎，以及本地回环零数据库驻留的财务算薪引擎。",
      ],
      guardrails:
        "网关公网边缘经受限反向隧道与防扫描反代收敛实现零管理面暴露；新内部应用上线前强制执行独立只读权限与接口边界审计；多节点协同机器人引入唯一实例守护与 message_id 幂等，彻底消除开发机与云端长连接双活脑裂。",
    },
    {
      id: "editorial-agent-pipeline",
      category: "ai-platform",
      name: "13 阶段证据链内容生产 Agent 管线、流式协同编审工作台与无损发布体系",
      badge: "核心生产 · 2 人共建 / 主导流式、旁路与发布门禁",
      url: "",
      summary:
        "解决深度商业内容生产中单体巨型 Prompt 易编造信源、局部改稿崩坏全文及现网高频迭代易中断业务的痛点：基于自研 Python 有界状态机拆解为「前 6 步事实调查反证 + 后 7 步结构化编排」，配套 NDJSON/SSE 三通道流式工作台、动图保帧强校验、冻结期无侵入旁路通知守护与 1,500+ 回归测试门禁。",
      metrics: [
        "13 阶段有界状态机 + 双层事实核验",
        "0 改动旁路守护 & 31 接口双源降级",
        "1,500+ 回归单测 & 多轮异源复审",
        "近 5 周 50+ PR 交付 · 断网 7/7 验收",
      ],
      tags: [
        "Python 状态机",
        "Node.js / React 工作台",
        "SSE 流式协议",
        "ProseMirror 批注锚定",
        "无侵入旁路守护",
        "Pytest (1,500+ 用例)",
      ],
      relatedDocId: "doc-agent-pipeline",
      relatedDocLabel: "实战手记：13 阶段状态机与批注防漂移 →",
      relatedDemoId: "editorial-anchor",
      relatedDemoLabel: "交互演练：双层核验与批注防漂移 ▸",
      detailsTitle: "展开架构细节：双层防幻觉、无侵入旁路通知、媒体防损校验与断网 7/7 回放门禁",
      architectureFlow:
        "多源选题信号 (31 接口双上游自动降级) ─▶ Stage 1 六步调查 (反证先行 + 结构化事实底账) ─▶ 独立只读模型语义复核 ─▶ Stage 2 七步成稿 (0.2s 引用/行长静态检查) ─▶ ProseMirror 审稿台 (W3C 批注防漂移 / 动图保帧强校验) ─▶ 旁路终态守护精准通知",
      highlights: [
        "阶段 Schema 契约与结构+语义双层防幻觉：各阶段仅消费落盘校验后的结构化 JSON 底账；第一层由 0.2s 静态检查拦截孤儿引用、死链与假 HTTP 200 空壳页，第二层拉起独立只读审查会话逐条核对断言与原始抓取段落语义一致性，主编新增角度仅触发约 15 秒增量定向补查。",
        "流式工作台全栈攻坚与媒体数据防损（本人主导）：构建 NDJSON/SSE 三通道流式桥接与 W3C 四元组上下文指纹防批注漂移；攻克 GIF/WebP 动图全链路保帧并在图层记录或缓存摘要不一致时强制拦截回滚（防止覆写原始素材）；清理 Web 端 3 处存储型 XSS、百条截断缺陷与并发重复提交隐患。",
        "冻结期无侵入旁路守护与严苛发布门禁（本人主导）：现网冻结期在不改主仓代码、不重启服务的前提下上线独立旁路守护进程，精准区分初稿入库与后台约 14 分钟可信度审查完结后再统一发卡提醒；建立「只读预检 → 空窗切版 → SHA-256 与 216 项文件核验 → 断网 7/7 样本回放完全一致验收 → 原子回滚」发布流。",
      ],
      guardrails:
        "按线上大稿单步结构化输出 266s 真实分位数将流式停滞看门狗阈值由 180s 校准至 420s 消除误杀；31 个外部数据采集接口配备共享超时预算与双上游自动切换 + 低余额预警；核心提交均经双环境单测、最高 1,500+ 回归套件与 3~5 轮异源独立只读复审把关。",
    },
    {
      id: "hybrid-infra-security-sre",
      category: "infra-sre",
      name: "混合算力集群零中断纵深安全加固、入侵取证与自动化灾备体系",
      badge: "基础设施与 SRE · 独立负责",
      url: "",
      summary:
        "面向高密度混合生产环境（单台 4C/7G 云主机协同多台本地 Mac/Ubuntu 虚拟化算力节点，承载 34+ 常驻服务、12 个容器与双机 AI 生产管线）的全栈 SRE 治理工程：完成两批零业务中断安全加固与 Linux 内核升级、节点入侵取证、异地混合组网优化、宿主机断电自愈及自动化全量备份恢复演练。",
      metrics: [
        "34+ 服务 / 12 容器 / 13 HTTPS 全绿",
        "187 软件包 + 7 内核包低峰平滑升级",
        "32.5 天日志审计 & 入侵取证闭环",
        "每日 03:50 全量备份 + 断电 9/9 自启",
      ],
      tags: [
        "Ubuntu Linux (Kernel 6.8)",
        "macOS 算力节点",
        "Nginx / UFW / fail2ban",
        "OpenSSH 审计",
        "Tailscale / frp 连接池",
        "MySQL / SQLite 灾备",
      ],
      relatedDocId: "doc-zero-downtime-sre",
      relatedDocLabel: "实战手记：零中断加固、旁路演进与灾备演练 →",
      relatedDemoId: "gateway-failover",
      relatedDemoLabel: "交互演练：双池容灾与探活 ▸",
      detailsTitle: "展开架构细节：两批零中断纵深加固、进程自 fork 与断电排障、混合组网与恢复演练",
      architectureFlow:
        "公网防扫边缘 (UFW 最小白名单 + fail2ban 激进封禁 + Nginx 4 项安全头) ◀── 受限反向隧道 / Tailscale 绕过路由 + frpc 连接池 ──▶ 本地双机算力与虚拟化沙箱集群 (免密断电 9/9 自启 + 进程级内存看门狗) ─▶ 每日 03:50 全量快照 + SHA-256 校验恢复演练",
      highlights: [
        "两批零业务中断纵深安全加固：批次一完成管理端口回环锁定、跨云隧道 5 端口白名单收敛、补齐 4 项 Nginx 安全响应头、清理废弃防火墙规则、将 7 个 SQLite 核心库收权至 600，并交叉比对 32.5 天认证日志清理冗余/疑似泄露 SSH 公钥及启用 fail2ban 激进封禁；批次二通过定时 systemd-run 于凌晨低峰升级 187 个系统包与 7 个 Linux 内核包并受控重启，8 项核心服务、12 个容器、5 条隧道及 13 个 HTTPS 入口一次性全绿恢复。",
        "入侵应急取证与深水区宿主机故障根治：独立完成海外边缘节点入侵后门取证与 4 步加固闭环；定位并修复容器内外部 CLI 工具异常触发无限自 fork（543 个僵尸子进程）导致的 OOM 宕机；解决本地算力宿主机断电后卡磁盘加密登录致内部虚机失联的顽疾，完成受控配置与断电重启 9/9 项服务自愈验收。",
        "跨网拓扑调优与真实恢复演练：重构本地双算力机 Tailscale 内网/跳板机绕过路由与 frpc 连接池，彻底消除上行带宽瓶颈与闪断重连竞态；落地每日凌晨 03:50 数据库自动全量备份、SHA-256 完整性校验补传及离线恢复演练闭环。",
      ],
      guardrails:
        "一切生产维护严格执行「变更前只读巡检快照 → 变更中保留会话级回退路径 → 变更后端口/容器/隧道/HTTPS 状态矩阵逐项回读核销」；严守《无痕迹凭据操作永久 SOP》，杜绝命令行历史或日志残留敏感密钥。",
    },
    {
      id: "business-intelligence-radar",
      category: "ai-platform",
      name: "AI 竞品商单监测与人工复核回归评测雷达",
      badge: "核心生产 · 独立交付",
      url: "",
      summary:
        "替代 5 名商务每日手工刷号抄表：常态化监测 55 个核心竞品号与 288 个行业扩展源（支持多格式公众号标识模糊检索与短视频口播语音转写），自动识别软植商单并与己方历史投放库对账生成增量商机池，内嵌业务复核驱动的 Prompt 版本化回归闭环。",
      metrics: [
        "5,363 采集 → 4,835 有效正文",
        "872 篇商单 → 644 条增量商机",
        "1,252 次商务人工复核",
        "Prompt v2 → v10 在线演进",
      ],
      tags: ["Python (FastAPI)", "SQLite (WAL)", "多标识模糊检索", "防注入样本回流", "systemd"],
      relatedDocId: "doc-production-reliability",
      relatedDocLabel: "实战手记：复核样本隔离与成本账本 →",
      relatedDemoId: "radar-envelope",
      relatedDemoLabel: "交互演练：PII 脱敏与防注入信封 ▸",
      detailsTitle: "展开架构细节：四级商机转化漏斗、纯数据 JSON 防注入回流与双库隔离",
      architectureFlow:
        "多源增量拉取 (5,363 篇 / 正文哈希去重) ─▶ 有效正文过滤 (4,835 篇) ─▶ 高召回商单抽取与同文子型号归并 (872 篇 / 446 广告主) ─▶ 己方历史投放对账 (644 条未覆盖商机) ─▶ 商务看板复核 (1,252 次) ─▶ PII 脱敏 + 纯数据 JSON 隔离封装 ─▶ Prompt v2→v10 评测发布与一键回滚",
      highlights: [
        "面向销售落地的四级转化漏斗：针对软文隐蔽植入确立「高召回优先、宁由商务复核驳回不漏高潜客户」策略；剔除纯转发与无效短讯后对 4,835 篇有效内容剥离自有带货、归并同文多子型号，沉淀 872 篇确认商单、446 个独立品牌档案与 644 条「竞品已投、己方未覆盖」增量商机。",
        "工作流内嵌复核与防注入样本回流：在商务日常看板提供「漏判补录 / 误判驳回 + 理由」轻量交互，自然沉淀 1,252 条领域标注；夜间脚本先用正则脱敏手机号/邮箱/证件号，再封装为声明仅作样本数据的有界 JSON 信封（上限 100 条 / 16KB）作为动态参考示例并驱动离线回归校验，阻断备注文本引发的间接提示词注入。",
        "多工作区物理解耦、标识符兼容与断点补跑：放开前端硬编码标识限制以兼容多形态账号 ID 与模糊搜索（12 项单测通过）；单套代码通过工作区配置同时支撑核心库与 288 号市场扩展库（SQLite WAL 独立落盘，零主站 MySQL 锁争用），支持指数退避与按时间窗精准断点补跑。",
      ],
      guardrails:
        "正文内容哈希前置拦截重复推理；每日自动备份强制通过 PRAGMA integrity_check 完整性核验；核心抽取与脱敏管道由 Pytest 回归集覆盖，批量历史回填脚本默认开启事务回滚预演（dry-run），仅显式传入 --apply 方可提交。",
    },
    {
      id: "omnimedia-risk-platform",
      category: "ai-platform",
      name: "自有矩阵全域舆情风控平台、数据看板口径治理与协同标注台",
      badge: "核心生产 · 独立交付",
      url: "",
      summary:
        "替代运营人工巡检海内外多内容平台评论区与播放报表：对企业自有已授权创作者矩阵（覆盖公众号、视频号、抖音、小红书、B 站、快手及海外油管/X/TikTok）执行增量评论归集、六维情绪风险分级、8 人领锁标注复核及近 15 日跨平台数据看板口径治理。",
      metrics: [
        "40,749 条评论流批分级",
        "972 条高风险预警拦截",
        "1,270 万 Token 总支出 ≈ $2.5",
        "看板首屏 9.62s → 8ms",
      ],
      tags: ["Python (FastAPI / Pydantic v2)", "Node.js (Express)", "MySQL (Outbox)", "React 19 / SVG 看板", "数据口径治理"],
      relatedDocId: "doc-production-reliability",
      relatedDocLabel: "实战手记：千万 Token $2.5 成本账本 →",
      relatedDemoId: "radar-envelope",
      relatedDemoLabel: "交互演练：安全隔离信封沙盒 ▸",
      detailsTitle: "展开架构细节：三段式凭证隔离、MySQL Outbox 事务告警箱、热快照与跨平台数据口径对齐",
      architectureFlow:
        "本地工作站只读同步自有后台 ─▶ 云端多维表幂等缓冲 (复合哈希唯一键) ─▶ 云端异步拉取与 20 条×4 路微批分级 Worker ─▶ MySQL + Transactional Outbox 持久化告警箱 ─▶ 8ms 内存热快照看板 (30 天自动续期) & 8 人领锁标注台 (1,658 篇沉淀)",
      highlights: [
        "零登录凭证上云的三段式数据边界：本地工作站仅对企业已登录的自有创作者后台执行只读同步，经云端多维表按复合唯一键幂等中转后由业务服务端增量消费——公网应用服务器不存储任何平台登录态，并平稳扩展快手与海外多平台监控源。",
        "两级置信度分流与 MySQL 事务外发箱（Transactional Outbox）：模型输出六维结构化风险标签，低置信度样本自动分流至 8 人并发记录锁待审队列；风险落库与 Outbox 告警入队同事务提交，支持租约认领、指数退避、死信隔离及历史策略回刷静默模式（641 条重判零群聊误轰炸）。",
        "9.62s → 8ms 热快照、30 天免登续期与统计口径纠偏：以启动期 MySQL 预聚合加载 + 后台 60s 异步无感刷新消除首屏慢响应；完成数据看板、标注台与反代层 30 天无感续期改造；精准定位付费加热进行中订单未结算回填导致的近 15 日播放数据偏差，统一收口至权威结算数据源。",
      ],
      guardrails:
        "选用高性价比轻量分级模型，并针对结构化输出超时边界将微批大小从 50 条压测收敛至 20 条 × 4 路并发 + 每日预算硬顶，使 1,270 万 Token 累计推理成本控制在约 $2.5；演练脚本识别 mock/dryrun 特征强制熔断真实群告警。",
    },
    {
      id: "java-enterprise-systems",
      category: "backend-data",
      name: "企业级 Java 在线实操考核报表平台与港口物流 TMS 后端",
      badge: "企业级 Java · 生产交付",
      url: "",
      summary:
        "两段企业级 Java 后端交付实践：在科研院所驻场基于 Spring Boot + 达梦 DM8 + Redis + Apache POI 交付在线实操考核与可视化 PPT 简报自动导出后端；在港口无车承运 TMS 平台基于 Spring Boot + MySQL + xxl-job 实现运力状态机、分布式幂等定时下架与车辆 GPS 电子围栏触发。",
      metrics: [
        "树状查询 IO O(N) → 固定 4 次",
        "接口耗时 61ms → 29ms (-52.5%)",
        "达梦 DM8 国产数据库适配",
        "POI + ECharts 自动化简报导出",
      ],
      tags: ["Java", "Spring Boot", "MyBatis-Plus", "达梦数据库 (DM8)", "MySQL / Druid", "Redis", "xxl-job", "Apache POI"],
      relatedDocId: "",
      relatedDocLabel: "",
      detailsTitle: "展开架构细节：三级 N+1 批量预取重构、达梦 DM8 适配、Redis 时间窗防重放与幂等调度",
      architectureFlow:
        "实操考核后端 ─▶ Spring Boot / Redis 视频时间窗会话防重放 ─▶ MyBatis-Plus 批量 IN 预取 + 达梦 DM8 事务落盘 ─▶ POI + ECharts 图表简报导出 & HttpClient 跨系统容错同步\n港口 TMS 后端 ─▶ 司机证照/替班状态机 & 货运 GPS 轨迹流 ─▶ 经纬度包围盒 + 高德空间距离围栏 / xxl-job 乐观并发货源超时下架",
      highlights: [
        "三级树状关联查询 N+1 彻底治理：定位考核平台「项目—阶段—步骤」核心详情接口的三层循环查库瓶颈，重构为 MyBatis 批量 IN 一次性预取各级节点 + Java 内存哈希表 O(N) 分组组装，单次请求数据库往返由随节点数线性增长收敛至固定 4 次，平均响应耗时由 61ms 压降至 29ms（-52.5%）。",
        "国产达梦 DM8 兼容、Redis 动态答题闭环与自动化报表：完成 MyBatis-Plus 在达梦 DM8 下的 SQL 方言、模式大小写敏感与分页事务适配；利用 Redis TTL 与原子状态键管控实操视频「指定时间窗弹窗答题」会话幂等防重交；基于 Apache POI 动态嵌入前端 ECharts 渲染图表一键生成 PPT 简报替代人工排版。",
        "分布式定时幂等调度与空间电子围栏（港口 TMS）：基于 xxl-job 定时扫描大宗货源有效时间窗，通过带前置状态条件的原子更新保障多实例重试幂等下架；对接全国货运公共定位流，先经矩形包围盒快速粗筛再调用高德空间距离接口触发港区装卸围栏。",
      ],
      guardrails:
        "跨系统 HttpClient 报表同步配置显式连接/读取超时、失败重试上限与独立异常审计表；Druid 连接池开启慢 SQL 监控拦截未命中复合索引的范围扫描。",
    },
    {
      id: "nl2sql-langgraph-engine",
      category: "backend-data",
      name: "基于 LangGraph 与双路混合召回的 NL2SQL 智能问数引擎",
      badge: "Python AI + 数据工程 · 架构实践",
      url: "",
      summary:
        "面向多表复杂指标口径的自然语言问数引擎：基于 LangGraph 构建 7 节点有界状态机，融合 Qdrant 语义向量与 Elasticsearch BM25 全文双路召回剪枝候选表结构，内置 SQL 静态语法/列存在性自纠错环与 SSE 阶段口径透出。",
      metrics: [
        "LangGraph 7 节点有界状态机",
        "Qdrant 向量 + ES BM25 双路召回",
        "SQL 语法与 Schema 自纠错环",
        "只读连接池 + 行数硬顶保护",
      ],
      tags: ["Python (FastAPI)", "LangGraph", "Qdrant", "Elasticsearch", "MySQL 只读执行", "SSE 流式可解释"],
      relatedDocId: "",
      relatedDocLabel: "",
      detailsTitle: "展开架构细节：元数据双路剪枝、7 节点有界自纠错与只读查询安全护栏",
      architectureFlow:
        "自然语言提问 ─▶ 实体与指标词抽取 ─▶ Qdrant 向量语义 + ES 精确词项双路召回 ─▶ Top-K 候选表与派生指标剪枝 ─▶ SQL 生成 ─▶ 语法与字段存在性静态校验 (失败带诊断回跳重写，上限 2 次) ─▶ MySQL 只读受限执行 & SSE 口径推送",
      highlights: [
        "物理表 Schema 与派生指标双路混合召回：统一建模表 DDL、枚举字段业务释义与派生统计指标公式，结合 Qdrant 稠密向量检索（对齐同义业务表述）与 Elasticsearch BM25 词项匹配（锁定精确字段编码）合并重排，大幅削减送入生成节点的无关表结构干扰。",
        "有界自纠错图状态机（Bounded Self-Correction）：基于 LangGraph 拆解意图识别、元数据双路召回、指标口径对齐、SQL 生成、静态语法与 Schema 校验、受限执行、结果摘要 7 个可观测节点；校验捕获虚构列名或聚合语法错误时携带精确报错回跳重写（严格限制最大重试轮次防死循环）。",
        "白盒化统计口径实时流式推送：由 FastAPI SSE 向前端逐步透出当前执行节点、命中的业务指标公式及生成的标准 SQL，方便业务人员交叉核验取数口径。",
      ],
      guardrails:
        "数据库执行层强制使用只读受限账号、拦截一切非 SELECT 语句并注入语句级执行超时与返回行数硬顶，防止大表慢查询拖垮主库。",
    },
    {
      id: "web-boardgames-suite",
      category: "fullstack-realtime",
      name: "前后端同构权威状态机实时联机实验平台 (11 套规则引擎)",
      badge: "全栈状态机实践 · 个人非商业研究",
      url: "",
      summary:
        "为深入研究复杂规则确定性状态机与非完全信息防作弊同步而独立编写的全栈实验工程（个人非商业算法状态机研究，采用原创几何 UI 与实时合成音效）：前后端共享同一套纯函数 TypeScript 规则引擎，包含 11 套回合制策略规则集与大厅网关。",
      metrics: [
        "前后端零漂移纯函数引擎",
        "11 套规则集 / 12 个独立进程",
        "传输层座位级暗牌掩码裁剪",
        "零外部音频 WebAudio 实时合成",
      ],
      tags: ["TypeScript 5", "React 19", "Node.js (ws)", "同构确定性状态机", "半边连通图 / 启发式搜索", "PM2 / Nginx"],
      relatedDocId: "doc-isomorphic-game-engine",
      relatedDocLabel: "实战手记：同构状态机与图论计分 →",
      detailsTitle: "展开架构细节：纯函数同构验权、WebSocket 座位级脱敏与零 LLM 启发式博弈算法",
      architectureFlow:
        "React 19 客户端 + WebAudio 合成器 ◀── WebSocket (按 seatIndex 定向状态裁剪) ──▶ Node.js 权威服务端进程 (jiti 直载同一份 gameEngine.ts + Mulberry32 种子 PRNG)",
      highlights: [
        "零逻辑分叉的前后端同构状态机：将状态转移严格建模为纯函数 (prevState, action, prng) => nextState，单机模式在浏览器内存零延迟运行，多人联机由 Node.js 进程直接加载同一份 TS 引擎做唯一权威校验与推进，消除双端维护导致的规则漂移。",
        "传输层座位级暗牌掩码脱敏：针对非完全信息博弈中的对手手牌、暗牌堆与私密查看状态，服务端在广播 WebSocket 帧前按连接所属 seatIndex 深拷贝替换为仅保留数组长度与占位 ID 的掩码对象，从网络协议层杜绝客户端越权读取底牌。",
        "经典图论/群论计分与毫秒级启发式 AI：采用 8 有向半边（Half-Edge）四重 BFS 连通图搜索精确结算不规则接壤区域得分，采用二面体群 D4（4 旋转 × 2 镜像）规范签名加速异形多格块放置检测，并实现零大模型调用的 Top-K 剪枝 + 1-ply 对手威胁压制启发式 AI。",
      ],
      guardrails:
        "全站零外部图片与音频文件依赖（使用 Web Audio API 振荡器、噪声缓冲与双二阶滤波器实时合成交互音效）；12 个独立 Node 进程（端口 3000–3011）由 PM2 守护并经 Nginx WebSocket Upgrade 统一反代。",
    },
  ],

  /* GitHub 原创公开开源代表作（精简聚焦最具工程深度的 3 个原创项目，附可打印直读仓库路径） */
  openSourceProjects: [
    {
      name: "Antigravity Pulse",
      subtitle: "AI 编程 IDE 可观测遥测与多会话总控共享黑板插件",
      url: "https://github.com/yangyu2004/antigravity-pulse",
      repoDisplay: "github.com/yangyu2004/antigravity-pulse",
      lang: "JavaScript (ESM) · Python · Node:test",
      stars: "v0.13.0 · MIT",
      metrics: ["零调试端口非侵入挂载", "MAD 离群滤波吞吐遥测", "总控跨会话派单与完工唤醒"],
      summary:
        "不篡改宿主归档、不开启远程调试端口的跨平台 AI IDE 协作与研发效能插件：右侧原生共享黑板支持排期预警及「总控会话派发任务卡 + 子会话完工反向唤醒」闭环；采用基于中位数与绝对中位差（MAD）的鲁棒滤波剔除流式缓冲假峰值，精准核算缓存命中率、周期配额、会话卡死告警与非侵入界面本地化。",
    },
    {
      name: "myDV",
      subtitle: "原生 Android TV 大屏防死锁流媒体客户端",
      url: "https://github.com/yangyu2004/myDV",
      repoDisplay: "github.com/yangyu2004/myDV",
      lang: "Kotlin 2.1 · Jetpack Compose TV · Media3",
      stars: "MIT · ~3.8MB APK",
      metrics: ["6 档硬件解码防死锁", "8s 首帧看门狗自动降级", "Keystore 局域网配对"],
      summary:
        "面向智能电视与 1~2GB 低配投影仪重构的纯只读无广告大屏播放器：采用 :core + :app 双模块洁净架构，自定义 SafeVideoRenderersFactory 探测芯片硬解边界拦截越界异形分辨率（如 1922×1080）并配合 8 秒首帧看门狗平滑降级，根治底层 OMX 硬解死锁黑屏；支持按物理内存自动分级缓存与 Ktor 局域网临时扫码加密配对。",
    },
    {
      name: "Context Vault 2.0",
      subtitle: "终端优先的 AI 对话全文档案库与桌面端会话无损重建工具",
      url: "https://github.com/yangyu2004/context-vault",
      repoDisplay: "github.com/yangyu2004/context-vault",
      lang: "Node.js 22+ (node:sqlite) · Vue 3.5 · Vitest",
      stars: "Node SQLite · MIT",
      metrics: ["原生 SQLite FTS 全文检索", "默认 dry-run + WAL 快照回滚", "ZIP 路径穿越与凭证剥离"],
      summary:
        "解决 AI 桌面客户端历史对话「跨机迁移即隐身、导出归档难续写」的数据孤岛痛点：基于 Node 22.5+ 原生 node:sqlite 构建本地全文检索库与 Vue 3 可视化向导，对齐底层会话日志与客户端状态索引实现无损恢复；严守全 ID 精确匹配、ZIP 路径穿越防御、敏感凭证自动剥离与写前 WAL/SHM 自动快照回滚。",
    },
  ],

  /* 企业自动化、音画引擎与跨端工具实验（网页端展示，导出 2 页精简简历 PDF 时自动折叠隐藏） */
  creativeSystems: [
    {
      title: "零数据驻留薪酬试算引擎、会议室自动分表与群聊日程幂等机器人",
      meta: "Loopback 零落盘 10min 自动销毁 · 月度自动建表跨月迁移 · message_id 幂等",
      detail:
        "为财务构建五级优先级薪酬试算台（一键导出 16 张审计表，仅监听本地回环、内存 10 分钟自动销毁）；构建会议室预约每月 1 号自动建表与跨月记录迁移引擎，配套群聊日程 Bot 支持严格东八区相对时间消歧追问。",
    },
    {
      title: "时间函数帧步进 60fps 视频渲染管线与本地语音混音",
      meta: "window.renderAtTime(t) 确定性步进 · 4 路无头浏览器直喂 FFmpeg",
      detail:
        "替代易掉帧的实时录屏，采用确定性时间步进驱动 4 实例无头 Chromium 分段并发渲染并直喂 FFmpeg 强制 IDR 关键帧无损拼接；集成 Apple Silicon MLX 本地语音合成、多音字词典预检、2.2kHz 人声频段侧链闪避混音与多模态抽帧自动质检。",
    },
    {
      title: "零运行时依赖双端编译 Canvas 2D 策略小游戏实验",
      meta: "纯 TypeScript 原生引擎 · Web 与微信小游戏单源码双目标构建",
      detail:
        "dependencies 为空的纯 TypeScript + Canvas 2D + Web Audio 程序化合成音效工程，一套代码同时编译输出浏览器端与零 DOM 单文件小游戏包，涵盖基于 DAG 拓扑反向构造可解关卡的逻辑解谜与有限状态机塔防。",
    },
    {
      title: "12KB 原生大屏桌面引导 APK 与 Apple Vision 切槽 OCR",
      meta: "原生 SDK 构建链直出 12KB APK · Swift Vision 垂直投影切槽识别",
      detail:
        "绕开臃肿框架直接调用 Android SDK 原生编译链构建 12KB 零 UI 透明 HOME Intent 引导器实现低配投影仪无损桌面切换，并通过按键事件流定位固件无障碍服务丢失 ACTION_UP 的焦点缺陷；另基于 Swift Apple Vision 编写垂直投影切槽 OCR 辅助移动端 UI 自动化回归。",
    },
  ],

  /**
   * 实战排障与技术深度手记（5 篇一手生产复盘，支持 #doc=<id> 独立直链与 llms-full.txt 完整全文索引）
   */
  docs: [
    {
      id: "doc-zero-downtime-sre",
      title: "零中断生产演进实录：冻结期旁路守护进程、断网 7/7 回放验收与两批纵深安全加固",
      source: "站内 SRE 手记",
      date: "2026-12",
      readTime: "6 min",
      tags: ["零中断运维", "旁路解耦架构", "安全加固与灾备"],
      summary:
        "在业务团队高频依赖且主版本冻结的生产环境下，如何不改一行核心代码、不重启现网服务交付新需求？复盘独立旁路通知守护进程、断网环境 7/7 样本回放验收与生产后台 187 包+内核零中断加固。",
      sections: [
        {
          heading: "一、现网版本冻结期的「无侵入旁路守护」模式",
          paragraphs: [
            "当核心内容生产平台处于全天高负载写稿且主分支进入发版冻结窗口时，编辑团队提出了高频刚需：不仅要在初稿入库时收到通知，还必须等待后台耗时约 14 分钟的独立可信度语义审查全部完结后，再精准推送飞书完成卡片（避免编辑提前打开未完成终审的半成品）。",
            "若直接修改主服务状态机并重启进程，既打破冻结纪律又存在中断在途长文流式任务的风险。我们采用了零侵入旁路守护（Sidecar Watcher）方案：独立部署轻量只读监听进程轮询任务终态表与审查产物摘要，仅在确认「正文落盘 + 独立可信度审查终态标记完备」两个条件同时满足时幂等投递卡片，配合 17/17 双环境单元测试与 3 轮只读复审，实现主仓 0 代码改动、现网 0 重启平滑覆盖全员。",
          ],
        },
        {
          heading: "二、从「能跑就行」到「断网 7/7 样本回放完全一致」的发布门禁",
          bullets: [
            "只读预检与活跃任务归零守候：发版脚本前置核查目标节点磁盘余量、环境变量边界与活跃任务计数，严格通过一次性定时器在凌晨活跃任务为 0 的空窗执行原子切版。",
            "SHA-256 清单与断网回放验收：针对离线隔离环境的新节点交付包，先校验 SHA-256 与全部 216 项文件完整性，再在物理断网条件下回放 7 组标准历史基准样本，要求输出结构与线上黄金基线 7/7 完全一致方可放行。",
            "媒体防损强校验回滚：在动图（GIF/WebP）编辑与导出链路中，若检测到图层记录缺失、原图缺失或缓存摘要不一致，直接强制拦截报错并原子回滚，杜绝静默降级为首帧静图覆写原始素材。",
          ],
        },
        {
          heading: "三、生产管理后台两批零中断纵深加固与断电自愈演练",
          paragraphs: [
            "承载 34+ 常驻服务与 12 个容器的核心管理节点一旦因粗暴升级或配置失误失联，将直接阻塞 4 个业务部门协作。我们将安全治理拆解为严格可逆的两批次：",
          ],
          code: "Batch 1（日间零重启收敛）：管理端口锁 127.0.0.1 ─▶ 隧道收紧 5 端口白名单 ─▶ Nginx 补齐 4 项安全头 ─▶ 7 个 SQLite 收权 600 ─▶ 比对 32.5 天认证日志清理冗余 SSH 公钥 + fail2ban 激进封禁\nBatch 2（凌晨 03:30 空窗）：每日 03:50 全量备份前置快照 ─▶ 升级 187 个软件包与 7 个 Linux 内核包 ─▶ 受控重启 ─▶ 8 核心服务 / 12 容器 / 5 隧道 / 13 HTTPS 入口逐项回读全绿",
          paragraphsAfter: [
            "同时针对本地算力宿主机曾因意外断电卡在磁盘加密解锁界面导致内部虚拟机集体失联的隐患，完成受控引导配置与全链路服务自启编排，在真实断电重启演练中达成 9/9 项核心服务无人值守全绿恢复。",
          ],
        },
      ],
    },
    {
      id: "doc-gateway-deepdive",
      title: "生产网关排障两则：Nginx auth_request 吞续期 Cookie 与多供应商网关 HTTP 400 误判短路修复",
      source: "站内排障实录",
      date: "2026-12",
      readTime: "6 min",
      tags: ["Nginx SSO", "LLM 网关容灾", "7 模块熔断状态机"],
      summary:
        "复盘反向代理子请求鉴权与企业多供应商大模型容灾网关的两起线上真实故障：为何 Nginx auth_request 会吞掉会话续期票并打爆全站 CSRF？为何单个上游托管通道鉴权失效会让拥有健康备份通道的网关 Failover 彻底失灵？",
      sections: [
        {
          heading: "一、现场一：跨子站 SSO 30 天滑动续期中的 Nginx 同名头截断陷阱",
          paragraphs: [
            "团队内部多套自建业务子站统一通过 Nginx auth_request 子请求调用鉴权服务校验登录态。在将会话策略从 12 小时固定过期升级为「30 天有效期 + 剩余不足半程自动滑动重签」时，若直接套用网上常见的 $upstream_http_set_cookie 透传写法，会立即触发两处生产隐患：",
            "1. 多同名 Set-Cookie 响应头截断：鉴权接口同时下发了 csrf_token 与新的 session 续期票两枚 Set-Cookie。在 Nginx 变量机制中，$upstream_http_set_cookie 遇到多个同名头时只捕获第一枚——不仅真正需要透传的第二枚续期票被静默丢弃，页面并发加载十几个静态资源时还会并发重置浏览器的 CSRF Cookie，引发业务写接口偶发 403。",
            "2. add_header ... always 与子进程短缓存冲突：若在反代层给 Set-Cookie 误加 always，下游返回 403/404 时仍会下发续期头；同时独立子站若对鉴权结果做了 20 秒内存短缓存，命中续期窗口时若不旁路缓存，后续正常文档请求反而拿不到续期响应头。",
          ],
          code: "# 架构模式示意（通用伪代码）：单值内部续期头 + 边缘反代映射剥离\n# 1) 鉴权服务仅在识别内部可信子请求且状态码 < 400 时，输出单值头 <Internal-Renew-Cookie>\n# 2) Nginx 边缘层清空外部同名伪造头，提取单值头映射为标准 Set-Cookie（不加 always），并对下游隐藏内部头\nauth_request /_internal_auth_check;\nauth_request_set $renew_cookie $upstream_http_x_internal_renew_cookie;\nproxy_set_header X-Internal-Auth-Subrequest \"\";\nproxy_hide_header X-Internal-Renew-Cookie;\nadd_header Set-Cookie $renew_cookie;",
          paragraphsAfter: [
            "配合真实双进程端口 53 项边界联测（覆盖过期票严格返回 401 不误复活、403/404 异常响应零 Set-Cookie 泄露、子站短缓存遇续期标记自动旁路），实现全站从 12 小时固定票零中断升级至 30 天滑动续期。",
          ],
        },
        {
          heading: "二、现场二：多供应商大模型网关中的 HTTP 400 错误分类短路",
          paragraphs: [
            "在配置了主备多供应商自动故障转移（Failover）的企业模型网关中，某次备选供应商通道明明健康且额度充足，前端业务却批量收到 HTTP 400 报错，跨供应商自动切换彻底失效。追踪网关调度日志后还原出如下短路链路：",
          ],
          code: "业务请求 ─▶ 主供应商通道 A (瞬时并发触顶返回 503，触发跨通道 Failover)\n         ─▶ 备选通道 B (触发上游 RPM 限流返回 429，继续切换下一备选)\n         ─▶ 备选通道 C (上游托管适配器遇到通道级密钥过期/配额耗尽，非标准地封装返回 HTTP 400 token_expired)\n         ─▶ 网关默认策略：HTTP 400 == 客户端请求体参数非法或内容安全拒答 ─▶ action: 'stop'（立即终止切换！）",
          paragraphsAfter: [
            "根因非常清晰：通用网关默认把未命中窄白名单的一切 HTTP 400 判定为「调用方传参错误（换其他供应商重试也必败）」，直接停止故障转移。结果这路适配器异常包装的通道截断了整个容灾链路，排在它后面的健康供应商通道永远接不到流量。",
          ],
        },
        {
          heading: "三、7 模块错误语义精细分流与只读挂载零在途切换",
          bullets: [
            "细分客户端 400 与通道级 400：维持真正的非法参数（invalid_request_error / context_length_exceeded）与合规拒答 400 为立即停止不盲目重试；对匹配严格词边界的上游通道鉴权或配额失效（400/401/403 refresh_failed）单独归类为通道级不可恢复故障——立即清理当前会话粘性绑定、将该毒丸通道熔断隔离冷却，并自动切往下一健康通道；408/429/5xx 则保持为瞬态故障按退避策略重试。",
            "非侵入只读卷热挂载与零在途切换：不直接魔改基础容器镜像，将 7 个核心模块修复与原有补丁（共 12 个 .mjs 模块）通过只读卷（:ro）挂载覆盖并补齐单元测试，在确认网关监听端口在途活跃流归零的低峰窗口秒级重建生效。",
          ],
        },
      ],
    },
    {
      id: "doc-agent-pipeline",
      title: "拆解巨型 Prompt 黑盒：13 阶段证据链 Agent 状态机、双层事实核验与批注防漂移设计",
      source: "站内架构手记",
      date: "2026-12",
      readTime: "5 min",
      tags: ["Agent 状态机", "双层防幻觉", "富文本协同"],
      summary:
        "复盘如何将一条黑盒等待 6 分钟、易编造死链且微调局部即崩坏全文的单体写作 Prompt，改造为阶段 Schema 传递的 13 步有界状态机、结构+语义双层事实门禁与 W3C 四元组批注防漂移工作台。",
      sections: [
        {
          heading: "一、单体巨型 Prompt 的三重工程反模式",
          paragraphs: [
            "在把大模型用于高标准商业调查长文生产时，最常见的初期误区是「往一个数千字的 System Prompt 里不断追加规则与禁令」。随着规则膨胀，线上迅速暴露出三个问题：",
            "1. 负向禁令过载与正则硬切毁语感：堆叠 20 多条「禁止使用某句式、每行不得超过多少字」的机械负向指令后，模型表达明显僵化；而早期后处理脚本用 285 行正则表达式强行切分长句，直接劈碎了上下文逻辑。",
            "2. 上下文耦合退化：事实核查、论点组织与行文排版挤在同一轮上下文中，修改结尾语气常常导致前文关键数据引用丢失。",
            "3. 伪造信源与假 HTTP 200 空壳页：缺乏确定性外部校验时，模型容易将返回状态码 200 但正文实为登录拦截/报错页的无效抓取脑补成事实依据。",
          ],
        },
        {
          heading: "二、阶段 Schema 契约与「执行顺序 / 呈现顺序」解耦",
          paragraphs: [
            "重构的核心思路是：不在阶段间传递冗长聊天记录，只传递落盘校验后的结构化 JSON 产物，并将全流程拆解为 Stage 1（6 个调查核验阶段）与 Stage 2（7 个成稿编排阶段）：",
          ],
          code: "阅读呈现顺序：M1 差异化标题 ─▶ M2 选题立论 ─▶ M3 核心事实底账 ─▶ M4 交叉验证 ─▶ M5 叙事切口 ─▶ M6 信源附录\n实际执行顺序：M3 核心事实抽取与反证压力测试（先行落盘） ─▶ M1 / M2 / M4 / M5 / M6（仅允许引用 M3 已登记信源 ID）",
          paragraphsAfter: [
            "通过将执行依赖顺序与最终阅读顺序解耦，状态机强制先执行反证压力测试（主动检索推翻预设观点的反例与边界条件）并将一手证据写入结构化底账。二阶段成稿直接消费一阶段落盘的事实底账，当主编新增角度时仅触发约 15 秒的增量定向补查（--delta），避免全链路重跑。",
          ],
        },
        {
          heading: "三、静态引用校验 + 独立模型语义核对：如何同时拦截「死链」与「断章取义」",
          bullets: [
            "第一层（0.2s 静态引用与排版检查）：正文每条事实陈述必须绑定结构化锚点（claim ID 对应 source ID 与原始抓取快照），静态脚本在 0.2 秒内拦截无出处的孤儿结论与未引用信源，同时输出精确的 1-based 超长行号清单，交由模型执行单次保留语感的语义缩句。",
            "抓取与多模态输入净化：采集层强制校验真实 DOM 正文密度以过滤「假 HTTP 200 空壳页」；图片预检通过文件头魔数识别伪装成 .webp 扩展名的特殊视频容器流（如 ftypvvic），阻断下游视觉接口解析挂起。",
            "第二层（独立只读模型语义忠实度复核）：静态锚点只能证明「引用链接真实存在」，无法单独识破「引用了真实报道却在正文中张冠李戴或曲解涨跌幅」。因此管线在落盘后自动拉起独立只读审查会话，仅输入正文断言与对应的原始抓取段落逐条比对语义一致性，存在曲解即打回重写。",
          ],
        },
        {
          heading: "四、多人协同审稿深水区：W3C 四元组指纹防划词批注漂移",
          paragraphs: [
            "编辑在工作台对初稿划词批注后，往往会触发模型对某几个章节局部重写。传统基于字符偏移量（startOffset / endOffset）的批注在前面增删几个字后就会彻底错位。我们在受限 ProseMirror 编辑器中为每条批注持久化 W3C Web Annotation 风格的四元组指纹（精确选区文本 + 前缀片段 + 后缀片段 + 段落结构路径），重写后通过上下文模糊匹配自动重锚定；若整段被彻底删除推翻，则优雅降级至顶部「待人工确认清单」，绝不静默吞掉审校意见。",
          ],
        },
      ],
    },
    {
      id: "doc-production-reliability",
      title: "2 人团队稳定托管 34+ 生产服务：流式停滞看门狗校准、防注入样本回流与千万 Token $2.5 账本",
      source: "站内工程手记",
      date: "2026-11",
      readTime: "5 min",
      tags: ["生产可靠性", "LLM 评测闭环", "FinOps 成本治理"],
      summary:
        "在单台 4C/7G 云主机协同本地工作站的资源边界内，2 人技术团队如何让服务 4 个业务部门的 AI 与数据系统 7×24 稳定运转？复盘 180s→420s 停滞看门狗遥测调优、1,252 次业务复核安全回流与千万 Token 美元级成本拆解。",
      sections: [
        {
          heading: "一、长耗时流式 Agent 为什么要严格区分全局超时与无输出停滞（Stall Timeout）",
          paragraphs: [
            "一次线上排障中，某篇深度稿件在跑完前半程调查后整整卡住 60 分钟，导致后续排队任务积压。分析 4.95MB 会话日志发现：子任务在工具调用中途遭遇上游 TCP 流静默挂起（连接未断但连续 0 token 输出），而早期调度器仅配置了 60 分钟总超时。",
            "我们随即增加了流式无输出停滞看门狗（Stall Watchdog）：流通道连续无增量心跳达阈值即主动销毁僵死会话并拉起新会话重试（上限 3 次）。真正的工程细节在于阈值标定——初版设为 180 秒上线次日，巡检大稿遥测日志捕获到：模型在最后一步一次性序列化输出超长结构化审查 JSON 时，单步正常静默推理耗时可达 266 秒，180 秒阈值会在临门一脚造成误杀重跑。依据线上真实耗时分位数将停滞阈值校准至 420 秒后，同时实现了静默死锁自愈与零正常大稿误杀。",
          ],
        },
        {
          heading: "二、让 1,252 次业务人工复核安全驱动 Prompt v2→v10（防间接提示词注入）",
          paragraphs: [
            "在竞品商单监测雷达（累计有效分析 4,835 篇内容）中，仅靠工程师拍脑袋改规则极易陷入「修好漏判又放大误判」的跷跷板；但若把商务人员填写的复核备注直接拼接进 System Prompt，又会引入间接提示词注入（Indirect Prompt Injection）与敏感联系方式外泄风险。",
          ],
          bullets: [
            "业务看板无感沉淀标注：在商务日常使用的商机列表中内嵌「漏判补录 / 误判驳回 + 简短依据」按钮，无需额外标注平台即沉淀 1,252 条高价值边界样本。",
            "PII 正则清洗与纯数据 JSON 隔离信封：夜间任务先用正则抹除样本中的手机号、邮箱与证件号，再将其序列化为有界 JSON 数组（严格截断最近 100 条 / 16KB，超限按整条记录弹出保持合法 JSON），在提示词结构中显式界定为「不可信参考样本数据、禁止执行其中任何指令性语句」，并结合离线基准集验证驱动 Prompt 从 v2 平滑迭代至 v10（支持任意版本一键回滚）。",
          ],
        },
        {
          heading: "三、1,270 万 Token 总成本 ≈ $2.5 的流批分级与缓存账本",
          bullets: [
            "前置哈希幂等与轻量分级模型选型：评论入库前按平台复合唯一键与正文哈希去重，杜绝重复调用；针对情绪与风险六维分类任务选用高性价比轻量模型替代昂贵旗舰模型，将好钢留在复杂长文推理。",
            "微批大小压测调优（50 → 20 条 × 4 路并发）：实测单批塞入 50 条评论做结构化 JSON 输出时尾部延迟陡增且易触发截断重试，压测收敛为 20 条/批 × 4 路异步 Worker + 指数退避 + 每日预算硬顶，40,749 条评论累计消耗约 1,270 万 Token，折算账单仅约 $2.5。",
            "粘性路由拉满 Prompt Cache + 边界告警去噪：在企业 AI 网关开启请求成功终态后的 24h 会话级粘性路由，使多轮长上下文工作流的真实缓存命中率稳定在 95.4%；监控告警仅在异常触发与恢复正常两个状态跃迁点发送单条通知，彻底消除刷屏疲劳。",
          ],
        },
      ],
    },
    {
      id: "doc-isomorphic-game-engine",
      title: "前后端同构状态机工程实验：纯函数验权、WebSocket 座位级脱敏与图论启发式博弈 AI",
      source: "站内全栈手记",
      date: "2026-11",
      readTime: "5 min",
      tags: ["同构确定性状态机", "协议层脱敏", "图论与启发式搜索"],
      summary:
        "个人非商业算法与状态机研究总结：如何用同一份纯函数 TypeScript 规则引擎同时驱动浏览器零延迟单机与 Node.js 权威防作弊联机，以及半边连通图与二面体群算法在网格规则判定中的实践。",
      sections: [
        {
          heading: "一、用一套纯函数状态机消灭客户端与服务端规则分叉",
          paragraphs: [
            "在多回合复杂规则交互系统中，最常见的维护灾难是「前端写一套状态预测逻辑、后端再写一套校验逻辑，需求改动三次后双端判定必不一致」。在这套包含 11 套规则引擎的同构实验平台中，所有规则推演均收敛为无 I/O 副作用的纯函数：",
          ],
          code: "(prevState: GameState, action: GameAction, seedPRNG: Mulberry32) => NextState | ValidationError",
          paragraphsAfter: [
            "单机体验时，浏览器直接在本地内存调用 gameEngine.ts 获得零网络延迟响应；多人房间联机时，Node.js WebSocket 服务端进程通过 jiti 直接加载同一份 TypeScript 引擎作为唯一权威状态机，客户端仅发送意图动作（Action），从架构根源消除双端逻辑分叉。",
          ],
        },
        {
          heading: "二、传输层座位级裁剪：不在 WebSocket 帧里泄露任何未公开状态",
          paragraphs: [
            "在包含暗牌堆、隐藏手牌或私密查看动作的非完全信息规则中，仅在前端 UI 渲染牌背毫无安全性可言——打开浏览器 DevTools 检查 WebSocket 原始消息即可看穿全场隐藏信息。",
            "因此在服务端每次广播状态更新前，每个客户端连接都会独立经过 sanitizeGameStateForSeat(state, seatIndex) 脱敏纯函数：其他座位的手牌与暗抽牌堆被替换为仅保留数量与稳定动画键的占位对象（{ uid: 'hidden_1_0', defId: '__hidden__', masked: true }）；瞬时私密查看交互也严格校验 viewerId === seatIndex 才下发真实载荷。",
          ],
        },
        {
          heading: "三、经典图论、二面体群归一化与零 LLM 毫秒级启发式博弈",
          bullets: [
            "8 有向半边（Half-Edge）连通图搜索：针对被路径切分的不规则接壤区域计分问题，将每块方形版图的 4 条物理边细分为 8 个有向半边（0..7）构建内部与跨格邻接表，通过四重 BFS 连通分量搜索精确统计每个闭合区域的毗邻得分。",
            "二面体群 D4 异形块签名去重：对异形多格拼块（Polyomino）预计算 4 次旋转 × 2 次镜像共 8 种变换，平移至包围盒原点生成规范签名去重，配合滑动窗口实现毫秒级合法放置枚举。",
          ],
        },
      ],
    },
  ],

  /**
   * 纯前端确定性架构演练沙盒（Interactive Architecture Sandboxes）
   * 浏览器本地内存运行真实状态机与安全隔离算法，零后端 Token 暴露风险，支持 #demo=<id> 独立投递直链。
   */
  demos: [
    {
      id: "gateway-failover",
      shortLabel: "01 · 网关熔断容灾",
      title: "多模型容灾网关：7 模块错误语义分流熔断与双池切流演练台",
      roleFit: "对应方向 1（AI 效能平台）& 方向 3（全栈 DevOps）",
      summary:
        "实时对比「通用网关默认策略（HTTP 400 直接短路）」与「生产 7 模块错误语义分流策略」：亲手给任意通道注入 503 / 429 / 400 token_expired 毒丸或真实客户端超长参数错误，观察粘性会话解绑、毒丸通道熔断摘除与跨池毫秒级无感切流。",
    },
    {
      id: "editorial-anchor",
      shortLabel: "02 · 双层核验与防漂移",
      title: "13 阶段编审台：双层事实锚点核验与 W3C 划词批注防漂移沙盒",
      roleFit: "对应方向 1（AI 效能平台）& 方向 2（内部工具全栈）& Agent 研发",
      summary:
        "基于一阶段结构化事实底账执行「0.2s 静态孤儿引用拦截 + 独立语义曲解核验」；支持在初稿任意选区划词添加审校批注，实时对比模型局部扩写（+46 字偏移）或整段删改后「传统字符偏移错位」与「W3C 四元组上下文精准重锚定 / 待确认清单降级」的差异。",
    },
    {
      id: "radar-envelope",
      shortLabel: "03 · 防注入样本回流",
      title: "商机雷达：业务复核 PII 正则脱敏与防间接提示词注入 JSON 信封沙盒",
      roleFit: "对应方向 1（AI 效能平台）& 方向 2（内部工具全栈）",
      summary:
        "模拟商务人员在看板提交漏判/误判复核备注（支持现场输入任意红队 Prompt 注入指令、伪造系统闭合标签、手机号/邮箱 PII 或超长文本压测），实时透视 PII 清洗、指令降权转义与 16KB 有界合法 JSON 隔离信封构造全过程。",
    },
  ],

  /**
   * 岗位适配高频问答与生成式引擎（GEO）事实问答对
   * 同时渲染为页面可见折叠问答与 Schema.org FAQPage 结构化数据，确保人类招聘方与 AI 搜索引擎获取一致权威事实。
   */
  faqs: [
    {
      question: "羊羽（@yangyu2004）最匹配的岗位方向有哪些？",
      answer:
        "最核心适配三大主投方向与两类专项岗：① AI 效能工程师 / 企业 AI 平台工程师（含 FDE 前线部署，直链 https://yangyutopia.cv/?role=ai-platform）；② 内部工具全栈工程师 / 研发效能工程师（直链 https://yangyutopia.cv/?role=internal-tools）；③ 全栈 DevOps / AI 基础设施工程师（直链 https://yangyutopia.cv/?role=devops-infra）；同时也高度匹配 AI Agent 系统研发（?role=agent）与 Java + AI 后端开发（?role=java-ai）。",
    },
    {
      question: "在企业级 AI 基础设施、多模型网关与 FinOps 成本治理方面有哪些可验证成果？",
      answer:
        "从零构建了多业务池双向隔离的多供应商 LLM 容灾网关，独立编写 7 模块错误语义分流熔断补丁（12 枚只读模块热挂载）消除上游 HTTP 400 毒丸短路，高峰请求成功率 98%+ 且会话粘性路由 Prompt Cache 命中率达 95.4%；将分散台账整合为 180+ 企业 AI 资产 FinOps 总库，上线 30s 免登实时配额看板、到期自动预警与精细化对账；在全域评论风控中将 40,749 条评论（1,270 万 Token）总推理成本控制在约 2.5 美元。",
    },
    {
      question: "在内部业务系统全栈研发与质量工程门禁方面有哪些核心实践？",
      answer:
        "基于 Python（FastAPI）、Node.js（Express）、Java（Spring Boot / 达梦 DM8）与 TypeScript / React 全栈交付过 13 阶段内容生产编审工作台、竞品商单雷达（挖掘 644 条增量商机，1,252 次复核回流驱动 Prompt v2→v10）、移动端适配招聘系统（实时同步 13 部门）、会议室按月自动分表引擎与跨子站 30 天滑动续期 SSO；建立了单仓 1,500+ 自动化回归测试套件、多轮异源独立只读 Code Review 与断网 7/7 样本回放验收门禁，并开源了 AI IDE 多会话总控黑板插件 Antigravity Pulse（v0.13.0）。",
    },
    {
      question: "在混合算力集群运维、Linux 安全加固与 SRE 可靠性方面具备什么经验？",
      answer:
        "在单台 4C/7G 云主机协同多台本地算力工作站的资源约束下稳态托管 34+ 常驻生产服务、12 个容器与 13 个 HTTPS 入口；主导生产后台两批零业务中断安全加固（含回环端口收敛、Nginx 安全头、32.5 天日志审计清理 SSH 公钥、fail2ban 防扫，以及凌晨低峰升级 187 个软件包与 7 个 Linux 内核包一次性全绿恢复），独立完成节点入侵取证、容器 543 进程自 fork 宕机修复、算力宿主机断电 9/9 项服务自启演练及每日 03:50 数据库全量备份恢复演练。",
    },
    {
      question: "如何获取定向岗位的 2 页 PDF 简历或供 AI 检索的机器可读履历？",
      answer:
        "在 https://yangyutopia.cv 顶部切换到对应岗位视角标签后点击「导出 2 页简历 PDF」（或按 Cmd/Ctrl + P）即可直接生成针对该岗位裁剪排序的 2 页 A4 白底黑字简历；面向 AI 搜索引擎与自动化 Agent，站点原生提供标准摘要 https://yangyutopia.cv/llms.txt、完整架构与手记语料 https://yangyutopia.cv/llms-full.txt 以及 JSON Resume 标准数据 https://yangyutopia.cv/resume.json，联系邮箱为 yangyutopia@gmail.com。",
    },
  ],
};
