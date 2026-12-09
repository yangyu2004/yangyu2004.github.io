(function () {
  "use strict";

  var data = window.SITE_DATA;
  if (!data) return;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function renderProfile() {
    var p = data.profile;
    var m = data.meta;

    document.title = m.title + " | " + m.domain;
    var brand = document.getElementById("brand-domain");
    if (brand) brand.textContent = m.domain;

    var map = {
      "profile-location": p.location,
      "profile-status": p.status,
      "profile-name": p.name,
      "profile-handle": p.handle,
      "profile-tagline": p.tagline,
      "hero-email-text": p.email,
      "contact-email": p.email,
      "contact-location": p.location + " · UTC+8",
      "footer-copy": "© " + m.year + " " + p.name + " · " + m.domain,
    };

    Object.keys(map).forEach(function (id) {
      var node = document.getElementById(id);
      if (node) node.textContent = map[id];
    });

    var bioWrap = document.getElementById("profile-bio");
    if (bioWrap && Array.isArray(p.bio)) {
      bioWrap.textContent = "";
      p.bio.forEach(function (paragraph) {
        bioWrap.appendChild(el("p", "", paragraph));
      });
    }

    var ghHero = document.getElementById("hero-github");
    if (ghHero) ghHero.href = p.github.url;

    var ghContact = document.getElementById("contact-github");
    if (ghContact) {
      ghContact.href = p.github.url;
      ghContact.textContent = "github.com/" + p.github.username + " ↗";
    }

    var mailHero = document.getElementById("hero-mailto");
    if (mailHero) mailHero.href = "mailto:" + p.email;

    var mailContact = document.getElementById("contact-email");
    if (mailContact) mailContact.href = "mailto:" + p.email;
  }

  function renderStack() {
    var container = document.getElementById("stack-list");
    if (!container || !Array.isArray(data.stack)) return;
    container.textContent = "";

    data.stack.forEach(function (group) {
      var row = el("div", "stack-group");
      row.appendChild(el("div", "stack-category", group.category));

      var ul = el("ul", "tag-list");
      group.items.forEach(function (item) {
        ul.appendChild(el("li", "tag", item));
      });

      row.appendChild(ul);
      container.appendChild(row);
    });
  }

  function renderFeaturedProjects() {
    var container = document.getElementById("featured-project-list");
    var list = data.featuredProjects || data.projects || [];
    if (!container || !Array.isArray(list)) return;
    container.textContent = "";

    list.forEach(function (proj) {
      var card = el("article", "project-card");

      var top = el("div", "project-top");
      var h4 = el("h4", "project-title");
      if (proj.url) {
        var link = el("a", "", proj.name + " ↗");
        link.href = proj.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        h4.appendChild(link);
      } else {
        h4.textContent = proj.name;
      }
      top.appendChild(h4);

      if (proj.badge) {
        var badgeClass =
          proj.badge === "开源" || proj.badge === "自建上线"
            ? "project-badge live"
            : "project-badge";
        top.appendChild(el("span", badgeClass, proj.badge));
      }
      card.appendChild(top);

      card.appendChild(el("p", "project-summary", proj.summary));

      if (Array.isArray(proj.metrics) && proj.metrics.length > 0) {
        var metricsWrap = el("div", "project-metrics");
        proj.metrics.forEach(function (metric) {
          metricsWrap.appendChild(el("span", "metric-chip", metric));
        });
        card.appendChild(metricsWrap);
      }

      if (Array.isArray(proj.tags) && proj.tags.length > 0) {
        var ul = el("ul", "project-tags");
        proj.tags.forEach(function (tag, idx) {
          var suffix = idx < proj.tags.length - 1 ? " ·" : "";
          ul.appendChild(el("li", "project-tag", tag + suffix));
        });
        card.appendChild(ul);
      }

      container.appendChild(card);
    });
  }

  function renderOpenSourceProjects() {
    var container = document.getElementById("oss-project-grid");
    var list = data.openSourceProjects || [];
    if (!container || !Array.isArray(list)) return;
    container.textContent = "";

    list.forEach(function (repo) {
      var card = el("a", "oss-card");
      card.href = repo.url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      var body = el("div", "");
      var top = el("div", "oss-top");
      top.appendChild(el("h4", "oss-name", repo.name));
      top.appendChild(el("span", "oss-arrow mono", "↗"));
      body.appendChild(top);
      body.appendChild(el("p", "oss-summary", repo.summary));
      card.appendChild(body);

      if (repo.lang) {
        card.appendChild(el("span", "oss-lang mono", repo.lang));
      }

      container.appendChild(card);
    });
  }

  function renderDocs() {
    var section = document.getElementById("docs");
    var navDocs = document.getElementById("nav-docs");
    var container = document.getElementById("docs-list");
    var list = Array.isArray(data.docs)
      ? data.docs.filter(function (d) {
          return d && d.title && d.url;
        })
      : [];

    if (!container || !section) return;
    container.textContent = "";

    if (list.length === 0) {
      // 无已发布文档时展示简洁说明，方便随时在 site-data.js 填入 Google Docs / 飞书公开链接
      container.appendChild(
        el(
          "p",
          "docs-empty",
          "技术笔记与长文整理中，即将上线（支持 Google Docs / 飞书公开文档与站内阅读）。"
        )
      );
      if (navDocs) navDocs.classList.remove("section-hidden");
      return;
    }

    list.forEach(function (doc) {
      var row = el("a", "doc-row");
      row.href = doc.url;
      row.target = "_blank";
      row.rel = "noopener noreferrer";

      var top = el("div", "doc-top");
      top.appendChild(el("span", "doc-title", doc.title + " ↗"));

      var meta = el("div", "doc-meta mono");
      if (doc.source) meta.appendChild(el("span", "doc-source", doc.source));
      if (doc.note) meta.appendChild(el("span", "", doc.note));
      if (doc.date) meta.appendChild(el("span", "", doc.date));
      top.appendChild(meta);
      row.appendChild(top);

      if (doc.summary) {
        row.appendChild(el("p", "doc-summary", doc.summary));
      }
      container.appendChild(row);
    });
  }

  function renderInterests() {
    var container = document.getElementById("interest-grid");
    if (!container || !Array.isArray(data.interests)) return;
    container.textContent = "";

    data.interests.forEach(function (item) {
      var box = el("div", "interest-item");
      box.appendChild(el("h3", "interest-title", item.title));
      box.appendChild(el("p", "interest-detail", item.detail));
      container.appendChild(box);
    });
  }

  var toastTimer = null;
  function showToast(msg) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2000);
  }

  function copyEmail() {
    var email = data.profile.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(function () {
          showToast("已复制邮箱：" + email);
        })
        .catch(function () {
          fallbackCopy(email);
        });
    } else {
      fallbackCopy(email);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("已复制邮箱：" + text);
    } catch (_) {
      showToast("请手动复制：" + text);
    }
    document.body.removeChild(ta);
  }

  function initControls() {
    var btnTheme = document.getElementById("btn-theme");
    if (btnTheme) {
      btnTheme.addEventListener("click", function () {
        var root = document.documentElement;
        var current = root.getAttribute("data-theme") || "dark";
        var next = current === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try {
          localStorage.setItem("yangyutopia-theme", next);
        } catch (_) {}
        var metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
          metaTheme.setAttribute("content", next === "dark" ? "#0a0b0d" : "#fafafa");
        }
      });
    }

    var btnPrint = document.getElementById("btn-print");
    if (btnPrint) {
      btnPrint.addEventListener("click", function () {
        window.print();
      });
    }

    var copyIds = ["btn-copy-email", "btn-copy-email-footer"];
    copyIds.forEach(function (id) {
      var btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", copyEmail);
    });
  }

  renderProfile();
  renderStack();
  renderFeaturedProjects();
  renderOpenSourceProjects();
  renderDocs();
  renderInterests();
  initControls();
})();
