#!/usr/bin/env node
/**
 * sync-geo.mjs — Zero-dependency Static Pre-Renderer & GEO Asset Compiler for yangyutopia.cv
 *
 * Reads `site-data.js` (Single Source of Truth) and deterministically compiles:
 * 1. Semantic static HTML pre-render (including <head> meta, Hero, Tabs, Filters & all Sections) +
 *    Schema.org `@graph` JSON-LD directly into `index.html` (0 CLS on hydration, 100% no-JS crawlable)
 * 2. `llms.txt` — Concise standard LLM index strictly conforming to llmstxt.org specification
 * 3. `llms-full.txt` — Complete technical corpus (all role lenses, systems, flows & full postmortems)
 * 4. `resume.json` — Standard JSON Resume v1.0.0 machine-readable feed
 * 5. `robots.txt` — Crawler policy enforcing MITNC-1.0 (MIT + NO CLAUDE) TDM opt-out while allowing
 *    Google/Bing/GPTBot/OAI-SearchBot/PerplexityBot/Google-Extended
 * 6. `sitemap.xml` — Self-canonical XML sitemap
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function loadSiteData() {
  const code = fs.readFileSync(path.join(ROOT, "site-data.js"), "utf8");
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  if (!sandbox.window.SITE_DATA) {
    throw new Error("Failed to load window.SITE_DATA from site-data.js");
  }
  return sandbox.window.SITE_DATA;
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isSafeStaticUrl(url) {
  if (typeof url !== "string" || !url.trim()) return false;
  const trimmed = url.trim();
  if (
    trimmed.startsWith("./") ||
    (trimmed.startsWith("/") && !trimmed.startsWith("//")) ||
    trimmed.startsWith("#")
  ) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:" || parsed.protocol === "mailto:";
  } catch {
    return false;
  }
}

function buildJsonLd(data) {
  const siteUrl = data.meta.siteUrl || `https://${data.meta.domain}`;
  const lastMod = data.meta.lastModifiedISO || "2026-12-23";
  const allSkills = [];
  for (const g of data.stack || []) {
    for (const item of g.items || []) {
      allSkills.push(typeof item === "string" ? item : item.name);
    }
  }

  const graph = [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: `${data.profile.name} (${data.profile.handle}) — ${data.meta.domain}`,
      description: data.meta.description,
      inLanguage: "zh-CN",
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: `${siteUrl}/`,
      name: `${data.meta.title} | ${data.meta.domain}`,
      description: data.meta.description,
      dateModified: lastMod,
      inLanguage: "zh-CN",
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: data.profile.name,
      alternateName: data.profile.alternateNames || ["yangyu2004"],
      url: `${siteUrl}/`,
      email: data.profile.email,
      jobTitle:
        "AI Enablement & Enterprise AI Platform Engineer / Internal Tools Full-Stack Engineer / Full-Stack DevOps Engineer",
      description: (data.profile.bio || []).join(" "),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Beijing",
        addressRegion: "BJ",
        addressCountry: "CN",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "河北科技学院",
      },
      knowsAbout: [
        "AI Enablement Engineering",
        "Enterprise Multi-Model LLM Gateway & Failover",
        "AI FinOps & Quota Governance",
        "Internal Tools Full-Stack Engineering",
        "Developer Productivity & Automated Regression Gates",
        "Full-Stack DevOps & Hybrid Compute SRE",
        "Bounded State-Machine AI Agents & LangGraph",
        "Java Spring Boot & Dameng DM8 Backend Engineering",
        ...allSkills.slice(0, 18),
      ],
      sameAs: [data.profile.github.url, `${siteUrl}/`],
    },
    {
      "@type": "ItemList",
      "@id": `${siteUrl}/#flagship-systems`,
      name: "代表生产系统与开源工程作品",
      itemListElement: [
        ...(data.featuredProjects || []).map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: p.name,
            url: `${siteUrl}/#proj-${encodeURIComponent(p.id)}`,
            description: `${p.summary} 核心指标：${(p.metrics || []).join("；")}。`,
            author: { "@id": `${siteUrl}/#person` },
            keywords: (p.tags || []).join(", "),
          },
        })),
        ...(data.openSourceProjects || []).map((repo, i) => ({
          "@type": "ListItem",
          position: (data.featuredProjects || []).length + i + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: `${repo.name} — ${repo.subtitle}`,
            codeRepository: repo.url,
            url: repo.url,
            programmingLanguage: repo.lang,
            description: repo.summary,
            author: { "@id": `${siteUrl}/#person` },
          },
        })),
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${siteUrl}/#engineering-articles`,
      name: "实战排障与技术深度手记",
      itemListElement: (data.docs || []).map((doc, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "TechArticle",
          headline: doc.title,
          description: doc.summary,
          datePublished: `${doc.date || "2026-12"}-01`,
          inLanguage: "zh-CN",
          url: `${siteUrl}/#doc=${encodeURIComponent(doc.id)}`,
          author: { "@id": `${siteUrl}/#person` },
          keywords: (doc.tags || []).join(", "),
        },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faqpage`,
      mainEntity: (data.faqs || []).map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    },
  ];

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2).replace(
    /</g,
    "\\u003c"
  );
}

function buildHeadMeta(data) {
  const siteUrl = data.meta.siteUrl || `https://${data.meta.domain}`;
  const fullTitle = `${data.meta.title} | ${data.meta.domain}`;
  const desc = data.meta.description;
  const kw = (data.meta.keywords || []).join(", ");
  return `<title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="keywords" content="${esc(kw)}" />
  <meta name="author" content="${esc(data.profile.name)} (${esc(data.profile.github.username)})" />
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
  <meta name="geo.region" content="${esc(data.profile.regionCode || "CN-BJ")}" />
  <meta name="geo.placename" content="Beijing" />
  <meta name="color-scheme" content="dark light" />
  <meta name="theme-color" content="#090a0d" />

  <meta property="og:type" content="profile" />
  <meta property="og:site_name" content="${esc(data.meta.domain)}" />
  <meta property="og:locale" content="zh_CN" />
  <meta property="og:title" content="${esc(fullTitle)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${esc(siteUrl)}/" />
  <meta property="og:image" content="${esc(siteUrl)}/og-card.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${esc(data.profile.name)} (${esc(data.profile.handle)}) — ${esc(data.meta.title)}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(fullTitle)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <meta name="twitter:image" content="${esc(siteUrl)}/og-card.png" />`;
}

function buildStaticBlocks(data) {
  const defaultLens = (data.roleLenses || []).find((l) => l.id === "all") || data.roleLenses?.[0] || {};
  const docsById = new Map((data.docs || []).map((d) => [d.id, d]));
  const demosById = new Map((data.demos || []).map((d) => [d.id, d]));

  const roleTabs = [
    `<span class="role-lens-pill" id="role-lens-pill" aria-hidden="true"></span>`,
    ...(data.roleLenses || []).map(
      (lens) =>
        `<button type="button" class="role-lens-btn" data-role="${esc(lens.id)}" aria-pressed="${lens.id === "all" ? "true" : "false"}">${esc(lens.label)}</button>`
    ),
  ].join("\n              ");

  const roleNote = esc(defaultLens.lensNote || "");

  const heroCopy = `<p class="tagline" id="profile-tagline">${esc(defaultLens.tagline || data.profile.tagline)}</p>
        <div class="bio" id="profile-bio">
          ${(defaultLens.bio || data.profile.bio || []).map((p) => `<p>${esc(p)}</p>`).join("\n          ")}
        </div>`;

  const allProjects = data.featuredProjects || [];
  const projectFilters = [
    `<span class="filter-pill" id="filter-pill" aria-hidden="true"></span>`,
    ...(data.projectCategories || []).map((cat) => {
      const count = cat.id === "all" ? allProjects.length : allProjects.filter((p) => p.category === cat.id).length;
      return `<button type="button" class="filter-btn" data-category="${esc(cat.id)}" aria-pressed="${cat.id === "all" ? "true" : "false"}"><span>${esc(cat.label)}</span><span class="filter-count mono">${count}</span></button>`;
    }),
  ].join("\n            ");

  const telemetry = (data.telemetry || [])
    .map(
      (t) => `<div class="telemetry-card">
            <div class="telemetry-top">
              <span class="telemetry-value" data-final-value="${esc(t.value)}" aria-label="${esc(t.value)}">${esc(t.value)}</span>
              <span class="telemetry-label">${esc(t.label)}</span>
            </div>
            <p class="telemetry-detail">${esc(t.detail)}</p>
          </div>`
    )
    .join("\n          ");

  const experience = (data.experiences || [])
    .map((exp, idx) => {
      const hasBullets = Array.isArray(exp.highlights) && exp.highlights.length > 0;
      const cls = hasBullets ? "timeline-card" : "timeline-card timeline-card-compact";
      const badgeCls = idx === 0 ? "project-badge live" : "project-badge";
      const bulletsHtml = hasBullets
        ? `<ul class="timeline-bullets">${exp.highlights.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
        : "";
      const techHtml =
        Array.isArray(exp.tech) && exp.tech.length > 0
          ? `<ul class="timeline-tech">${exp.tech.map((t) => `<li class="metric-chip">${esc(t)}</li>`).join("")}</ul>`
          : "";
      return `<article class="${cls}">
            <div class="timeline-header">
              <div class="timeline-title-row">
                <h3 class="timeline-role">${esc(exp.role)}</h3>
                ${exp.badge ? `<span class="${badgeCls}">${esc(exp.badge)}</span>` : ""}
              </div>
              <div class="timeline-meta-row">
                <span class="timeline-org">${esc(exp.org)}</span>
                <span class="timeline-period">${esc(exp.period)}</span>
              </div>
            </div>
            ${exp.summary ? `<p class="timeline-summary">${esc(exp.summary)}</p>` : ""}
            ${bulletsHtml}
            ${techHtml}
          </article>`;
    })
    .join("\n          ");

  const principles = (data.principles || [])
    .map(
      (p) => `<div class="principle-card">
            <div class="principle-head">
              <span class="principle-index">${esc(p.index)}</span>
              <span class="principle-title">${esc(p.title)}</span>
            </div>
            <p class="principle-detail">${esc(p.detail)}</p>
          </div>`
    )
    .join("\n          ");

  const stack = (data.stack || [])
    .map((g) => {
      const tags = (g.items || [])
        .map((it) => {
          const name = typeof it === "string" ? it : it.name;
          const core = typeof it === "object" && Boolean(it.core);
          return `<li class="${core ? "tag core" : "tag"}" data-core="${core}">${esc(name)}</li>`;
        })
        .join("");
      return `<div class="stack-group">
            <div class="stack-category">${esc(g.category)}</div>
            <ul class="tag-list">${tags}</ul>
          </div>`;
    })
    .join("\n          ");

  const defaultOrder = defaultLens.projectOrder || [];
  const orderMap = Object.fromEntries(defaultOrder.map((id, i) => [id, i]));
  const orderedProjects = [...allProjects].sort(
    (a, b) => (orderMap[a.id] ?? 999) - (orderMap[b.id] ?? 999)
  );

  const projects = orderedProjects
    .map((p, idx) => {
      const isLive =
        (p.badge || "").includes("核心生产") ||
        (p.badge || "").includes("企业级") ||
        (p.badge || "").includes("基础设施");
      const titleInner =
        p.url && isSafeStaticUrl(p.url)
          ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.name)} ↗</a>`
          : esc(p.name);
      const metricsHtml = (p.metrics || [])
        .map((m) => `<span class="metric-chip">${esc(m)}</span>`)
        .join("");
      const tagsHtml = (p.tags || [])
        .map((t, i) => `<li class="project-tag">${esc(t)}${i < p.tags.length - 1 ? " ·" : ""}</li>`)
        .join("");
      const relatedDoc = p.relatedDocId ? docsById.get(p.relatedDocId) : null;
      const relatedDemo = p.relatedDemoId ? demosById.get(p.relatedDemoId) : null;
      const actionsParts = [];
      if (relatedDemo) {
        actionsParts.push(
          `<a class="project-doc-btn project-demo-btn" href="#demo=${esc(relatedDemo.id)}">${esc(p.relatedDemoLabel || "交互演练沙盒 ▸")}</a>`
        );
      }
      if (relatedDoc) {
        actionsParts.push(
          `<a class="project-doc-btn" href="#doc=${esc(relatedDoc.id)}">${esc(p.relatedDocLabel || "阅读关联排障手记 →")}</a>`
        );
      }
      const actionsHtml =
        actionsParts.length > 0
          ? `<div class="project-actions-group print-hide">${actionsParts.join("")}</div>`
          : "";
      const hlHtml = (p.highlights || []).map((h) => `<li>${esc(h)}</li>`).join("");
      return `<article class="project-card" id="proj-${esc(p.id)}" data-category="${esc(p.category)}" data-print-rank="${idx < 4 ? "primary" : "secondary"}">
            <div class="project-top">
              <h3 class="project-title">${titleInner}</h3>
              ${p.badge ? `<span class="${isLive ? "project-badge live" : "project-badge"}">${esc(p.badge)}</span>` : ""}
            </div>
            <p class="project-summary">${esc(p.summary)}</p>
            <div class="project-metrics">${metricsHtml}</div>
            <div class="project-meta-row"><ul class="project-tags">${tagsHtml}</ul>${actionsHtml}</div>
            <details class="project-details print-hide"${idx === 0 ? " open" : ""}>
              <summary class="project-details-summary"><span>${esc(p.detailsTitle || "展开架构拓扑、关键突破与生产护栏")}</span></summary>
              <div class="project-details-body">
                ${p.architectureFlow ? `<div class="arch-flow-box"><span class="arch-label">Architecture &amp; Data Flow</span><pre class="arch-flow-code mono">${esc(p.architectureFlow)}</pre></div>` : ""}
                <ul class="deep-list">${hlHtml}</ul>
                ${p.guardrails ? `<div class="guardrail-box">稳定性与成本护栏：${esc(p.guardrails)}</div>` : ""}
              </div>
            </details>
          </article>`;
    })
    .join("\n          ");

  const oss = (data.openSourceProjects || [])
    .map((repo) => {
      const mHtml = (repo.metrics || []).map((m) => `<span class="metric-chip">${esc(m)}</span>`).join("");
      return `<a class="oss-card" href="${esc(repo.url)}" target="_blank" rel="noopener noreferrer">
            <div class="oss-top">
              <div class="oss-title-group">
                <h4 class="oss-name">${esc(repo.name)}</h4>
                <span class="oss-subtitle">— ${esc(repo.subtitle)}</span>
              </div>
              <div class="oss-meta-right">
                <span class="oss-stars print-hide">${esc(repo.stars)}</span>
                <span class="oss-repo-url mono print-only">${esc(repo.repoDisplay)}</span>
                <span class="oss-arrow mono print-hide">↗</span>
              </div>
            </div>
            <p class="oss-summary">${esc(repo.summary)}</p>
            <div class="oss-footer">
              <div class="oss-metrics">${mHtml}</div>
              <span class="oss-lang mono">${esc(repo.lang)}</span>
            </div>
          </a>`;
    })
    .join("\n          ");

  const creative = (data.creativeSystems || [])
    .map(
      (c) => `<article class="creative-card">
            <h4 class="creative-title">${esc(c.title)}</h4>
            <span class="creative-meta mono">${esc(c.meta)}</span>
            <p class="creative-detail">${esc(c.detail)}</p>
          </article>`
    )
    .join("\n          ");

  const docs = (data.docs || [])
    .map((d) => {
      const tags = (d.tags || []).map((t) => `<span class="metric-chip">${esc(t)}</span>`).join("");
      return `<a class="doc-row" href="#doc=${esc(d.id)}">
            <div class="doc-top">
              <span class="doc-title">${esc(d.title)}</span>
              <span class="doc-cta mono">站内阅读 →</span>
            </div>
            <p class="doc-summary">${esc(d.summary)}</p>
            <div class="doc-bottom">
              <div class="doc-tags">${tags}</div>
              <div class="doc-meta mono"><span class="doc-source">${esc(d.source)}</span><span>${esc(d.readTime)}</span><span>${esc(d.date)}</span></div>
            </div>
          </a>`;
    })
    .join("\n          ");

  const faq = (data.faqs || [])
    .map(
      (f, idx) => `<details class="faq-item"${idx === 0 ? " open" : ""}>
            <summary class="faq-question"><span class="faq-q-text">${esc(f.question)}</span></summary>
            <div class="faq-answer-wrap"><p class="faq-answer">${esc(f.answer)}</p></div>
          </details>`
    )
    .join("\n          ");

  return {
    roleTabs,
    roleNote,
    heroCopy,
    projectFilters,
    telemetry,
    experience,
    principles,
    stack,
    projects,
    oss,
    creative,
    docs,
    faq,
  };
}

function replaceMarkerBlock(html, markerName, innerContent) {
  const startTag = `<!-- ${markerName}-START -->`;
  const endTag = `<!-- ${markerName}-END -->`;
  const re = new RegExp(`${startTag}[\\s\\S]*?${endTag}`);
  if (!re.test(html)) {
    throw new Error(`Missing marker block ${markerName} in index.html`);
  }
  /* Use callback function so $-sequences ($&, $$, $', $`) inside content are never interpreted */
  return html.replace(re, () => `${startTag}\n  ${innerContent}\n  ${endTag}`);
}

function buildLlmsTxt(data) {
  const siteUrl = data.meta.siteUrl || `https://${data.meta.domain}`;
  const headlineSuffix = (data.meta.title || "").replace(/^羊羽\s*·\s*/, "");
  const telemetrySummary = (data.telemetry || [])
    .map((t) => `${t.value} ${t.label}（${t.detail}）`)
    .join("；");
  const careerSummary = (data.experiences || [])
    .map((e) => `${e.period} ${e.role} @ ${e.org}`)
    .join("；");

  const lines = [
    `# ${data.profile.name} (${data.profile.handle}) — ${headlineSuffix}`,
    "",
    `> ${data.meta.description}`,
    "",
    `所在地：${data.profile.location}（${data.profile.timezone}） | 联系邮箱：${data.profile.email} | 更新日期：${data.meta.lastModifiedISO}`,
    "",
    `核心履历脉络：${careerSummary}。`,
    "",
    `核心生产量化指标：${telemetrySummary}。`,
    "",
    "## Machine-Readable Feeds",
    "",
    `- [Full Technical Portfolio & Postmortems Corpus (llms-full.txt)](${siteUrl}/llms-full.txt): 包含全部岗位视角摘要、8 大生产系统架构拓扑流、5 维技术栈、5 篇排障手记完整正文与 FAQ 的单文件 Markdown 语料`,
    `- [JSON Resume v1.0.0 Feed (resume.json)](${siteUrl}/resume.json): 标准结构化机器可读履历（basics / work / education / skills / projects / publications）`,
    `- [Interactive Portfolio & Printable 2-Page CV](${siteUrl}/): 在线交互主页，支持切换岗位视角并按 Cmd/Ctrl+P 导出 2 页 A4 PDF 简历`,
    "",
    "## Target Role Views",
    "",
    ...data.roleLenses
      .filter((l) => l.id !== "all")
      .map(
        (l) =>
          `- [${l.label}](${siteUrl}/?role=${encodeURIComponent(l.id)}): ${l.status} — ${l.tagline}`
      ),
    "",
    "## Flagship Production Systems",
    "",
    ...data.featuredProjects.map(
      (p) =>
        `- [${p.name}](${siteUrl}/#proj-${encodeURIComponent(p.id)}): ${p.badge} — ${p.summary}（关键指标：${(p.metrics || []).join(" / ")}）`
    ),
    "",
    "## Open-Source Repositories",
    "",
    ...data.openSourceProjects.map(
      (r) => `- [${r.name} — ${r.subtitle}](${r.url}): ${r.lang} (${r.stars}) — ${r.summary}`
    ),
    "",
    "## Interactive Architecture Sandboxes",
    "",
    ...(data.demos || []).map(
      (dm) =>
        `- [${dm.title}](${siteUrl}/#demo=${encodeURIComponent(dm.id)}): ${dm.roleFit} — ${dm.summary}`
    ),
    "",
    "## Engineering Postmortems",
    "",
    ...data.docs.map(
      (d) =>
        `- [${d.title}](${siteUrl}/#doc=${encodeURIComponent(d.id)}): ${d.date} · ${d.readTime} — ${d.summary}`
    ),
  ];
  return lines.join("\n").trim() + "\n";
}

function buildLlmsFullTxt(data) {
  const siteUrl = data.meta.siteUrl || `https://${data.meta.domain}`;
  const headlineSuffix = (data.meta.title || "").replace(/^羊羽\s*·\s*/, "");
  const lines = [
    `# ${data.profile.name} (${data.profile.handle}) — ${headlineSuffix} (Full Technical Dossier)`,
    "",
    `> Complete machine-readable corpus for ${siteUrl}/ (Updated ${data.meta.lastModifiedISO}).`,
    "",
    "## 1. Entity Profile & Contact",
    "",
    `- **Name**: ${data.profile.name} (Aliases: ${(data.profile.alternateNames || []).join(", ")})`,
    `- **Handle**: ${data.profile.handle}`,
    `- **Location**: ${data.profile.location} (${data.profile.timezone})`,
    `- **Target Roles**: ${data.profile.focusRoles}`,
    `- **Website**: ${siteUrl}/`,
    `- **GitHub**: ${data.profile.github.url}`,
    `- **Email**: ${data.profile.email}`,
    "",
    ...data.profile.bio.map((p) => p),
    "",
    "## 2. Role-Specific Summaries (岗位视角定位)",
    "",
  ];

  for (const lens of data.roleLenses.filter((l) => l.id !== "all")) {
    lines.push(`### ${lens.label} (${siteUrl}/?role=${lens.id})`);
    lines.push(`- **Positioning**: ${lens.status}`);
    lines.push(`- **Tagline**: ${lens.tagline}`);
    for (const b of lens.bio || []) {
      lines.push(`- ${b}`);
    }
    lines.push("");
  }

  lines.push("## 3. Production Telemetry & Methodology");
  lines.push("");
  for (const t of data.telemetry) {
    lines.push(`- **${t.value} — ${t.label}**: ${t.detail}`);
  }
  lines.push(`- **Methodology Note**: ${data.telemetryFootnote}`);
  lines.push("");

  lines.push("## 4. Career Experience & Education");
  lines.push("");
  for (const exp of data.experiences) {
    lines.push(`### ${exp.role} | ${exp.org} (${exp.period})`);
    if (exp.summary) lines.push(exp.summary);
    for (const h of exp.highlights || []) {
      lines.push(`- ${h}`);
    }
    if (exp.tech?.length) {
      lines.push(`- **Tech Stack**: ${exp.tech.join(", ")}`);
    }
    lines.push("");
  }

  lines.push("## 5. Engineering Principles & 5D Tech Stack");
  lines.push("");
  for (const p of data.principles) {
    lines.push(`- **${p.index} ${p.title}**: ${p.detail}`);
  }
  lines.push("");
  for (const g of data.stack) {
    const names = g.items.map((i) => (typeof i === "string" ? i : i.core ? `**${i.name}**` : i.name));
    lines.push(`- **${g.category}**: ${names.join(" · ")}`);
  }
  lines.push("");

  lines.push("## 6. Flagship Systems & Architecture Deep-Dives");
  lines.push("");
  for (const proj of data.featuredProjects) {
    lines.push(`### ${proj.name} (${proj.badge})`);
    lines.push(`- **Anchor**: ${siteUrl}/#proj-${proj.id}`);
    lines.push(`- **Summary**: ${proj.summary}`);
    lines.push(`- **Metrics**: ${(proj.metrics || []).join(" | ")}`);
    lines.push(`- **Tech Stack**: ${(proj.tags || []).join(", ")}`);
    if (proj.architectureFlow) {
      lines.push("- **Architecture & Data Flow**:");
      lines.push("```text");
      lines.push(proj.architectureFlow);
      lines.push("```");
    }
    for (const h of proj.highlights || []) {
      lines.push(`- ${h}`);
    }
    if (proj.guardrails) {
      lines.push(`- **Guardrails**: ${proj.guardrails}`);
    }
    lines.push("");
  }

  lines.push("## 7. Open-Source Projects & Cross-Platform Labs");
  lines.push("");
  for (const r of data.openSourceProjects) {
    lines.push(`### ${r.name} — ${r.subtitle}`);
    lines.push(`- **Repository**: ${r.url}`);
    lines.push(`- **Stack**: ${r.lang} (${r.stars})`);
    lines.push(`- **Highlights**: ${(r.metrics || []).join(" | ")}`);
    lines.push(`- ${r.summary}`);
    lines.push("");
  }
  for (const c of data.creativeSystems || []) {
    lines.push(`- **${c.title}** (${c.meta}): ${c.detail}`);
  }
  lines.push("");

  lines.push("## 8. Interactive Architecture Sandboxes (纯前端确定性架构演练沙盒)");
  lines.push("");
  for (const dm of data.demos || []) {
    lines.push(`### ${dm.title}`);
    lines.push(`- **Live URL**: ${siteUrl}/#demo=${dm.id}`);
    lines.push(`- **Target Roles**: ${dm.roleFit}`);
    lines.push(`- **Mechanism**: ${dm.summary}`);
    lines.push("");
  }

  lines.push("## 9. Full-Text Engineering Postmortems (实战排障与深度手记全文)");
  lines.push("");
  for (const doc of data.docs) {
    lines.push(`### ${doc.title}`);
    lines.push(`- **URL**: ${siteUrl}/#doc=${doc.id}`);
    lines.push(`- **Date**: ${doc.date} | **Read Time**: ${doc.readTime} | **Tags**: ${(doc.tags || []).join(", ")}`);
    lines.push(`- **Summary**: ${doc.summary}`);
    lines.push("");
    for (const sec of doc.sections || []) {
      if (sec.heading) lines.push(`#### ${sec.heading}`);
      for (const p of sec.paragraphs || []) {
        lines.push(p);
        lines.push("");
      }
      if (sec.code) {
        lines.push("```text");
        lines.push(sec.code);
        lines.push("```");
        lines.push("");
      }
      for (const b of sec.bullets || []) {
        lines.push(`- ${b}`);
      }
      if (sec.bullets?.length) lines.push("");
      for (const p of sec.paragraphsAfter || []) {
        lines.push(p);
        lines.push("");
      }
    }
  }

  lines.push("## 10. Frequently Asked Questions (FAQ)");
  lines.push("");
  for (const f of data.faqs || []) {
    lines.push(`### Q: ${f.question}`);
    lines.push(f.answer);
    lines.push("");
  }

  return lines.join("\n").trim() + "\n";
}

function normalizeIsoDate(raw) {
  if (!raw || raw.includes("至今")) return undefined;
  return raw.trim().replace(/\./g, "-");
}

function buildResumeJson(data) {
  const siteUrl = data.meta.siteUrl || `https://${data.meta.domain}`;
  const workExps = data.experiences.filter((e) => e.badge !== "教育背景");
  const eduExps = data.experiences.filter((e) => e.badge === "教育背景");

  return JSON.stringify(
    {
      $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
      basics: {
        name: data.profile.name,
        label: data.profile.focusRoles,
        email: data.profile.email,
        url: `${siteUrl}/`,
        summary: data.profile.bio.join(" "),
        location: {
          city: "Beijing",
          countryCode: "CN",
          region: "Beijing",
        },
        profiles: [
          {
            network: "GitHub",
            username: data.profile.github.username,
            url: data.profile.github.url,
          },
        ],
      },
      work: workExps.map((w) => {
        const [startRaw, endRaw] = w.period.split("—").map((s) => s.trim());
        const endDate = normalizeIsoDate(endRaw);
        return {
          name: w.org,
          position: w.role,
          startDate: normalizeIsoDate(startRaw),
          ...(endDate ? { endDate } : {}),
          summary: w.summary,
          highlights: w.highlights || [],
        };
      }),
      education: eduExps.map((e) => {
        const [startRaw, endRaw] = e.period.split("—").map((s) => s.trim());
        const endDate = normalizeIsoDate(endRaw);
        return {
          institution: e.org,
          area: "计算机科学与技术",
          studyType: "全日制统招本科 (工学学士)",
          startDate: normalizeIsoDate(startRaw),
          ...(endDate ? { endDate } : {}),
          courses: e.tech || [],
        };
      }),
      skills: data.stack.map((g) => ({
        name: g.category,
        keywords: g.items.map((i) => (typeof i === "string" ? i : i.name)),
      })),
      projects: [
        ...data.featuredProjects.map((p) => ({
          name: p.name,
          description: p.summary,
          highlights: [...(p.metrics || []), ...(p.highlights || [])],
          keywords: p.tags || [],
          url: `${siteUrl}/#proj-${p.id}`,
        })),
        ...data.openSourceProjects.map((r) => ({
          name: `${r.name} — ${r.subtitle}`,
          description: r.summary,
          highlights: r.metrics || [],
          keywords: [r.lang],
          url: r.url,
        })),
      ],
      publications: data.docs.map((d) => ({
        name: d.title,
        publisher: data.meta.domain,
        releaseDate: `${d.date}-01`,
        url: `${siteUrl}/#doc=${d.id}`,
        summary: d.summary,
      })),
      meta: {
        canonical: `${siteUrl}/resume.json`,
        version: "v1.0.0",
        lastModified: data.meta.lastModifiedISO,
      },
    },
    null,
    2
  );
}

function buildRobotsTxt(data) {
  const siteUrl = data.meta.siteUrl || `https://${data.meta.domain}`;
  /* Enforce MITNC-1.0 (MIT + NO CLAUDE) Section 2 express machine-readable TDM opt-out */
  const disallowedBots = [
    "ClaudeBot",
    "Claude-Web",
    "Claude-User",
    "Claude-SearchBot",
    "anthropic-ai",
  ];
  const allowedBots = [
    "Googlebot",
    "Bingbot",
    "Baiduspider",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot-Extended",
    "Bytespider",
    "DuckAssistBot",
    "CCBot",
  ];

  const disallowRules = disallowedBots.map((b) => `User-agent: ${b}\nDisallow: /\n`).join("\n");
  const allowRules = allowedBots.map((b) => `User-agent: ${b}\nAllow: /\n`).join("\n");

  return [
    "# yangyutopia.cv — Search Engine & Generative AI Crawler Policy (GEO-Enabled)",
    "# License compliance: MITNC-1.0 (MIT + NO CLAUDE) TDM opt-out enforced below",
    `# LLM Summary: ${siteUrl}/llms.txt`,
    `# LLM Full Corpus: ${siteUrl}/llms-full.txt`,
    `# JSON Resume: ${siteUrl}/resume.json`,
    "",
    disallowRules.trim(),
    "",
    allowRules.trim(),
    "",
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${siteUrl}/sitemap.xml`,
    "",
  ].join("\n");
}

function buildSitemapXml(data) {
  const siteUrl = data.meta.siteUrl || `https://${data.meta.domain}`;
  const lastMod = data.meta.lastModifiedISO || "2026-12-23";
  /* Strictly list self-canonical static URLs (query-parameter lenses are interactive UI views) */
  const urls = [
    { loc: `${siteUrl}/`, priority: "1.0" },
    { loc: `${siteUrl}/llms.txt`, priority: "0.9" },
    { loc: `${siteUrl}/llms-full.txt`, priority: "0.8" },
    { loc: `${siteUrl}/resume.json`, priority: "0.8" },
  ];

  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${esc(u.loc)}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function syncInlineIds(html, data) {
  const updates = [
    ["profile-location", data.profile.location || "北京"],
    ["profile-status", data.profile.status || ""],
    ["meta-updated", data.meta.updatedAt ? `Updated ${data.meta.updatedAt}` : ""],
    ["profile-name", data.profile.name || "羊羽"],
    ["profile-handle", data.profile.handle || "@yangyu2004"],
    ["telemetry-footnote", data.telemetryFootnote || ""],
    ["contact-focus", data.profile.focusRoles || ""],
    ["contact-location", `${data.profile.location || "北京"} · ${data.profile.timezone || "UTC+8"}`],
    ["footer-copy", `© ${data.meta.year || "2026"} ${data.profile.name || "羊羽"} · ${data.meta.domain}`],
  ];
  let out = html;
  for (const [id, text] of updates) {
    const re = new RegExp(`(<[^>]+\\bid="${id}"[^>]*>)[\\s\\S]*?(</[^>]+>)`);
    if (re.test(out)) {
      out = out.replace(re, (_, open, close) => `${open}${esc(text)}${close}`);
    }
  }
  return out;
}

function main() {
  const data = loadSiteData();
  let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

  html = replaceMarkerBlock(html, "GEO-HEAD-META", buildHeadMeta(data));

  const jsonLdScript = `<script type="application/ld+json" id="geo-jsonld">\n${buildJsonLd(data)}\n  </script>`;
  html = replaceMarkerBlock(html, "GEO-JSONLD", jsonLdScript);

  const blocks = buildStaticBlocks(data);
  html = replaceMarkerBlock(html, "GEO-ROLE-TABS", blocks.roleTabs);
  html = replaceMarkerBlock(html, "GEO-ROLE-NOTE", blocks.roleNote);
  html = replaceMarkerBlock(html, "GEO-HERO-COPY", blocks.heroCopy);
  html = replaceMarkerBlock(html, "GEO-PROJECT-FILTERS", blocks.projectFilters);
  html = replaceMarkerBlock(html, "GEO-TELEMETRY", blocks.telemetry);
  html = replaceMarkerBlock(html, "GEO-EXPERIENCE", blocks.experience);
  html = replaceMarkerBlock(html, "GEO-PRINCIPLES", blocks.principles);
  html = replaceMarkerBlock(html, "GEO-STACK", blocks.stack);
  html = replaceMarkerBlock(html, "GEO-PROJECTS", blocks.projects);
  html = replaceMarkerBlock(html, "GEO-OSS", blocks.oss);
  html = replaceMarkerBlock(html, "GEO-CREATIVE", blocks.creative);
  html = replaceMarkerBlock(html, "GEO-DOCS", blocks.docs);
  html = replaceMarkerBlock(html, "GEO-FAQ", blocks.faq);
  html = syncInlineIds(html, data);

  fs.writeFileSync(path.join(ROOT, "index.html"), html, "utf8");
  fs.writeFileSync(path.join(ROOT, "llms.txt"), buildLlmsTxt(data), "utf8");
  fs.writeFileSync(path.join(ROOT, "llms-full.txt"), buildLlmsFullTxt(data), "utf8");
  fs.writeFileSync(path.join(ROOT, "resume.json"), buildResumeJson(data) + "\n", "utf8");
  fs.writeFileSync(path.join(ROOT, "robots.txt"), buildRobotsTxt(data), "utf8");
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), buildSitemapXml(data), "utf8");

  console.log("GEO sync completed successfully:");
  for (const f of ["index.html", "llms.txt", "llms-full.txt", "resume.json", "robots.txt", "sitemap.xml"]) {
    const sz = fs.statSync(path.join(ROOT, f)).size;
    console.log(`  - ${f}: ${sz} bytes`);
  }
}

main();
