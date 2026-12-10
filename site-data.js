/**
 * yangyutopia.cv — 站点全量内容配置（单一数据源 Single Source of Truth）
 *
 * 维护约定：
 * 1. 日常更新个人简介、履历、技术栈、项目深潜、开源仓库或站内/外链技术文章，只需修改本文件。
 * 2. 修改后执行：git add . && git commit -m "docs: update cv content" && git push origin main
 *    GitHub Pages 约 30~60 秒自动生效。
 *
 * 隐私与安全红线（公开仓库）：
 * - 严禁写入真实手机号、身份证号、精确住址、服务器公网/内网 IP、密钥 Token 或代理节点配置。
 * - 企业项目统一采用工程脱敏表述，保留架构设计、技术选型与真实可核验的工程指标，不暴露内部代号与未公开链接。
 */
window.SITE_DATA = {
  meta: {
    domain: "yangyutopia.cv",
    title: "羊羽 · Java 后端 & AI 系统工程",
    description:
      "羊羽 (@yangyu2004) 的个人技术主页与在线履历 — 以 Java 后端与数据工程为底座，构建可观测、可评测、可控成本的生产级 AI Agent 与全栈系统。",
    year: "2026",
    updatedAt: "2026.12",
  },

  profile: {
    name: "羊羽",
    handle: "@yangyu2004",
    location: "北京",
    timezone: "UTC+8",
    status: "Java 后端底座 · 企业级 AI Agent 与全栈系统工程",
    tagline: "以高并发后端与数据工程为底座，构建可观测、可评测、可控成本的生产级 AI 系统",
    focusRoles: "AI 应用 / Agent 工程师 · Java / 全栈后端工程师 · AI 平台与研发效能工程",
    bio: [
      "后端与 AI 系统工程师。早期扎根 Java、Spring Boot、关系型数据库与分布式调度研发；现于精锐技术团队端到端负责企业多模型 AI 中台、多阶段证据链 Agent 生产管线、商业情报雷达与全域舆情风控平台的设计交付与 7×24 生产稳定性保障。",
      "推崇「把确定性交给状态机与编译器，把语义推理有界地交给模型」——在生产环境中落地双向证据台账防幻觉、流式输出停滞双层看门狗、Data-Only 人工复核回灌评测闭环，以及部署前 SHA-256 逐行预检与异源模型只读沙箱复审门禁。",
      "工作之外热爱跨端系统与硬核小工具研发：独立编写 5.7 万行 TypeScript 同构权威状态机网页桌游联机矩阵、1.1 万行 Rust / Tauri 2 低内存桌面客户端，并长期维护 Android TV 大屏防死锁流媒体播放器、AI IDE 可观测共享黑板与跨客户端会话重建工具等开源项目。",
    ],
    github: {
      username: "yangyu2004",
      url: "https://github.com/yangyu2004",
    },
    email: "yangyutopia@gmail.com",
  },

  /* 首屏核心工程刻度（全部源自真实线上服务与本地源码核验） */
  telemetry: [
    {
      value: "34+",
      label: "常驻生产服务",
      detail: "4C/7G 云主机 + 本地算力集群混合组网，统一收敛于 SSO 鉴权网关",
    },
    {
      value: "36",
      label: "企业生产智能体",
      detail: "6 枢纽分发 + 30 领域专精两层编排，36/36 真实接口回归通过",
    },
    {
      value: "1,165",
      label: "管线自动化单测",
      detail: "护航 13 模块证据链 Agent 流水线，35/35 五路并发满载压测零失败",
    },
    {
      value: "40.7k+",
      label: "跨域舆情流批治理",
      detail: "覆盖 7 大内容平台拦截 972 条高危风险，1,270 万 Token 成本仅 ≈ $2.5",
    },
    {
      value: "57.0k",
      label: "同构桌游引擎代码",
      detail: "11 款完整规则桌游 + 12 微服务，传输层座位级暗牌脱敏与毫秒级博弈 AI",
    },
    {
      value: "1,440+",
      label: "开源与跨端测试集",
      detail: "覆盖 Kotlin Android TV、Node.js 插件/数据恢复与 Rust/Tauri 桌面端",
    },
  ],

  /* 工程履历与演进脉络（企业名称已按公开仓库规范脱敏为行业与业务域描述） */
  experiences: [
    {
      period: "2026.04 — 至今",
      role: "AI 应用与智能体平台工程师（全栈主力研发）",
      org: "头部泛商业新媒体与内容科技团队 · 技术部（北京）",
      badge: "现职 · 2 人精锐技术部",
      summary:
        "在 2 人高密度技术团队中，独立承担商业化情报、多阶段内容生产、全域社媒舆情、企业 AI 中台及财务/HR 内部数字化套件的架构设计、全栈开发、评测迭代与混合云运维。",
      highlights: [
        "企业 AI 中台与两层智能体矩阵：基于 OpenWebUI / LibreChat 深度二开，抹平 7+ 模型家族协议与 SSE 流式差异，设计三级组织 RBAC 权限树；梳理 51 个业务场景落地「6 枢纽 + 30 专精」共 36 个生产智能体（36/36 真实接口回归通过）及 12 项企业协同与巡检机器人。",
        "多阶段证据链 Agent 生产管线：参建并主导核心演进「前 6 调查 + 后 7 成稿」13 模块物理隔离流水线与 LibreChat 实时细粒度 SSE 工作台（+4.2k 行桥接层）；构建双向证据台账、流式无输出停滞看门狗（180s→420s 遥测校准）与 31 端点双上游透明降级，单测扩充至 1,165 条。",
        "商业情报与全域舆情闭环：独立交付竞品商单监测雷达（累计采集 5,363 篇、挖掘 644 条高潜商机，联动 1,252 次业务复核驱动 Prompt v2→v10 版本化评测）；构建「边缘同域监听 → 云端幂等缓冲 → 异步 Worker」三段式 7 平台舆情系统（40,749 条评论治理，看板首屏热缓存从 9.62s 压降至 8ms）。",
        "高密度混合基础设施治理：单台 4C/7G 云主机协同 4 台本地 Apple Silicon 节点稳定承载 34 个自建服务与 12 个容器；攻克跨服务 OAuth 30 天滑动续期与 Nginx auth_request 双重吞 Cookie 隐患，建立 SHA-256 部署前预检与秒级幂等回滚 SOP。",
      ],
      tech: ["Python (FastAPI)", "Node.js", "TypeScript / React", "MySQL", "SQLite (WAL)", "pgvector", "Docker", "Nginx SSO"],
    },
    {
      period: "2025.09 — 2026.02",
      role: "Java 后端开发工程师",
      org: "科研院所数字化实操考核与测评平台项目（北京）",
      badge: "企业级后端",
      summary:
        "负责在线考核测评系统的核心答题闭环、自动化可视化报告生成引擎、国产关系型数据库适配及高并发慢接口性能优化。",
      highlights: [
        "多模态考核与积分闭环：基于 Spring Boot + MyBatis-Plus + 达梦数据库（DM8）+ Redis 构建单选/多选/简答题库与积分联动体系，独立设计实操教学视频「指定时间窗动态弹窗答题 + 自动判分」状态闭环。",
        "可视化 PPT 自动化导出引擎：基于 Apache POI 构建结构化简报生成服务，动态解析并嵌入前端 ECharts 渲染图表，替代人工汇总排版并支持 HttpClient 跨系统容错同步。",
        "树状关联查询 IO 与耗时折半：定位「项目—阶段—步骤」三级强关联接口的三层嵌套 N+1 查询瓶颈，重构为 MyBatis 批量 IN 查询 + Java 8 Stream 内存哈希分组组装，单次请求数据库 IO 从 N 次收敛至固定 4 次，平均响应耗时由 61ms 降至 29ms（-52.5%）。",
      ],
      tech: ["Java 8+", "Spring Boot", "MyBatis-Plus", "达梦数据库 (DM8)", "Redis", "Apache POI", "ECharts", "Docker"],
    },
    {
      period: "2025.03 — 2025.07",
      role: "Java 后端研发实习生",
      org: "沿海港口大宗物流科技企业 · 无车承运 TMS 平台",
      badge: "分布式与物联网对接",
      summary:
        "参与港口大宗货运核心运输管理系统（TMS）研发，聚焦运力生命周期状态机、分布式定时调度与车辆 GPS 空间电子围栏判定。",
      highlights: [
        "运力生命周期与替班交接流：基于 JeecgBoot / Spring Boot 负责司机入驻核验、运营证照绑定、离职冻结状态机及多班次车辆替班交接工作流实现。",
        "货源时效分布式调度：使用 xxl-job 构建货源发布时间窗与有效期的定时扫描器，保障大宗货源超时自动下架与异常重试幂等性。",
        "物流 GPS 与电子围栏解算：对接行业物流公共定位接口实时拉取重载车辆经纬度流，结合高德地图空间距离计算接口完成港区装卸作业电子围栏自动触发。",
      ],
      tech: ["Java", "Spring Boot", "JeecgBoot", "MyBatis-Plus", "MySQL", "Redis", "Druid", "xxl-job"],
    },
    {
      period: "2021.09 — 2025.06",
      role: "计算机科学与技术 · 工学学士（全日制统招本科）",
      org: "河北科技学院",
      badge: "教育背景",
      summary:
        "系统修读数据结构与算法、操作系统、计算机组成原理、计算机网络、数据库系统原理与软件工程；在校期间完成微服务电商系统与多路检索 NL2SQL 智能问数引擎等工程实践。",
      highlights: [],
      tech: ["数据结构与算法", "操作系统", "计算机网络", "JVM 与并发基础", "软件工程"],
    },
  ],

  /* 工程设计准则（体现高级工程师的技术审美与边界意识） */
  principles: [
    {
      index: "P1",
      title: "确定性护栏包裹概率模型",
      detail:
        "拒绝把业务规则塞进千行单体 Prompt。用有界状态机拆解阶段，用双向哈希台账校验事实，用 0.2s 确定性编译器给出精确行号反馈，让 LLM 只专注语义推理与表达。",
    },
    {
      index: "P2",
      title: "面向静默故障的可观测自愈",
      detail:
        "流式系统最大的敌人不是显式报错而是静默挂起。严格区分全局硬超时与无输出停滞（Stall Detection），用生产遥测分布校准防误杀阈值，告警仅在真故障与自愈闭环时发声。",
    },
    {
      index: "P3",
      title: "评测闭环与极致 Token 经济",
      detail:
        "将人工业务复核沉淀为 Data-Only 隔离样本（防间接提示词注入）驱动版本化评测与一键回滚；配合内容哈希幂等去重、粘性缓存路由与微批限流，把千万级 Token 成本压至美元级。",
    },
    {
      index: "P4",
      title: "零信任预检与异源只读复审",
      detail:
        "任何生产变更默认 dry-run 并前置 SHA-256 逐行比对；合并前强制交由异源模型在只读沙箱执行最多 3 轮挑错，落盘前自动备份 SQLite 主库及 WAL/SHM 确保秒级无损回滚。",
    },
  ],

  /* 五维结构化技术栈矩阵（core: true 渲染为主力高亮徽标） */
  stack: [
    {
      category: "Java 与服务端工程",
      items: [
        { name: "Java", core: true },
        { name: "Spring Boot", core: true },
        { name: "MyBatis-Plus", core: true },
        { name: "JVM / JUC 并发", core: false },
        { name: "Python (FastAPI / Pydantic v2)", core: true },
        { name: "Node.js (Express / 原生 WS)", core: true },
        { name: "Rust (Tokio / Serde)", core: false },
        { name: "xxl-job 分布式调度", core: false },
      ],
    },
    {
      category: "数据存储与混合检索",
      items: [
        { name: "MySQL", core: true },
        { name: "Redis", core: true },
        { name: "SQLite (WAL / node:sqlite)", core: true },
        { name: "PostgreSQL (pgvector)", core: false },
        { name: "Qdrant 向量库", core: false },
        { name: "Elasticsearch / Meilisearch", core: false },
        { name: "达梦数据库 (DM8)", core: false },
        { name: "RabbitMQ / LevelDB", core: false },
      ],
    },
    {
      category: "AI 工程化与多 Agent",
      items: [
        { name: "多阶段 Agent 状态机 (LangGraph)", core: true },
        { name: "多模型协议网关 & SSE 流式", core: true },
        { name: "双向证据链防幻觉台账", core: true },
        { name: "Data-Only 评测闭环 & 防注入", core: true },
        { name: "NL2SQL 双路混合召回", core: false },
        { name: "粘性会话 Prompt Cache 优化", core: false },
        { name: "Claude Code / Codex / MCP 扩展", core: true },
      ],
    },
    {
      category: "全栈前端、跨端与多媒体",
      items: [
        { name: "TypeScript / React 19", core: true },
        { name: "原生现代 Web (Dialog / Canvas / WebAudio)", core: true },
        { name: "Vue 3 / Tailwind CSS 4", core: false },
        { name: "Tauri 2 (Rust 跨平台桌面)", core: true },
        { name: "Kotlin / Jetpack Compose for TV", core: true },
        { name: "AndroidX Media3 (硬解防死锁)", core: false },
        { name: "Playwright + FFmpeg 并发帧管线", core: false },
        { name: "Swift (Apple Vision OCR) / MLX", core: false },
      ],
    },
    {
      category: "基础设施、安全与质量",
      items: [
        { name: "Nginx (auth_request SSO / 反代)", core: true },
        { name: "Docker Compose / 容器隔离", core: true },
        { name: "Linux / systemd 沙箱与排障", core: true },
        { name: "PM2 多进程集群", core: false },
        { name: "Outbox 事务队列 / 幂等回滚", core: false },
        { name: "JUnit / Pytest / Vitest / Node:test", core: true },
      ],
    },
  ],

  /* 项目分类过滤器定义 */
  projectCategories: [
    { id: "all", label: "全部核心系统" },
    { id: "ai-platform", label: "AI Agent 与生产中台" },
    { id: "fullstack-realtime", label: "全栈联机与实时状态机" },
    { id: "backend-data", label: "Java 后端与数据检索" },
  ],

  /* 六大代表系统与架构深潜（均已严格工程脱敏，支持一键展开架构拓扑与工程决策） */
  featuredProjects: [
    {
      id: "editorial-agent-pipeline",
      category: "ai-platform",
      name: "多阶段证据链 AI 内容生产管线与实时流式协同工作台",
      badge: "核心生产系统",
      url: "",
      summary:
        "面向高标准深度商业调查写作的工业级多 Agent 流水线：将单体巨型 Prompt 解耦为「前 6 调查核验 + 后 7 风格成稿」共 13 个正交模块，配套 OpenAI 兼容实时细粒度 SSE 工作台、ProseMirror 受限高亮编辑器及多角色审批接力闭环。",
      metrics: [
        "13 个物理隔离模块",
        "1,165 条自动化单测",
        "35/35 五路并发压测 0 失败",
        "0.2s 确定性行号编译",
      ],
      tags: ["Python", "Node.js", "SSE 实时流", "ProseMirror", "RBAC / Magic Link", "FFmpeg"],
      architectureFlow:
        "多源异动雷达 (早/午双档) ─▶ Stage 1 六模块调查 (反证压测优先 + 双向证据锚点) ─▶ 独立只读可信度审查 (Stall Watchdog) ─▶ Stage 2 七模块成稿 (0.2s 行号制导缩句) ─▶ W3C 四元组锚定批注 / 一键归档发布",
      highlights: [
        "依赖执行顺序与呈现顺序解耦：强制 Agent 先完成「核心事实抽取与反证压力测试」筑牢证据底座，再生成差异化标题与发现链大纲；砍掉 26 条导致模型降智的机械负向禁令与 285 行破坏语感的正则硬切词脚本，交由 0.2s 编译器输出超长行号引导模型单次语义缩句。",
        "工业级防幻觉台账（Evidence Ledger）：每条事实断言强制绑定 claim/source 双向哈希锚点，网页抓取校验真实 DOM 载荷拦截「假 HTTP 200 空壳错误页」，多模态预检通过文件魔数拦截伪装成 .webp 的特殊视频容器流防止连接死锁。",
        "细粒度流式桥接与防漂移协同编辑：构建 +4.2k 行无侵入 NDJSON/SSE 三通道流式桥接层并将三审映射为 deferred_tools 多轮审批；编辑器采用 W3C 四元组上下文指纹算法，在正文大段改写后依然精准重锚定划词批注。",
      ],
      guardrails:
        "双层看门狗区分 60min 总超时与流式停滞超时（经真实 266s 大体量结构化输出遥测将阈值由 180s 科学调优至 420s 防误杀）；31 个外部数据接口配备线程级共享超时预算与双上游 Schema 归一化透明降级；生产区与 4 测试槽位严格物理隔离。",
    },
    {
      id: "web-boardgames-suite",
      category: "fullstack-realtime",
      name: "网页桌游全栈同构联机矩阵 (Web Boardgames Suite)",
      badge: "自建常驻集群",
      url: "",
      summary:
        "独立设计并常驻部署的 11 款经典桌面游戏 + 总控大厅门户（涵盖《七大奇迹：对决》《卡卡颂》《花砖物语》《拼布艺术》《璀璨宝石：对决》《失落的城市》《斋普尔》《情书》《海盐与纸》《垃圾生存》等），纯手写 5.7 万行 TypeScript 前后端同构确定性游戏引擎。",
      metrics: [
        "57,078 行 TS/TSX 源码",
        "11 款桌游 + 12 微服务",
        "座位级传输层暗牌脱敏",
        "零音频文件 WebAudio 合成",
      ],
      tags: ["React 19", "TypeScript 6", "Node.js (ws)", "同构权威状态机", "图论与博弈 AI", "PM2 / Nginx"],
      architectureFlow:
        "浏览器端 React 19 + WebAudio 合成器 ◀── WebSocket (4 位防混淆房间码 / 座位级定向掩码) ──▶ Node.js 权威服务端 (jiti 直载同一份 gameEngine.ts + Mulberry32 种子 PRNG)",
      highlights: [
        "零漂移前后端同构状态机：所有规则推演封装为纯函数 gameEngine.ts，服务端通过运行时直接加载前端同一份 TS 引擎验权推进——单机 AI 浏览器零延迟运行，多人联机服务端权威裁决，彻底消除双端规则逻辑分叉。",
        "传输层座位级暗牌脱敏（Anti-F12 抓包）：非完全信息博弈在广播前按座位号深拷贝裁剪，将对手手牌、暗抽牌堆及私密技能弹窗（如神父窥牌、男爵暗比、秘密任务）物理替换为无牌面占位符，从协议层封死 DevTools 窥牌。",
        "硬核几何/图论计分与毫秒级前瞻 AI：《卡卡颂》将每块版图拆分为 8 个有向半边（Half-Edge 0..7）执行四重 BFS 连通图搜索精确解算不规则农田毗邻完工城堡分；《拼布艺术》实现二面体群 D4（4 旋转 × 2 镜像）异形块签名归一化与 7×7 滑动窗口检测；内置零 LLM 调用的 1-ply 对手卡位反制（Hate-Draft）启发式博弈 AI。",
      ],
      guardrails:
        "全站零外部 .mp3/.wav 资产依赖，基于 Web Audio API 振荡器、白噪声 Buffer 与双二阶带通滤波器实时程序化合成抽牌、落子与号角音效；12 个独立端口（3000–3011）由 PM2 守护 + 250ms TCP 存活探针与 Nginx WebSocket Upgrade 统一反代。",
    },
    {
      id: "omnimedia-risk-platform",
      category: "ai-platform",
      name: "跨平台社媒受控同步与全域评论舆情风控平台",
      badge: "核心生产系统",
      url: "",
      summary:
        "覆盖 7 大主流内容平台的数据归集、六维情绪风险分级与多人协作标注系统。采用严格的三段式安全隔离架构，在不触碰高风控爬虫红线的前提下实现万级评论近实时研判、高危公关预警与秒级可视化下钻。",
      metrics: [
        "40,749 条评论治理",
        "972 条高危告警拦截",
        "1,270 万 Token ≈ $2.5",
        "首屏延迟 9.62s → 8ms",
      ],
      tags: ["Python (FastAPI)", "MySQL", "React / SVG", "Express", "Outbox 事务队列", "LLM 批处理"],
      architectureFlow:
        "边缘受控浏览器 (本地回环同域 JSON 旁路监听) ─▶ 云端多维表幂等缓冲 (复合哈希唯一键) ─▶ 云主机异步同步与 4 路微批打标 Worker ─▶ MySQL + Outbox 持久化告警队列 & 60s 热快照看板",
      highlights: [
        "零凭证上云的三段式采集边界：边缘节点仅在本地回环监听已登录创作者后台页面自身发出的同域 JSON 响应（零 Cookie 窃取、零写操作），经云端表格幂等中转后由云服务器拉取入库——云主机零社媒登录态、零自动化风控。",
        "高召回两级分类与持久化 Outbox 告警：LLM 输出六维结构化风险判定，低置信度样本自动分流至人工待审缓冲队列避免告警疲劳；打标入库与事务级持久化告警箱（Transactional Outbox）入队同事务提交，支持租约认领、指数退避、死信隔离及策略升级静默重判（641 条历史重判零 Webhook 误轰炸）。",
        "热快照预热消除首屏抖动：将早期直读外部接口导致的 9.62s 慢响应（偶发 503）重构为启动期 MySQL 与指标快照预热 + 后台 60s 异步无感刷新（失败自动保留上一版热快照），首屏只读响应压降至 0.008s（8ms）。",
      ],
      guardrails:
        "针对结构化输出超时边界将微批大小从 50 精准调优至 20 条 + 4 路并发 + 每日 Token 预算硬顶，使 1,270 万 Token 总推理成本控制在约 $2.5；所有测试演练脚本硬编码识别 mock/dryrun 特征强制熔断真实 Webhook。",
    },
    {
      id: "business-intelligence-radar",
      category: "ai-platform",
      name: "AI 竞品商单监测与防注入闭环评测雷达",
      badge: "生产实践",
      url: "",
      summary:
        "常态化追踪主库 55 个核心竞品号与扩展库 288 个行业号源（覆盖图文与短视频口播逐字稿转写），自动识别软植商单、归并品牌子系列并与己方历史投放基线对账生成增量商机池，内嵌业务复核驱动的自动化 Prompt 演进闭环。",
      metrics: [
        "5,363 篇竞品采集",
        "872 篇商单 / 644 条商机",
        "1,252 次人工复核回灌",
        "Prompt v2 → v10 演进",
      ],
      tags: ["Python", "FastAPI", "SQLite (WAL)", "语音字幕转写", "Prompt 版本化评测", "systemd"],
      architectureFlow:
        "图文/短视频多源增量拉取 (内容哈希去重) ─▶ 高召回商单抽取 & 品牌系列归一化 ─▶ 己方历史基线碰撞 & 报价测算 ─▶ 业务复核 (漏判/误判标注) ─▶ PII 清洗 + Data-Only JSON 封装 ─▶ Prompt 版本化发布/一键回滚",
      highlights: [
        "高召回策略与同文子型号归并：针对软文隐蔽植入特点确立「召回优先、宁错杀不漏杀」策略，自动剥离自有带货并归并同一文章内的多子型号重复线索，沉淀 446 个独立广告主档案与 644 条「竞品已投、己方未接」高价值商机。",
        "防间接注入的人工反馈闭环（Data-Only Framing）：5 名业务人员日常标记的 1,252 次漏判与误判样本，每晚经正则自动抹除手机号/邮箱/证件号后，强制封装为显式声明「仅作样本数据」的有界 JSON 信封（上限 100 条 / 16KB），仅作不可信参考示例喂入分析器，从根源阻断备注引发的 Indirect Prompt Injection。",
        "多工作区隔离与确定性运维：单套代码通过多工作区配置同时支撑核心库与市场扩展库（SQLite WAL 模式与主业务 MySQL 物理解耦），支持密钥恢复后按断点精准补跑漏判区间。",
      ],
      guardrails:
        "正文内容哈希幂等拦截重复推理；备份脚本强制执行 PRAGMA integrity_check 与真实恢复演练方可归档；数据回填脚本默认开启事务回滚，仅显式传入 --apply 才真正落盘。",
    },
    {
      id: "enterprise-ai-hub-suite",
      category: "ai-platform",
      name: "企业多模型 AI 中台、两层智能体矩阵与内部数字化套件",
      badge: "核心生产系统",
      url: "",
      summary:
        "统一承载全团队日常 AI 协作与内部运营管控的数字底座：涵盖多模型协议归一网关、「6 枢纽 + 30 专精」企业智能体编排、跨子站统一 SSO 30 天滑动长票鉴权网关，以及零数据驻留的金融级财务算薪工作台。",
      metrics: [
        "36 个生产智能体 (36/36 通过)",
        "34 个自建服务统一 SSO",
        "16 张标准算薪审计表生成",
        "95.4% Prompt Cache 命中",
      ],
      tags: ["OpenWebUI / LibreChat 二开", "Python", "Node.js", "pgvector", "Nginx auth_request", "Playwright E2E"],
      architectureFlow:
        "企业统一 SSO 网关 (Nginx auth_request + 30d 滑动续期透传) ─▶ ┬─ 多模型 AI 中台 (6 枢纽 + 30 专精 Agent / 离线 Pyodide / 多维表读写 Tool)\n                                                              └─ 数字化微应用群 (零驻留内存算薪引擎 / 双号排期防撞车 / 视频工序看板 / 群聊日程 Bot)",
      highlights: [
        "两层智能体编排与三级 RBAC 收口：从 51 个企业真实场景提炼「枢纽分发 Agent + 领域执行 Agent」两层架构并完成 36 套知识库重写与全量真接口回归；构建三级部门权限树，严格锁定普通成员仅具 use 权限，防止核心提示词与知识资产外泄。",
        "网关协议归一与上游「HTTP 400 毒丸」熔断：抹平 7+ 模型家族 SSE 流式差异并开启会话级粘性路由（实测缓存命中率达 95.4%）；针对上游凭证过期返回 HTTP 400 导致默认策略误判为客户端错误而中止重试的雪崩盲区，通过只读挂载热补丁精准识别凭证死签、自动解绑粘性并永久隔离故障槽位。",
        "跨服务 SSO 滑动续期与零驻留算薪安全设计：攻克 Nginx auth_request 子请求吞 Set-Cookie 及多同名头误抓覆盖 CSRF Token 的深水区缺陷（53/53 双进程联测全过）；财务算薪引擎实现五级优先级精确到分试算，仅绑定本地回环接口（Loopback-Only）、零数据库落盘、内存结果 10 分钟自动销毁并绑定同会话一次性下载令牌。",
      ],
      guardrails:
        "内部微应用上线前强制执行异源模型安全审计（曾于招聘子站上线当日拦截 1 项 P0 越权与 6 项 P1 缺陷）；多人群聊日程机器人基于 message_id 落盘幂等与严格东八区相对时间解析，遇语义歧义主动回群追问绝不盲建。",
    },
    {
      id: "nl2sql-and-java-enterprise",
      category: "backend-data",
      name: "NL2SQL 双路召回智能问数引擎与企业级 Java 测评后端",
      badge: "后端与数据工程",
      url: "",
      summary:
        "连接传统强类型关系数据库工程与大模型有界编排的两项代表实践：基于 LangGraph + Qdrant + Elasticsearch 构建多阶段自纠错 Text-to-SQL 引擎；基于 Spring Boot + 达梦 DM8 + Apache POI 构建高性能在线实操考核与自动化报表后端。",
      metrics: [
        "LangGraph 7 步问数状态机",
        "向量 + 全文双路元数据召回",
        "数据库 IO N 次 → 固定 4 次",
        "接口耗时 61ms → 29ms (-52.5%)",
      ],
      tags: ["Java", "Spring Boot", "MyBatis-Plus", "达梦 DM8", "Redis", "LangGraph", "Qdrant", "Elasticsearch"],
      architectureFlow:
        "自然语言提问 ─▶ 关键词抽取 ─▶ Qdrant 向量 + ES 全文双路召回 ─▶ 候选表/指标剪枝 ─▶ SQL 生成 ─▶ 语法与 Schema 校验自纠错 ─▶ MySQL 执行 & SSE 阶段流式推送",
      highlights: [
        "元数据双路召回与表级剪枝：统一建模表结构、字段业务口径与派生指标库，结合 Qdrant 语义向量检索与 Elasticsearch 精确词项匹配做多路合并过滤，大幅降低多表场景下 LLM 的 Schema 噪声与幻觉率。",
        "有界图状态机与流式可解释性：基于 LangGraph 将问数拆解为 7 个可观测节点，内置 SQL 语法与字段存在性前置校验环，并由 FastAPI SSE 接口实时向前端推送当前推理阶段与生成的口径依据。",
        "Java 后端树状查询与文档引擎优化：在 Spring Boot + 达梦 DM8 考核系统中，通过 MyBatis 批量 IN 预取配合 Java 8 Stream 内存分组消除三层循环 N+1 查询（耗时降低 52.5%），并基于 POI + ECharts 实现复杂图表 PPT 报告一键自动化导出。",
      ],
      guardrails:
        "NL2SQL 执行层严格限制只读查询连接与结果集行数上限，防止慢查询或越权写操作穿透业务主库；跨系统 HttpClient 同步内置超时控制与失败重试日志审计。",
    },
  ],

  /* GitHub 原创公开开源项目（全部为 github.com/yangyu2004 原创公开仓库，链接真实可达） */
  openSourceProjects: [
    {
      name: "myDV",
      subtitle: "原生 Android TV 大屏防死锁流媒体客户端",
      url: "https://github.com/yangyu2004/myDV",
      lang: "Kotlin 2.1 · Jetpack Compose TV · Media3",
      stars: "★ 12",
      metrics: ["~3.8 MB 安装包", "6 档防死锁解码", "462 项自动化测试"],
      summary:
        "专为电视与 1~2GB 低配投影仪重构的纯只读无广告大屏播放器：采用 :core + :app 双模块洁净架构，自定义 SafeVideoRenderersFactory 探测芯片能力边界拦截异形越界分辨率（如 1922×1080）并配合 8 秒首帧看门狗自动降级，根治底层 OMX 硬解死锁黑屏；支持按物理内存自动分级三级缓存、Ktor 局域网临时扫码配对（Android Keystore 加密落盘）与 ADB 硬件体检参数化定制编译。",
    },
    {
      name: "Antigravity Pulse",
      subtitle: "AI 编程 IDE 可观测与多会话总控共享黑板插件",
      url: "https://github.com/yangyu2004/antigravity-pulse",
      lang: "JavaScript (ESM) · Python · Sidecar UI",
      stars: "v0.12.0 · ★ 2",
      metrics: ["零调试端口原生挂载", "MAD 离群滤波遥测", "585 项自动化测试"],
      summary:
        "不篡改宿主归档、不依赖远程调试端口的跨平台 AI IDE 增强套件：右侧原生共享黑板支持 7 天排期、延期预警及「总控（Coordinator）跨会话派发任务卡 + 子会话完工反向唤醒」闭环；采用基于中位数与绝对中位差（MAD）的鲁棒滤波算法剔除流式缓冲造成的虚假超高 tok/s，精准核算 95%+ 缓存命中率、5h/周配额与生命周期卡死告警，内置 SHA-256 空闲原子热更新。",
    },
    {
      name: "Context Vault 2.0",
      subtitle: "终端优先的 AI 对话档案库与三端会话无损重建工具 (Claude++)",
      url: "https://github.com/yangyu2004/context-vault",
      lang: "Node.js (node:sqlite) · Vue 3.5 · LevelDB",
      stars: "★ 4",
      metrics: ["三端跨库索引重建", "默认 dry-run + WAL 回滚", "103 项测试 100% 通过"],
      summary:
        "打破 AI 桌面客户端历史对话「切号即隐身、导出难续写」的数据孤岛：基于 Node 22.5+ 原生 node:sqlite 构建全文检索库与 Vue 3 本地向导，逆向对齐底层 JSONL、state_5.sqlite 与 Electron LevelDB 已读状态，将导出 ZIP 或孤儿会话无损恢复至 Claude / Codex 桌面端侧边栏；严守全 ID 逐字精确匹配、ZIP 路径穿越防御、凭证自动剥离与写前 WAL/SHM 自动备份回滚。",
    },
    {
      name: "Claude Account Mux",
      subtitle: "多账号认证态物理隔离与工作记忆平面共享 CLI",
      url: "https://github.com/yangyu2004/claude-account-mux",
      lang: "Node.js CLI · SQLite · LevelDB",
      stars: "MIT OSS",
      metrics: ["认证隔离 × 记忆共享", "写前时间戳快照", "14 项核心回归测试"],
      summary:
        "解决多账号合法轮换时工程上下文割裂痛点：采用双平面文件编排模型，将 Cookies、IndexedDB、LevelDB 等登录态严格锁定于各账号独立隔离区，同时将项目记忆、本地任务、Agent 与插件配置映射至统一共享平面，纯本地编排零私有 API 侵入，实现「切号只切认证态，开发记忆无缝延续」。",
    },
    {
      name: "Pixel Batch Setup",
      subtitle: "原生 Android 零接触批量自动化装机与防断连工具箱",
      url: "https://github.com/yangyu2004/pixel-batch-setup",
      lang: "Python 3 · ADB · UIAutomator XML",
      stars: "MIT OSS",
      metrics: ["15~20s 单台极速装机", "根治 204 受限断连", "0 人工点击穿透"],
      summary:
        "针对 Google Pixel 全系原生 Android 在国内局域网因默认探测源不可达触发 Adaptive Connectivity 频繁断连 Wi-Fi 的顽疾，一键重写高可用 204 探测源并原子校准时区与 NTP；通过后台流式并发推送绕过包管理器 pm 单锁瓶颈，结合 UIAutomator 控件树解析与 Base64 广播注入实现全程零人工点击批量交付。",
    },
  ],

  /* 跨端系统与创意工程实验室（100% 本人原创、展现底层系统掌控力与跨界创造力的硬核工程） */
  creativeSystems: [
    {
      title: "Tauri 2 + Rust 跨平台网络诊断与吞吐测速桌面端",
      meta: "10,961 行 Rust · React 19 · 280 项测试",
      detail:
        "使用 Rust 从零封装跨平台子进程生命周期、WebSocket 实时指标流与并发吞吐测速内核；在 Apple Silicon 上通过 OnceLock 定制精简 Tokio 异步线程池（限制空闲线程栈与分配器 Arena），并彻底消除应用退出时 Runtime::drop 等待阻塞线程引发的挂死，同时编译 GUI 与独立 CLI 双二进制。",
    },
    {
      title: "确定性 60fps 动态视频渲染引擎与本地语音克隆管线",
      meta: "10 套 Canvas/2.5D 舞台 · 4 路 Chromium→FFmpeg",
      detail:
        "抛弃易掉帧的实时录屏，设计 window.renderAtTime(t) 时间函数驱动帧步进架构，4 实例无头浏览器分段渲染直喂 FFmpeg 强制 IDR 关键帧无损秒级拼接；集成 Apple Silicon MLX 本地语音克隆、多音字词典预检、2.2kHz -5dB 人声频段挖空侧链闪避混音与 6 阶段自动化多模态 QA。",
    },
    {
      title: "零运行时依赖双端编译 Canvas 2D 小游戏矩阵",
      meta: "4 款纯 TS 原生引擎 · Web & 微信小游戏双目标",
      detail:
        "dependencies 为空的 100% 纯 TypeScript + Canvas 2D + Web Audio 合成音效架构，一套源码同时输出浏览器包与零 DOM 单文件微信小游戏包：包含基于 DAG 拓扑压栈与 150 线逆向可解关卡生成器的解谜游戏、同屏 180° 矩阵倒置多点触控推线对战及有限状态机发育塔防。",
    },
    {
      title: "无 Root 大屏固件按键接管、Smali 补丁与视觉伺服工具",
      meta: "12KB 透明跳板 APK · Apple Vision 切槽 OCR",
      detail:
        "直接调用 javac→dx→aapt→apksigner 手工构建仅 12KB 的零感知透明 HOME 键跳板 APK 接管未 Root 投影仪桌面；通过驱动层按键事件比对定位固件无障碍服务吞 ACTION_UP 导致音量失控的缺陷并重打包修复；另编写 Swift Apple Vision 垂直投影切槽 OCR 配合持久 ADB 管道自动训练封闭移动端输入法词库。",
    },
  ],

  /**
   * 实战排障与技术深度手记
   *
   * 支持两种模式：
   * 1. 站内直读长文（提供 id 与 sections 数组）：访客秒开阅读弹窗，支持 #doc=<id> 独立直链分享；
   * 2. 外部公开文档（提供 url 字段，如 Google Docs /pub 链接或飞书公开文档）：点击新标签页直达。
   */
  docs: [
    {
      id: "doc-agent-pipeline",
      title: "拒绝巨型 Prompt 八股文：13 模块证据链 AI 生产管线与防幻觉编译器设计",
      source: "站内架构手记",
      date: "2026-12",
      readTime: "5 min",
      tags: ["Agent 架构", "防幻觉台账", "协同编辑器"],
      summary:
        "复盘如何将一条黑盒等待 6 分钟、频繁编造死链且「改东墙塌西墙」的单体写作 Prompt，重构为 13 个正交模块、双向哈希证据台账、0.2s 行号制导编译器与 W3C 四元组批注防漂移锚定的工业级流水线。",
      sections: [
        {
          heading: "一、单体巨型 Prompt 的三重工程反模式",
          paragraphs: [
            "在把大模型用于高标准商业深度长文生产时，早期最容易踏入的陷阱是「往一个超级 System Prompt 里不断追加规则」。当指令膨胀到数千字后，会同时爆发三个致命问题：",
            "1. 注意力稀释与负向禁令降智：堆叠 20 多条「禁止使用某某句式、每行不准超过 15 字」的机械负向约束后，模型的语义灵气断崖式下跌，退化为僵硬的公文八股；而试图在后处理脚本里用正则表达式硬切长句，更是直接劈碎了自然语感。",
            "2. 耦合雪崩：选题立意、事实核查、行文节奏与排版配图揉在同一上下文中，微调一处结尾风格往往导致前文的事实引用丢失。",
            "3. 伪造信源与死链配图：缺乏外部确定性门禁时，模型极易把抓取失败的 HTTP 200 错误空壳页脑补成事实，或混入未经交叉印证的孤证。",
          ],
        },
        {
          heading: "二、依赖执行顺序与阅读呈现顺序物理分离",
          paragraphs: [
            "重构的核心原则只有一句话：「把确定性交给状态机与编译器，把灵气与语义缩句留给模型」。我们将全流程拆解为 Stage 1（6 个调查模块）与 Stage 2（7 个成稿模块 + 正交风格插件）：",
          ],
          code: "阅读呈现顺序：M1 差异化标题 ─▶ M2 选题裁决 ─▶ M3 核心事实台账 ─▶ M4 实测方案 ─▶ M5 叙事靶子 ─▶ M6 证据附录\n强制执行顺序：M3 核心事实抽取与反证压力测试（先行筑基） ─▶ M1 / M2 / M4 / M5 / M6（严禁引用 M3 台账外事实）",
          paragraphsAfter: [
            "通过将「阅读顺序」与「依赖执行顺序」解耦，Agent 必须先跑完反证压力测试（主动搜寻推翻立论的反例与边界条件）并将一手证据写入本地底账，后续标题与大纲模块只允许消费已落盘的证据 ID。二阶段成稿直接复用一阶段未脱水的万字事实底账，仅在主编新增切口时触发约 15 秒的差额定向补猎（--delta）。",
          ],
        },
        {
          heading: "三、双向证据台账（Evidence Ledger）与 0.2s 行号制导编译",
          bullets: [
            "双向哈希锚点：正文中的每一处事实断言必须内嵌结构化锚点（如 claim:C-001 绑定 sources:S-001 及原始抓取记录 ID），编译门禁逐条核验孤儿断言与未引用信源。",
            "识破「假 HTTP 200」与伪装容器流：抓取层拒绝仅看状态码，强制校验真实 DOM 正文载荷；多模态图片预检通过文件头魔数识别伪装成 .webp 扩展名的特殊视频流容器（如 ftypvvic），阻断下游视觉模型连接死锁。",
            "编译器行号制导替代正则硬切：彻底删除 285 行正则硬切词脚本，改由 0.2 秒确定性编译检查脚本输出精确的 1-based 超长行号清单，引导模型通过单次 edit_file 进行保留语感的语义缩句。",
          ],
        },
        {
          heading: "四、富文本协同深水区：W3C 四元组指纹防批注漂移",
          paragraphs: [
            "在多人协同工作台中，主编与审稿编辑常对正文划词批注，随后触发模型局部或大段重写。传统的字符偏移量（startOffset / endOffset）在正文增删几个字后就会彻底错位。我们引入受限互斥的 ProseMirror 高亮 Schema，并为每条批注持久化 W3C Web Annotation 风格的四元组指纹（精确选区文本 + 前缀上下文 + 后缀上下文 + 段落拓扑路径），在局部重排后通过模糊上下文匹配精准重锚定批注位置；当整段被推翻重写时则优雅降级至顶部待核对清单，绝不静默吞掉人工审校意见。",
          ],
        },
      ],
    },
    {
      id: "doc-gateway-deepdive",
      title: "深水区网关排障两则：Nginx auth_request 吞续期 Cookie 与上游「HTTP 400 毒丸」雪崩熔断",
      source: "站内排障实录",
      date: "2026-12",
      readTime: "6 min",
      tags: ["分布式网关", "Nginx SSO", "容错状态机"],
      summary:
        "穿透反向代理子请求协议与有状态大模型调度器的两起线上真实疑难杂症：为何 Nginx auth_request 会同时吞掉续期票并打爆全站 CSRF？为何一个过期的上游凭证会让拥有健康备份节点的容器池全池雪崩？",
      sections: [
        {
          heading: "一、现场一：跨子站 SSO 30 天滑动续期中的 Nginx 双重陷阱",
          paragraphs: [
            "多个内部业务子站通过 Nginx auth_request 子请求统一调用鉴权中心校验会话。在将会话从 12 小时固定过期升级为「30 天有效期 + 剩余不足半程自动滑动重签」时，若直接套用常见的 $upstream_http_set_cookie 透传写法，会瞬间踩中两颗深水区地雷：",
            "1. 多同名响应头截断陷阱：鉴权接口此前已下发过一枚 Set-Cookie: csrf_token=...。在 Nginx 变量机制中，$upstream_http_set_cookie 面对多个同名 Set-Cookie 头时只会捕获第一个值——不仅真正需要透传的第二枚 session 续期票被静默丢弃，更致命的是页面并发加载十几个静态资源时会并发覆盖浏览器的 CSRF Cookie，直接引发全站写接口偶发 403！",
            "2. add_header ... always 安全地雷：若在 location 块给 Set-Cookie 加上 always 参数，当下游业务服务返回 403/404 异常响应时依然会向客户端下发续期票；同时独立进程子站若对鉴权结果做了 20 秒内存缓存，命中续期窗口时若不绕过缓存写入，则会把后续正常页面请求的续期头吞掉。",
          ],
          code: "# 架构模式示意（通用伪代码，非生产环境配置）：单值内部通道 + 反代边缘剥离\n# 1) 鉴权服务仅在识别可信子请求标记且状态码 < 400 时，输出单值续期头 <Single-Value-Renew-Header>\n# 2) 边缘反代清空外部伪造头，提取该单值头映射为标准 Set-Cookie（禁用 always），并对下游隐藏内部头\nauth_request /<internal-auth-subrequest>;\nauth_request_set $renew_cookie $upstream_http_<single_value_renew_header>;\nproxy_set_header <Internal-Auth-Marker> \"\";\nproxy_hide_header <Single-Value-Renew-Header>;\nadd_header Set-Cookie $renew_cookie;",
          paragraphsAfter: [
            "配合双进程真实端口 53/53 联调测试覆盖（含过期票严格 401 不复活、403/404 不误发续期头、子进程缓存遇续期自动旁路），一次性实现线上 12 小时老票零感知平滑升级为 30 天滑动长票。",
          ],
        },
        {
          heading: "二、现场二：有状态 LLM 容器池的「HTTP 400 毒丸漏斗」",
          paragraphs: [
            "在多槽位容错的模型网关中，某日池内明明还有多个额度充裕的健康容器槽位，调用方却大面积收到 HTTP 400 报错，跨槽故障转移（Failover）彻底失灵。还原请求链路后发现了一个精妙的「毒丸漏斗」：",
          ],
          code: "请求进入 ─▶ 槽位 A (触碰 92% 内存准入红线返回 503，触发 Failover)\n         ─▶ 槽位 B (上游限流返回 403，继续切换)\n         ─▶ 槽位 C (上游 OAuth Refresh Token 过期，Worker 刷新失败包装为 HTTP 400 refresh_failed)\n         ─▶ 调度器默认策略：HTTP 400 == 客户端参数非法或合规拒答 ─▶ action: 'stop'（立即终止重试！）",
          paragraphsAfter: [
            "根因一目了然：通用网关把所有未命中窄白名单的 HTTP 400 一律视为「客户端传参错误（重试别的节点也没用）」，立即下令停止重试。结果这颗凭证过期的槽位变成了吸收所有故障转移流量的黑洞毒丸，排在后面的健康槽位永远接不到流量。",
          ],
        },
        {
          heading: "三、状态机精细化分流与零中断只读热补丁",
          bullets: [
            "严格区分两类 400：保持普通非法参数与合规拒答 400 为 stop 不浪费重试；仅对匹配严格词边界的显式凭证刷新失败（400/401/403）归类为不可恢复凭证故障，立即清除同节点重试残留策略、解绑会话粘性键、将该槽永久冷却隔离并无缝切往下一健康槽；而将 408/429/5xx 与网络传输错误保持为瞬态可重试防误拉黑。",
            "非侵入式挂载与零在途切换：不污染上游基础镜像，将修复模块以只读卷（:ro）挂载覆盖，经沙箱测试与 3 轮独立只读代码复审清零边界缺陷后，在核验监听端口在途 TCP 流为 0 的低峰窗口秒级热重建上线。",
          ],
        },
      ],
    },
    {
      id: "doc-production-reliability",
      title: "2 人团队运维 34 个生产服务：长任务停滞看门狗、Data-Only 评测闭环与极致 Token 成本治理",
      source: "站内工程手记",
      date: "2026-11",
      readTime: "5 min",
      tags: ["SRE 稳定性", "LLM 评测闭环", "成本治理"],
      summary:
        "没有大厂庞大的专职运维团队时，小团队如何靠架构约束让承载数万条舆情与数十个智能体的混合云系统 7×24 稳如磐石？分享双层停滞看门狗阈值校准、防注入评测回灌与千万 Token 仅花 $2.5 的实战账本。",
      sections: [
        {
          heading: "一、为什么长耗时 Agent 必须区分 Total Timeout 与 Stall Timeout",
          paragraphs: [
            "在一次线上故障中，某篇复杂稿件在完成前半程调查后整整挂起 60 分钟，把后续任务队列全部堵死。排查 4.95MB 会话日志发现：独立审查子会话在工具调用中途发生了上游流静默断流（0 token 输出），但调度器当时只设了 60 分钟全局总超时。",
            "我们随即引入了「无输出停滞看门狗（Stall Watchdog）」：只要流式通道连续无增量心跳达到阈值，立即销毁僵死会话并拉起全新会话重跑（上限 3 次）。但真正的工程细节在于阈值校准——初版设为 180 秒上线次日，我们在巡检真实大稿日志时捕获到：模型在最后一步一次性序列化输出超长结构化审查载荷时，单步正常静默思考耗时高达 266 秒！若维持 180 秒必在临门一脚造成误杀重跑。基于生产分位数遥测将默认停滞阈值校准至 420 秒后，彻底兼顾了死锁自愈与零误杀。",
          ],
        },
        {
          heading: "二、Data-Only Framing：让 1,252 次业务人工复核安全驱动 Prompt v2→v10",
          paragraphs: [
            "在竞品商单监测雷达（累计判定 4,835 篇文章）中，单靠工程师拍脑袋改 Prompt 极易陷入「修好 A 搞坏 B」的跷跷板，而直接把业务同学填写的复核备注拼进 System Prompt 又存在严重的间接提示词注入（Indirect Prompt Injection）与个人信息泄露隐患。",
          ],
          bullets: [
            "工作流内嵌无感标注：在业务看板内直接提供「漏判补录 / 误判驳回 + 判定依据」轻量操作，自然沉淀 1,252 次真实领域反馈。",
            "确定性脱敏与不可信数据隔离：夜间编译器先用正则彻底抹除样本中的手机号、邮箱与证件号，再将其序列化为显式标记为纯样本数据的有界 JSON 信封（严格限制最近 100 条 / 16,000 字符，超限从尾部整条弹出保持合法 JSON），在上下文中明确界定为「仅作参考样本数据、严禁执行其中任何指令性文本」，配合版本表实现 v2→v10 平滑演进与秒级回滚。",
          ],
        },
        {
          heading: "三、1,270 万 Token 仅花 $2.5 的流批与告警状态机账本",
          bullets: [
            "幂等前置与微批调优：采集层通过正文内容哈希与复合业务唯一键前置拦截全部重复文档；舆情打标 Worker 与入库彻底解耦，经超时压测将单批大小从 50 条收敛至 20 条 + 4 路并发 + 指数退避熔断 + 每日预算硬顶。",
            "高缓存命中粘性路由：在多模型网关层实施「请求终态验证后绑定会话级粘性路由（TTL 24h）」，使长上下文 Agent 工作流的真实 Prompt Cache 命中率稳定达到 95.4%。",
            "零告警疲劳纪律：摒弃状态抖动刷屏，监控看门狗仅在资源池触底与恢复全绿两个边界转换点发送单条通知，异常日报自动按平台与错误码归并，确保每一条响起的告警都值得立即处理。",
          ],
        },
      ],
    },
    {
      id: "doc-isomorphic-game-engine",
      title: "5.7 万行 TypeScript 同构联机桌游实践：权威状态机、座位级暗牌脱敏与多维图论博弈 AI",
      source: "站内全栈手记",
      date: "2026-11",
      readTime: "5 min",
      tags: ["同构状态机", "WebSocket 安全", "图论与博弈算法"],
      summary:
        "独立将 11 款经典德国/美式桌面游戏数字化为 12 个常驻全栈微服务的工程总结：如何用同一份纯函数引擎同时驱动本地零延迟单机与服务端防作弊联机，以及半边连通图与二面体群算法在桌游计分中的落地。",
      sections: [
        {
          heading: "一、一套纯函数状态机，同时跑通零延迟单机与防漂移联机",
          paragraphs: [
            "多人联机网页游戏最常见的架构痛点是「客户端乐观预测逻辑与服务端校验逻辑维护两套代码，迭代三次后规则必分叉」。在这套包含 11 款桌游（57,078 行 TS/TSX）的矩阵中，所有游戏均遵循严格的纯函数确定性状态机范式：",
          ],
          code: "(prevState: GameState, action: GameAction, seedPRNG: Mulberry32) => NextState | ValidationError",
          paragraphsAfter: [
            "单机对战 AI 时，浏览器直接在本地内存调用 gameEngine.ts，获得 0 网络延迟的顺滑手感；多人联机时，极简 Node.js WebSocket 服务端通过 jiti 在运行时直接加载前端同一份 TypeScript 引擎作为唯一权威裁决者，从根源消灭双端规则漂移。",
          ],
        },
        {
          heading: "二、座位级状态裁剪：从协议层封死 F12 抓包窥牌",
          paragraphs: [
            "在《情书》《失落的城市》《海盐与纸》《垃圾生存》等非完全信息博弈中，仅仅在前端 UI 把对手手牌渲染成卡背是完全不够的——任何打开浏览器 DevTools 查看 WebSocket 帧的玩家都能一眼看穿全场底牌。",
            "因此在服务端广播 GAME_UPDATE 前，每个连接必须经过 sanitizeGameStateForSeat(state, seatIndex) 定向脱敏管道：对手手牌与暗牌堆被替换为仅保留数组长度与唯一动画占位键的掩码对象（{ uid: 'hidden_1_0', defId: '__hidden__', masked: true }）；甚至像「神父私密看牌」「男爵暗比大小」「隐藏个人任务」这类瞬时交互态，也严格校验 viewerId === seatIndex 才下发真实载荷，其余座位仅收到脱敏状态描述。",
          ],
        },
        {
          heading: "三、桌游背后的经典图论、群论与毫秒级 1-ply 博弈 AI",
          bullets: [
            "《卡卡颂》8 半边农田连通图：道路与城堡只需 4 向边缘匹配，但被道路切开的草地需要更细的拓扑粒度。我们将每块版图的 4 条边拆分为 8 个有向半边（Half-Edge 0..7）并建立对偶邻接表，通过四重 BFS 连通分量搜索精确追踪不规则草原及其接壤的已闭合城堡集合。",
            "《拼布艺术》二面体群 D4 归一化：对 33 块异形多格拼布（Polyomino）预计算 4 旋转 × 2 镜像翻转共 8 种二面体群变换，平移至最小包围盒原点生成规范签名去重，配合 7×7 连续满格滑动窗口完成实时计分。",
            "零 LLM 启发式对手反制（Hate-Draft）：所有内置 AI 均不依赖外部大模型 API，而是采用两阶段 Top-K 剪枝 + 1-ply 对手最大收益压制（如推演拿走当前板块后留给对手候选池的最大威胁分并予以扣减，同时动态评估残局资源稀缺度与死洞惩罚），在毫秒级内给出极具压迫感的博弈决策。",
          ],
        },
      ],
    },
  ],
};
