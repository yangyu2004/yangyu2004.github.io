/**
 * yangyutopia.cv — 站点全量内容配置（单一数据源 Single Source of Truth）
 *
 * 维护约定：
 * 1. 日常更新个人简介、岗位视角（roleLenses）、履历、技术栈、项目深潜、开源仓库或排障手记，只需修改本文件。
 * 2. 支持通过 URL 参数定向投递不同岗位视角：
 *    - https://yangyutopia.cv/                （默认综合视角）
 *    - https://yangyutopia.cv/?role=fde       （FDE 前线部署工程师视角）
 *    - https://yangyutopia.cv/?role=java-ai   （Java 偏 AI 后端开发视角）
 *    - https://yangyutopia.cv/?role=agent     （AI Agent 系统开发视角）
 *    - https://yangyutopia.cv/?role=ai-app    （AI 应用全栈开发视角）
 * 3. 修改后执行：git add . && git commit -m "docs: update cv content" && git push origin main
 *
 * 隐私与合规红线（公开仓库）：
 * - 严禁写入真实手机号、身份证号、精确住址、服务器公网/内网 IP 或任何密钥凭证。
 * - 仅收录合规的企业工程实践与纯技术开源工具；企业项目统一采用工程脱敏表述，不暴露客户/雇主内部代号与未公开链接。
 */
window.SITE_DATA = {
  meta: {
    domain: "yangyutopia.cv",
    title: "羊羽 · AI 应用 / Agent 系统与 Java 后端工程",
    description:
      "羊羽 (@yangyu2004) 的个人技术主页与在线履历 — 扎根业务现场，以 Java 后端与数据工程为底座，交付可观测、可评测、可控成本的生产级 AI 与 Agent 系统。",
    year: "2026",
    updatedAt: "2026.12",
  },

  profile: {
    name: "羊羽",
    handle: "@yangyu2004",
    location: "北京",
    timezone: "UTC+8",
    status: "生产级 AI 应用与 Agent 系统工程 · Java 后端底座",
    tagline: "扎根业务现场，用状态机、数据工程与评测闭环交付可控成本的生产级 AI 系统",
    focusRoles:
      "FDE（前线部署工程师） · Java + AI 后端工程师 · AI Agent 系统工程师 · AI 应用全栈工程师",
    bio: [
      "后端与 AI 应用工程师（约 1.5 年企业项目研发与生产交付经验）。早期从 Java、Spring Boot、达梦 DM8 / MySQL 与分布式定时调度起步；现于 2 人技术团队直接对接商务、编辑、运营、财务四条业务线，独立负责竞品商机雷达、评论风控平台、企业多模型 AI 工作台与统一 SSO 套件的全栈交付，并参建主导 13 阶段内容生产 Agent 管线的流式协同与高可用模块。",
      "坚持「确定性逻辑归状态机与静态校验，开放语义推理有界交给模型」：在单台 4C/7G 云主机协同本地办公工作站的成本约束下稳定运维 8 套核心业务系统（共 34 个常驻服务进程），落地断言—信源双层校验、人工复核样本回归评测与千万级 Token 美元级成本控制。",
    ],
    github: {
      username: "yangyu2004",
      url: "https://github.com/yangyu2004",
    },
    email: "yangyutopia@gmail.com",
  },

  /* 四大目标岗位定向阅读视角（支持顶部一键切换、?role= 直链分享与定向 2 页简历 PDF 导出） */
  roleLenses: [
    {
      id: "all",
      label: "综合总览",
      shortLabel: "综合",
      status: "生产级 AI 应用与 Agent 系统工程 · Java 后端底座",
      tagline: "扎根业务现场，用状态机、数据工程与评测闭环交付可控成本的生产级 AI 系统",
      lensNote:
        "综合总览视角：按业务产出一个闭环接着一个闭环排序；切换右侧岗位标签可联动调整首屏摘要、代表系统优先级及导出 PDF 的内容编排。",
      bio: [
        "后端与 AI 应用工程师（约 1.5 年企业项目研发与生产交付经验）。早期从 Java、Spring Boot、达梦 DM8 / MySQL 与分布式定时调度起步；现于 2 人技术团队直接对接商务、编辑、运营、财务四条业务线，独立负责竞品商机雷达、评论风控平台、企业多模型 AI 工作台与统一 SSO 套件的全栈交付，并参建主导 13 阶段内容生产 Agent 管线的流式协同与高可用模块。",
        "坚持「确定性逻辑归状态机与静态校验，开放语义推理有界交给模型」：在单台 4C/7G 云主机协同本地办公工作站的成本约束下稳定运维 8 套核心业务系统（共 34 个常驻服务进程），落地断言—信源双层校验、人工复核样本回归评测与千万级 Token 美元级成本控制。",
      ],
      projectOrder: [
        "business-intelligence-radar",
        "editorial-agent-pipeline",
        "omnimedia-risk-platform",
        "java-enterprise-systems",
        "enterprise-ai-hub-suite",
        "nl2sql-langgraph-engine",
        "web-boardgames-suite",
      ],
    },
    {
      id: "fde",
      label: "FDE 前线交付",
      shortLabel: "FDE",
      status: "Forward Deployed Engineer · 业务现场洞察、快速原型到生产闭环",
      tagline: "直接嵌入非技术业务团队，把零散表格、群聊与人工流程转化为高采纳率的 AI 生产工具",
      lensNote:
        "FDE 视角（?role=fde）：重点置顶驻场需求抽象、受限硬件与异构系统集成（达梦 DM8 / 多维表 / 跨子站 SSO）及真实业务团队高频采纳闭环。",
      bio: [
        "典型的前线部署工程师（FDE）实战路径：曾在科研院所项目现场驻场交付国产达梦 DM8 在线实操考核与自动化 PPT 简报系统；现于无专职产品经理的 2 人技术团队中，直接坐进商务、编辑、运营与财务日常流程挖掘痛点，从需求收敛、数据管道、模型调优到 SSO 鉴权上线一人端到端闭环。",
        "习惯在真实预算与遗留环境约束下快速兑现业务结果：为 5 名商务交付竞品商机雷达，挖掘 644 条未覆盖增量商机并沉淀 1,252 次业务日常复核；将 4 个部门 51 项零散诉求收敛为 36 个角色化 AI 工作流与 12 项协同自动化工具，把薪酬核算与跨平台评论巡检从手工搬运升级为高可靠生产系统。",
      ],
      projectOrder: [
        "business-intelligence-radar",
        "enterprise-ai-hub-suite",
        "omnimedia-risk-platform",
        "java-enterprise-systems",
        "editorial-agent-pipeline",
        "nl2sql-langgraph-engine",
        "web-boardgames-suite",
      ],
    },
    {
      id: "java-ai",
      label: "Java + AI 后端",
      shortLabel: "Java+AI",
      status: "Java 后端工程底座 · 企业级 AI 应用与数据平台开发",
      tagline: "以 Spring Boot 事务幂等、SQL 调优与持久化队列思维，构建高可靠的企业级 AI 后端服务",
      lensNote:
        "Java + AI 视角（?role=java-ai）：重点置顶 Spring Boot / MyBatis-Plus / 达梦 DM8 / Redis / xxl-job 生产优化，以及事务外发箱（Outbox）、热快照缓存与网关熔断在 AI 系统中的落地。",
      bio: [
        "具备扎实的 Java 企业级后端交付基础与生产级 AI 系统工程能力。在科研院所实操考核平台与港口大宗物流 TMS 项目中，基于 Spring Boot、MyBatis-Plus、达梦 DM8、MySQL、Redis 与 xxl-job 交付过视频时间窗防重放答题闭环、POI+ECharts 自动化简报引擎、三级关联查询 N+1 治理（耗时 -52.5%）与乐观并发幂等定时下架。",
        "将传统后端的严谨纪律深度迁移至大模型服务端开发：在评论风控与企业多模型网关中落地 MySQL Transactional Outbox 持久化告警队列（租约认领、指数退避、死信隔离）、多供应商网关错误分类熔断、Nginx auth_request 跨服务滑动续期 SSO，以及 9.62s → 8ms 的热快照预热改造。",
      ],
      projectOrder: [
        "java-enterprise-systems",
        "omnimedia-risk-platform",
        "enterprise-ai-hub-suite",
        "business-intelligence-radar",
        "nl2sql-langgraph-engine",
        "editorial-agent-pipeline",
        "web-boardgames-suite",
      ],
    },
    {
      id: "agent",
      label: "Agent 系统研发",
      shortLabel: "Agent",
      status: "AI Agent 系统工程师 · 多阶段有界状态机、事实校验与流式人机协同",
      tagline: "拆解单体黑盒 Prompt，构建有界状态机、断言—信源双重校验与流式停滞自愈的生产级 Agent",
      lensNote:
        "Agent 研发视角（?role=agent）：重点置顶 13 阶段证据链状态机、LangGraph 7 节点双路召回自纠错引擎、420s 流式停滞看门狗与 W3C 批注防漂移人机接力。",
      bio: [
        "专注于复杂长链路 Agent 的生产级可靠性工程。参建并主导核心演进 13 阶段商业深度写作 Agent 管线（前 6 步事实调查与反证搜索 + 后 7 步结构化编排）及 NDJSON/SSE 三通道流式协同桥接层；设计基于 LangGraph 的双路混合召回 NL2SQL 自纠错引擎，并在企业内部编排落地「6 路由枢纽 + 30 场景工作流」。",
        "系统化治理生产 Agent 三大痛点：用「0.2s 静态引用/行长检查 + 独立只读模型核对原文语义」双门禁抑制幻觉与曲解；按线上 P99 遥测区分全局硬超时与 420s 流式无输出停滞看门狗根治静默挂起；用 W3C 四元组上下文指纹解决多人划词批注在模型局部重写后的偏移丢失。",
      ],
      projectOrder: [
        "editorial-agent-pipeline",
        "nl2sql-langgraph-engine",
        "business-intelligence-radar",
        "enterprise-ai-hub-suite",
        "omnimedia-risk-platform",
        "java-enterprise-systems",
        "web-boardgames-suite",
      ],
    },
    {
      id: "ai-app",
      label: "AI 应用全栈",
      shortLabel: "AI应用",
      status: "AI 应用全栈工程师 · 业务评测闭环、流批成本治理与交互工作台交付",
      tagline: "打通多源数据管道、防注入评测闭环、多模型流式网关与现代前端工作台的端到端 AI 交付",
      lensNote:
        "AI 应用视角（?role=ai-app）：重点置顶万级评论流批治理、人工复核样本回流驱动 Prompt v2→v10 迭代、千万 Token 美元级成本控制与实时流式协同工作台。",
      bio: [
        "端到端独立交付过多款业务团队每日依赖的 AI 原生应用：从底层多源增量数据同步、多供应商协议归一流式网关（会话粘性路由实测 Prompt Cache 命中率 95.4%）、异步微批 Worker，到上层 ProseMirror 协同审稿台与秒级 SVG 趋势下钻看板全链路闭环。",
        "坚持用离线回归集与单位经济模型驱动 AI 迭代：将业务人员 1,252 次线上漏判/误判反馈经正则脱敏与纯数据 JSON 隔离后回流校准，驱动 Prompt v2→v10 平滑演进；通过内容哈希前置幂等、高性价比分级模型选型与 20 条×4 路微批并发控制，将 40,749 条评论治理的 1,270 万 Token 总支出控制在约 $2.5。",
      ],
      projectOrder: [
        "omnimedia-risk-platform",
        "business-intelligence-radar",
        "editorial-agent-pipeline",
        "enterprise-ai-hub-suite",
        "nl2sql-langgraph-engine",
        "java-enterprise-systems",
        "web-boardgames-suite",
      ],
    },
  ],

  /* 首屏 4 项业务结果与生产工程核心指标（摒弃代码行数/单测数等虚荣指标，附透明统计口径） */
  telemetry: [
    {
      value: "644 条",
      label: "增量商机线索挖掘",
      detail:
        "监测 55 核心 + 288 扩展源 · 5,363 篇采集 → 4,835 篇有效正文 → 872 篇商单，驱动 1,252 次商务复核",
    },
    {
      value: "40,749",
      label: "评论风险流批分级",
      detail:
        "覆盖自有内容矩阵拦截 972 条高风险预警 · 轻量分级模型 + 20 条×4 路微批将 1,270 万 Token 控在 ≈ $2.5",
    },
    {
      value: "9.62s → 8ms",
      label: "首屏热快照响应提速",
      detail:
        "以后台 60s 异步刷新换取只读看板零阻塞；Java 达梦 DM8 树状查询 N+1 改造耗时 61ms → 29ms (-52.5%)",
    },
    {
      value: "36 个",
      label: "角色化 AI 工作流落地",
      detail:
        "2 人团队对接商务/编辑/运营/财务 4 部门 · 51 项原始诉求收敛为 6 路由枢纽 + 30 场景工作流及 12 项协同工具",
    },
  ],

  telemetryFootnote:
    "口径说明：现职混合环境由单台 4C/7G 云主机协同本地办公工作站承载 8 套自建业务系统（共 34 个常驻进程/容器）；商机雷达、评论风控、AI 工作台与 SSO/算薪套件由本人独立端到端交付，13 阶段写作管线为 2 人团队共建（本人主导流式桥接层、停滞看门狗与双上游容灾）。",

  /* 工程履历与演进脉络（企业名称已按公开仓库规范脱敏为行业与业务域描述） */
  experiences: [
    {
      period: "2026.04 — 至今",
      role: "AI 应用与智能体工程师（前线交付与全栈研发）",
      org: "商业内容与数字媒体科技团队 · 技术部（北京）",
      badge: "现职 · 2 人技术团队",
      summary:
        "直接嵌入商务、编辑、运营、财务四条非技术业务线收集高频痛点，将人工刷号抄表、多平台评论巡检与线下算薪排期改造为常驻 AI 与自动化生产系统，承担从需求抽象、架构开发、评测迭代到混合环境运维的完整闭环。",
      highlights: [
        "商业情报与评论风控独立闭环：为 5 名商务交付竞品商单监测雷达（5,363 篇采集 → 4,835 篇有效分析 → 644 条未覆盖增量商机，联动 1,252 次业务人工复核驱动 Prompt v2→v10 评测升级）；构建自有账号矩阵三段式评论风控平台（累计分级 40,749 条评论、拦截 972 条高风险预警并及时阻断爆款文章过期优惠客诉危机，看板首屏从 9.62s 压降至 8ms）。",
        "企业 AI 工作台与协同自动化：基于 OpenWebUI / LibreChat 二开多供应商模型网关（抹平 7+ 模型家族 SSE 流式差异，会话级粘性路由实测 Prompt Cache 命中率 95.4%），梳理 51 个部门诉求落地「6 路由枢纽 + 30 场景工作流」与三级部门 RBAC 权限树，配套交付零数据库驻留财务算薪引擎与 12 项排期/日程自动化工具。",
        "13 阶段内容生产 Agent 管线共建与高可用攻坚：参建「前 6 步事实调查 + 后 7 步结构化编排」状态机流水线，独立主导 NDJSON/SSE 三通道协同桥接层、420s 流式无输出停滞看门狗（Stall Watchdog）与 31 个外部数据接口双上游降级改造。",
        "受限成本下的高密度服务治理：在单台 4C/7G 云主机 + 本地工作站上稳定托管 8 套业务系统（34 个常驻服务进程）；解决跨子站 Nginx auth_request 吞续期 Set-Cookie 及覆盖 CSRF Token 缺陷，排查修复外部命令行工具子进程泄漏隐患，建立 SHA-256 变更预检与秒级回滚机制。",
      ],
      tech: [
        "Python (FastAPI)",
        "Node.js",
        "TypeScript / React",
        "MySQL (Outbox)",
        "SQLite (WAL)",
        "pgvector",
        "Docker",
        "Nginx SSO",
      ],
    },
    {
      period: "2025.09 — 2026.02",
      role: "Java 后端开发工程师",
      org: "科研院所数字化实操考核与测评平台项目（北京）",
      badge: "企业级 Java · 驻场项目交付",
      summary:
        "驻场参与在线实操考核与评估平台完整交付周期，负责题库与动态视频答题核心后端、可视化 PPT 简报自动生成服务、国产达梦数据库（DM8）兼容适配及慢接口 SQL 调优。",
      highlights: [
        "动态时间窗考核闭环与达梦 DM8 适配：基于 Spring Boot + MyBatis-Plus + 达梦 DM8 + Redis 构建单选/多选/简答题库与积分联动体系，完成 DM8 方言与分页事务兼容；利用 Redis 会话状态机与原子幂等标记实现实操教学视频「指定时间窗动态弹窗答题 + 防重放自动判分」。",
        "可视化 PPT 评估报告自动导出：基于 Apache POI 构建结构化简报生成引擎，动态解析并嵌入前端 ECharts 渲染图表替代人工汇总排版，并通过连接池化 HttpClient 实现跨系统带超时重试的容错同步。",
        "三级树状查询 N+1 性能折半：定位「项目—阶段—步骤」强关联详情接口的三层嵌套查库瓶颈，重构为 MyBatis 批量 IN 预取 + Java 内存哈希表分组组装，单次请求数据库往返由 O(N) 收敛至固定 4 次，接口平均耗时由 61ms 降至 29ms（-52.5%）。",
      ],
      tech: [
        "Java",
        "Spring Boot",
        "MyBatis-Plus",
        "达梦数据库 (DM8)",
        "Redis",
        "Apache POI",
        "ECharts",
        "Docker",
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
        "MySQL",
        "Redis",
        "Druid",
        "xxl-job",
      ],
    },
    {
      period: "2021.09 — 2025.06",
      role: "计算机科学与技术 · 工学学士（全日制统招本科）",
      org: "河北科技学院",
      badge: "教育背景",
      summary:
        "系统修读数据结构与算法、操作系统、计算机网络、数据库系统原理与软件工程；在校期间独立完成基于 LangGraph + Qdrant + Elasticsearch 的双路混合召回 NL2SQL 问数引擎与 Spring Boot 后端工程实践。",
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
      title: "面向静默挂起的可观测自愈",
      detail:
        "长耗时流式调用最大的隐患不是显式报错而是静默断流。严格区分全局硬超时与无增量输出停滞（Stall Watchdog），依据线上真实分位数遥测校准防误杀阈值，告警仅在状态边界转换时触发。",
    },
    {
      index: "P3",
      title: "人工复核样本回归与单位成本控制",
      detail:
        "将业务人员日常的漏判/误判操作沉淀为离线回归集（经 PII 脱敏与纯数据 JSON 隔离后回流校准），驱动 Prompt 版本化演进；配合内容哈希前置幂等、会话粘性缓存与微批限流，把千万级 Token 支出压在美元级。",
    },
    {
      index: "P4",
      title: "预检优先（Dry-Run）与可逆变更",
      detail:
        "生产数据回填与跨库同步默认开启事务回滚预演，落盘前强制执行 SHA-256 校验与主库/WAL 完整性快照；高敏数据（如薪酬核算）坚持最小权限与内存零落盘驻留，确保任意线上变更均可秒级回退。",
    },
  ],

  /* 五维结构化技术栈矩阵（仅收录有真实项目落地的技术项，core: true 渲染为主力高亮徽标） */
  stack: [
    {
      category: "Java 与服务端工程",
      items: [
        { name: "Java", core: true },
        { name: "Spring Boot", core: true },
        { name: "MyBatis-Plus", core: true },
        { name: "Python (FastAPI / Pydantic v2)", core: true },
        { name: "Node.js (Express / WebSocket)", core: true },
        { name: "xxl-job 定时任务调度", core: false },
        { name: "Apache POI / HttpClient", core: false },
      ],
    },
    {
      category: "数据存储与混合检索",
      items: [
        { name: "MySQL (事务 / Outbox 队列)", core: true },
        { name: "Redis (会话状态机 / 缓存)", core: true },
        { name: "SQLite (WAL / node:sqlite)", core: true },
        { name: "达梦数据库 (DM8)", core: false },
        { name: "PostgreSQL (pgvector)", core: false },
        { name: "Qdrant 向量检索", core: false },
        { name: "Elasticsearch (BM25)", core: false },
      ],
    },
    {
      category: "AI 与 Agent 工程化",
      items: [
        { name: "多阶段有界状态机 / LangGraph", core: true },
        { name: "多供应商 LLM 网关 & SSE 流式", core: true },
        { name: "引用锚点与独立模型语义核验", core: true },
        { name: "人工复核样本回流 & Prompt 回归评测", core: true },
        { name: "向量 + BM25 混合召回 (NL2SQL)", core: false },
        { name: "会话粘性路由 & Prompt Cache 优化", core: false },
        { name: "Function Calling 工具编排 & IDE 插件集成", core: true },
      ],
    },
    {
      category: "前端工作台与跨端研发",
      items: [
        { name: "TypeScript 5 / React 19", core: true },
        { name: "原生现代 Web (Dialog / ProseMirror / Canvas)", core: true },
        { name: "Vue 3 / ECharts 可视化看板", core: false },
        { name: "Kotlin / Jetpack Compose for TV", core: true },
        { name: "AndroidX Media3 (硬解防死锁)", core: false },
        { name: "Playwright + FFmpeg 帧步进管线", core: false },
        { name: "Swift (Apple Vision OCR) / MLX", core: false },
      ],
    },
    {
      category: "基础设施、安全与测试",
      items: [
        { name: "Nginx (auth_request SSO / 反代)", core: true },
        { name: "Docker Compose / 容器隔离", core: true },
        { name: "Linux / systemd 守护与排障", core: true },
        { name: "PM2 多进程治理", core: false },
        { name: "RBAC 权限树 / 最小权限沙箱", core: false },
        { name: "Pytest / Vitest / Node:test / Playwright", core: true },
      ],
    },
  ],

  /* 项目分类过滤器定义 */
  projectCategories: [
    { id: "all", label: "全部系统" },
    { id: "ai-platform", label: "AI 应用与 Agent 生产系统" },
    { id: "backend-data", label: "Java 后端与数据检索" },
    { id: "fullstack-realtime", label: "全栈同构实时状态机" },
  ],

  /* 七大代表系统与架构深潜（Java 后端与 NL2SQL 已独立拆分，每张卡片直连对应排障手记） */
  featuredProjects: [
    {
      id: "business-intelligence-radar",
      category: "ai-platform",
      name: "AI 竞品商单监测与人工复核回归评测雷达",
      badge: "核心生产 · 独立交付",
      url: "",
      summary:
        "替代 5 名商务每日手工刷号抄表：常态化监测 55 个核心竞品号与 288 个行业扩展源（含图文与短视频口播语音转写），自动识别软植商单并与己方历史投放库对账生成增量商机池，内嵌业务复核驱动的 Prompt 版本化回归闭环。",
      metrics: [
        "5,363 采集 → 4,835 有效正文",
        "872 篇商单 → 644 条增量商机",
        "1,252 次商务人工复核",
        "Prompt v2 → v10 在线演进",
      ],
      tags: ["Python (FastAPI)", "SQLite (WAL)", "语音字幕转写", "防注入样本回流", "systemd"],
      relatedDocId: "doc-production-reliability",
      relatedDocLabel: "实战手记：复核样本隔离与成本账本 →",
      detailsTitle: "展开架构细节：四级商机转化漏斗、纯数据 JSON 防注入回流与双库隔离",
      architectureFlow:
        "多源增量拉取 (5,363 篇 / 正文哈希去重) ─▶ 有效正文过滤 (4,835 篇) ─▶ 高召回商单抽取与同文子型号归并 (872 篇 / 446 广告主) ─▶ 己方历史投放对账 (644 条未覆盖商机) ─▶ 商务看板复核 (1,252 次) ─▶ PII 脱敏 + 纯数据 JSON 隔离封装 ─▶ Prompt v2→v10 评测发布与一键回滚",
      highlights: [
        "面向销售落地的四级转化漏斗：针对软文隐蔽植入确立「高召回优先、宁由商务复核驳回不漏高潜客户」策略；剔除纯转发与无效短讯后对 4,835 篇有效内容剥离自有带货、归并同文多子型号，沉淀 872 篇确认商单、446 个独立品牌档案与 644 条「竞品已投、己方未覆盖」增量商机。",
        "工作流内嵌复核与防注入样本回流：在商务日常看板提供「漏判补录 / 误判驳回 + 理由」轻量交互，自然沉淀 1,252 条领域标注；夜间脚本先用正则脱敏手机号/邮箱/证件号，再封装为声明仅作样本数据的有界 JSON 信封（上限 100 条 / 16KB）作为动态参考示例并驱动离线回归校验，阻断备注文本引发的间接提示词注入。",
        "多工作区物理解耦与断点幂等补跑：单套代码通过工作区配置同时支撑核心库与市场扩展库（SQLite WAL 独立落盘，零主站 MySQL 锁争用），支持上游密钥异常恢复后按时间窗断点精准补跑漏判区间。",
      ],
      guardrails:
        "正文内容哈希前置拦截重复推理；每日自动备份强制通过 PRAGMA integrity_check 完整性核验；核心抽取与脱敏管道由 Pytest 回归集覆盖，批量历史回填脚本默认开启事务回滚预演（dry-run），仅显式传入 --apply 方可提交。",
    },
    {
      id: "editorial-agent-pipeline",
      category: "ai-platform",
      name: "13 阶段证据链内容生产 Agent 管线与流式协同审稿台",
      badge: "核心生产 · 2 人共建 / 主导流式与高可用",
      url: "",
      summary:
        "解决深度商业长文写作中单体巨型 Prompt 易编造信源、微调局部崩坏全文及黑盒等待过久的痛点：基于自研 Python 有界状态机拆解为「前 6 步事实调查反证 + 后 7 步结构化编排」，配套 NDJSON/SSE 三通道实时流式桥接层与防批注漂移富文本工作台。",
      metrics: [
        "13 阶段有界状态机解耦",
        "静态引用校验 + 独立模型核验",
        "NDJSON/SSE 三通道实时桥接",
        "420s 流式停滞自愈看门狗",
      ],
      tags: ["Python 状态机", "Node.js / LibreChat 二开", "SSE 流式协议", "ProseMirror", "W3C 批注锚定"],
      relatedDocId: "doc-agent-pipeline",
      relatedDocLabel: "实战手记：13 阶段状态机与批注防漂移 →",
      detailsTitle: "展开架构细节：结构+语义双层防幻觉、阶段 Schema 压缩传递与停滞看门狗",
      architectureFlow:
        "多源选题信号 ─▶ Stage 1 六步调查 (反证搜索先行 + 结构化事实底账落盘) ─▶ 独立只读模型核对原文语义忠实度 ─▶ Stage 2 七步成稿 (0.2s 引用/行长静态检查制导缩句) ─▶ ProseMirror 划词批注 (W3C 四元组重锚定) & 多轮审批归档",
      highlights: [
        "阶段 Schema 契约传递与执行/呈现解耦：摒弃将多轮冗长对话硬塞入上下文的做法，各阶段仅消费上一阶段落盘的结构化 JSON 事实底账；强制 Agent 先跑完「核心事实抽取与反证压力测试」锁定信源记录 ID，再生成标题与发现链大纲，主编新增切口时仅触发约 15 秒差额定向补查。",
        "静态引用 + 独立模型语义双层防幻觉：第一层由 0.2s 静态检查脚本核验每处 claim/source 引用 ID 闭环（拦截无出处孤儿结论、死链与假 HTTP 200 空壳错误页）并输出超长行号引导模型保留语感缩句；第二层由独立只读审查会话逐条比对正文断言与原始抓取文本，拦截「引用存在但断章取义」的语义失真。",
        "细粒度流式桥接与批注防漂移（本人主导模块）：构建无侵入 NDJSON/SSE 三通道流式桥接层并将三审流程映射为挂起恢复工具流；富文本审稿台持久化 W3C Web Annotation 四元组上下文指纹，在模型局部重写后精准重锚定划词批注位置。",
      ],
      guardrails:
        "本人主导高可用防线：严格区分 60min 全局总超时与流式无增量停滞看门狗（依据线上大稿单步结构化输出 266s 真实分位数将阈值由 180s 校准至 420s 消除误杀）；31 个外部数据接口配备线程级共享超时预算与双上游自动降级，全管线配套 Pytest 自动化回归测试兜底。",
    },
    {
      id: "omnimedia-risk-platform",
      category: "ai-platform",
      name: "自有矩阵评论归集与全域舆情风控平台",
      badge: "核心生产 · 独立交付",
      url: "",
      summary:
        "替代运营人工巡检 7 大内容平台评论区：对企业自有已授权创作者矩阵执行增量评论归集、六维情绪风险分级、8 人并发领锁复核与高危公关告警；曾在线上爆款文章评论区及时拦截因历史过期优惠引发的客诉危机。",
      metrics: [
        "40,749 条评论流批分级",
        "972 条高风险预警拦截",
        "1,270 万 Token 总支出 ≈ $2.5",
        "看板首屏 9.62s → 8ms",
      ],
      tags: ["Python (FastAPI / Pydantic v2)", "Node.js (Express)", "MySQL", "Transactional Outbox", "React / SVG 看板"],
      relatedDocId: "doc-production-reliability",
      relatedDocLabel: "实战手记：千万 Token $2.5 成本账本 →",
      detailsTitle: "展开架构细节：三段式凭证隔离、MySQL Outbox 事务告警箱与 60s 热快照权衡",
      architectureFlow:
        "本地办公工作站只读同步自有后台 ─▶ 云端多维表幂等缓冲 (复合哈希唯一键) ─▶ 云端异步拉取与 20 条×4 路微批分级 Worker ─▶ MySQL + Transactional Outbox 持久化告警箱 ─▶ 8ms 内存热快照看板 & 8 人领锁标注台",
      highlights: [
        "零登录凭证上云的三段式数据边界：本地工作站仅对企业已登录的自有创作者后台执行只读评论同步，经云端多维表按复合唯一键幂等中转后由业务服务端增量消费——公网应用服务器不存储任何平台登录态，实现清晰的安全职责隔离。",
        "两级置信度分流与 MySQL 事务外发箱（Transactional Outbox）：模型输出六维结构化风险标签，低置信度样本自动分流至 8 人并发记录锁待审队列避免告警疲劳；风险落库与 Outbox 告警入队同事务提交，支持租约认领、指数退避、死信隔离及历史策略回刷静默模式（641 条重判零群聊误轰炸）。",
        "9.62s → 8ms 热快照预热与新鲜度取舍：将早期直查外部聚合接口导致的 9.62s 首屏慢响应（偶发 503）重构为启动期 MySQL 预聚合加载 + 后台 60s 异步无感刷新（失败自动降级保留上一版快照），以最多 60 秒的统计延迟换取高频只读看板零阻塞。",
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
        "分布式定时幂等调度与空间电子围栏（港口 TMS）：基于 xxl-job 定时扫描大宗货源有效时间窗，通过带前置状态条件的原子更新保障多实例重试幂等下架；对接全国货运公共定位流，先经矩形包围盒快速粗筛再调用高德空间距离接口触发港区装卸围栏——上述事务一致性、连接池超时预算与幂等状态机训练亦直接沉淀为后续 AI 生产系统的后端骨架。",
      ],
      guardrails:
        "跨系统 HttpClient 报表同步配置显式连接/读取超时、失败重试上限与独立异常审计表；Druid 连接池开启慢 SQL 监控拦截未命中复合索引的范围扫描。",
    },
    {
      id: "enterprise-ai-hub-suite",
      category: "ai-platform",
      name: "企业多模型 AI 工作台、跨子站统一 SSO 与内部数字化套件",
      badge: "核心生产 · 独立交付",
      url: "",
      summary:
        "承载商务、编辑、运营、财务 4 个部门日常协作的统一工作底座：深度二开多模型 AI 工作台将 51 项部门诉求收敛为 36 个角色化 AI 工作流与 12 项协同自动化工具，自研 Nginx auth_request 跨子站 30 天滑动续期 SSO 网关与本地回环零落盘财务算薪引擎。",
      metrics: [
        "51 诉求 → 36 个角色化工作流",
        "8 套系统 / 34 进程统一 SSO",
        "95.4% 会话粘性缓存命中",
        "16 张标准算薪审计表生成",
      ],
      tags: ["OpenWebUI / LibreChat 二开", "Python / Node.js", "PostgreSQL (pgvector)", "Docker Compose", "Nginx auth_request", "RBAC 权限树"],
      relatedDocId: "doc-gateway-deepdive",
      relatedDocLabel: "实战手记：Nginx 吞 Cookie 与网关 400 熔断 →",
      detailsTitle: "展开架构细节：两层路由工作流、多供应商网关 400 错误分类熔断与零驻留算薪",
      architectureFlow:
        "统一 SSO 鉴权网关 (Nginx auth_request + 单值续期头安全透传) ─▶ ┬─ 多模型 AI 工作台 (6 部门路由枢纽 + 30 场景工作流 / 24h 粘性缓存 / 三级 RBAC)\n                                                              └─ 内部数字化工具群 (零落盘算薪引擎 / 双号排期防撞车看板 / 群聊日程幂等 Bot)",
      highlights: [
        "驻场场景收敛与三级部门 RBAC 隔离：梳理 4 条业务线 51 个高频真实场景，收敛落地「6 个部门路由入口 + 30 个业务专精工作流」（集成 Function Calling 多维表读写工具与离线沙箱代码执行）并重写 36 套业务知识库；构建三级组织权限树，锁定普通成员仅具调用权以保护核心提示词与业务知识。",
        "多供应商流式协议归一与上游 HTTP 400 误判短路修复：抹平 7+ 模型家族 SSE 流式差异并实施终态验证后的会话粘性路由（实测 Prompt Cache 命中率达 95.4%）；修复多供应商容灾网关中上游托管适配器将鉴权/配额异常误封装为 HTTP 400、触发客户端错误默认短路导致健康备用通道 Failover 失效的线上盲区。",
        "跨子站 SSO 滑动续期与高敏算薪零驻留：攻克 Nginx auth_request 多同名 Set-Cookie 截断吞票并并发覆盖全站 CSRF Token 的缺陷（53 项双进程联测全过）；财务算薪引擎实现五级优先级精确到分试算，仅绑定本地回环接口、零数据库落盘、内存结果 10 分钟自动销毁；另曾排查修复外部命令行工具的子进程泄漏隐患保障宿主机稳定。",
      ],
      guardrails:
        "多服务通过 Docker Compose 容器隔离与只读卷挂载部署，新内部应用上线前执行独立只读权限与接口边界审计，前置拦截越权访问风险；多人群聊日程 Bot 基于 message_id 落盘幂等与严格 Asia/Shanghai 相对时间解析，遇语义歧义主动回群追问。",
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
      name: "Antigravity Pulse",
      subtitle: "AI 编程 IDE 可观测遥测与多会话总控共享黑板插件",
      url: "https://github.com/yangyu2004/antigravity-pulse",
      repoDisplay: "github.com/yangyu2004/antigravity-pulse",
      lang: "JavaScript (ESM) · Python · Node:test",
      stars: "v0.12.0 · MIT",
      metrics: ["零调试端口非侵入挂载", "MAD 离群滤波吞吐遥测", "跨会话派单与完工唤醒"],
      summary:
        "不篡改宿主归档、不开启远程调试端口的跨平台 AI IDE 协作增强插件：右侧原生共享黑板支持排期预警及「总控会话派发任务卡 + 子会话完工反向唤醒」闭环；采用基于中位数与绝对中位差（MAD）的鲁棒滤波剔除流式缓冲假峰值，精准核算缓存命中率、周期配额与会话卡死告警。",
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
      title: "零数据驻留薪酬试算引擎与群聊日程幂等机器人",
      meta: "五级优先级精确到分 · Loopback 零落盘 10min 自动销毁 · Playwright E2E",
      detail:
        "为财务团队构建薪酬核算工作台，实现「手填 > 员工 > 公司 > 全局 > 社保政策」五级优先级引擎一键导出 16 张标准审计工作表，仅监听本地回环、零数据库落盘且内存结果 10 分钟自动销毁；配套群聊日程 Bot 支持 message_id 幂等与严格东八区相对时间消歧追问。",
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
   * 实战排障与技术深度手记
   * 支持站内直读弹窗（#doc=<id> 独立分享直链）与外部公开链接两种模式。
   */
  docs: [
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
      id: "doc-gateway-deepdive",
      title: "生产网关排障两则：Nginx auth_request 吞续期 Cookie 与多供应商网关 HTTP 400 误判短路修复",
      source: "站内排障实录",
      date: "2026-12",
      readTime: "6 min",
      tags: ["Nginx SSO", "LLM 网关容灾", "故障分类状态机"],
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
          heading: "三、错误语义精细分流与只读挂载零中断修复",
          bullets: [
            "细分客户端 400 与通道级 400：维持真正的非法参数（invalid_request_error / context_length_exceeded）与合规拒答 400 为立即停止不盲目重试；对匹配严格词边界的上游通道鉴权或配额失效（400/401/403）单独归类为通道级不可恢复故障——立即清理当前会话粘性绑定、将该异常通道熔断隔离冷却，并自动切往下一健康供应商通道；408/429/5xx 则保持为瞬态故障按退避策略重试。",
            "非侵入只读卷热挂载与零在途切换：不直接魔改基础容器镜像，将修复模块通过只读卷（:ro）挂载覆盖并补齐单元测试，在确认网关监听端口在途活跃连接归零的低峰窗口秒级重启生效。",
          ],
        },
      ],
    },
    {
      id: "doc-production-reliability",
      title: "2 人团队稳定托管 8 套生产系统：流式停滞看门狗校准、防注入样本回流与千万 Token $2.5 账本",
      source: "站内工程手记",
      date: "2026-11",
      readTime: "5 min",
      tags: ["生产可靠性", "LLM 评测闭环", "成本与缓存治理"],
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
            "1-ply 对手威胁压制启发式 AI：内置对手均不依赖外部 LLM API，采用两阶段候选剪枝 + 1-ply 对手最大收益扣减（推演当前动作后留给对手候选池的最高威胁分并加以抑制，结合残局稀缺度权重），在数毫秒内输出高质量博弈决策。",
          ],
        },
      ],
    },
  ],
};
