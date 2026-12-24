(function () {
  "use strict";

  var data = window.SITE_DATA;
  if (!data) return;

  var activeRoleLens = resolveInitialRoleLens();
  var activeCategory = "all";
  var activeStackFilter = "all";
  var currentDocId = null;
  var prePrintFilterState = null;
  var cmdItems = [];
  var filteredCmdItems = [];
  var activeCmdIndex = 0;

  /* Nav gliding pill state */
  var activeNavSection = "";
  var hoveredNavLink = null;

  /* Animation & timer handles */
  var telemetryRafId = 0;
  var themeSwitchRaf1 = 0;
  var themeSwitchRaf2 = 0;
  var themeVtSeq = 0;
  var pillReadySeq = 0;
  var copyMorphTimers = typeof WeakMap === "function" ? new WeakMap() : null;
  var supportsDisplayTransitionCache;
  var detailsAnimMap = typeof WeakMap === "function" ? new WeakMap() : null;
  var dialogCloseSeqMap = typeof WeakMap === "function" ? new WeakMap() : null;
  var dialogCloseSeqCounter = 0;

  var reducedMotionQuery =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

  function prefersReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  function isPrintMode() {
    return Boolean(
      typeof window.matchMedia === "function" && window.matchMedia("print").matches
    );
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function isSafeUrl(url) {
    if (typeof url !== "string" || !url.trim()) return false;
    var trimmed = url.trim();
    if (
      trimmed.indexOf("./") === 0 ||
      (trimmed.indexOf("/") === 0 && trimmed.indexOf("//") !== 0) ||
      trimmed.indexOf("#") === 0
    ) {
      return true;
    }
    try {
      var parsed = new URL(trimmed, window.location.origin);
      return (
        parsed.protocol === "https:" ||
        parsed.protocol === "http:" ||
        parsed.protocol === "mailto:"
      );
    } catch (_) {
      return false;
    }
  }

  function findRoleLensById(roleId) {
    var lenses = Array.isArray(data.roleLenses) ? data.roleLenses : [];
    for (var i = 0; i < lenses.length; i++) {
      if (lenses[i] && lenses[i].id === roleId) return lenses[i];
    }
    return null;
  }

  function normalizeRoleId(rawRole) {
    var normalized = (rawRole || "").trim().toLowerCase();
    if (!normalized) return "";
    if (findRoleLensById(normalized)) return normalized;
    var aliases = data.roleLensAliases || {};
    if (Object.prototype.hasOwnProperty.call(aliases, normalized)) {
      var target = aliases[normalized];
      if (findRoleLensById(target)) return target;
    }
    return "";
  }

  function resolveInitialRoleLens() {
    try {
      var params = new URLSearchParams(window.location.search || "");
      var allRoles = params.getAll("role");
      var rawRole = (params.get("role") || "").trim();
      var mapped = normalizeRoleId(rawRole);
      var resolved = mapped || "all";

      var needsCleanup =
        (resolved === "all" && allRoles.length > 0) ||
        (resolved !== "all" && (allRoles.length > 1 || rawRole !== resolved));

      if (needsCleanup) {
        params.delete("role");
        if (resolved !== "all") {
          params.set("role", resolved);
        }
        var qs = params.toString();
        var cleanedUrl =
          window.location.pathname +
          (qs ? "?" + qs : "") +
          (window.location.hash || "");
        history.replaceState(null, "", cleanedUrl);
      }
      return resolved;
    } catch (_) {}
    return "all";
  }

  function getActiveRoleLensObject() {
    return findRoleLensById(activeRoleLens) || findRoleLensById("all") || null;
  }

  /* Scroll a child tab/link horizontally inside an overflow-x scroller without vertical page jump */
  function scrollChildHorizontallyIntoView(scroller, child, animate) {
    if (!scroller || !child) return;
    if (scroller.scrollWidth <= scroller.clientWidth + 2) return;
    var pad = 16;
    var cLeft = child.offsetLeft;
    var cRight = cLeft + child.offsetWidth;
    var viewLeft = scroller.scrollLeft;
    var viewRight = viewLeft + scroller.clientWidth;
    var targetLeft = null;

    if (cLeft - pad < viewLeft) {
      targetLeft = Math.max(0, cLeft - pad);
    } else if (cRight + pad > viewRight) {
      targetLeft = Math.min(
        scroller.scrollWidth - scroller.clientWidth,
        cRight - scroller.clientWidth + pad
      );
    }

    if (targetLeft !== null && typeof scroller.scrollTo === "function") {
      scroller.scrollTo({
        left: targetLeft,
        behavior: animate && !prefersReducedMotion() ? "smooth" : "auto",
      });
    }
  }

  /* Shared Gliding Pill Engine (untransformed layout box via offsetLeft/offsetTop, zero :active jitter) */
  function getRelativeLayoutBox(target, container) {
    var x = 0;
    var y = 0;
    var node = target;
    while (node && node !== container) {
      x += node.offsetLeft || 0;
      y += node.offsetTop || 0;
      node = node.offsetParent;
    }
    if (node !== container) {
      var cRect = container.getBoundingClientRect();
      var tRect = target.getBoundingClientRect();
      return {
        x: tRect.left - cRect.left + (container.scrollLeft || 0),
        y: tRect.top - cRect.top + (container.scrollTop || 0),
        w: target.offsetWidth || tRect.width || 0,
        h: target.offsetHeight || tRect.height || 0,
      };
    }
    return {
      x: x,
      y: y,
      w: target.offsetWidth || 0,
      h: target.offsetHeight || 0,
    };
  }

  function hideSlidingPill(pill) {
    if (!pill) return;
    pill.classList.remove("is-visible");
  }

  function moveSlidingPill(container, pill, target, animate) {
    if (!container || !pill) return;
    if (!target) {
      hideSlidingPill(pill);
      return;
    }

    var box = getRelativeLayoutBox(target, container);
    if (box.w <= 0 || box.h <= 0) {
      hideSlidingPill(pill);
      return;
    }

    container.classList.add("has-pill");
    var wasVisible = pill.classList.contains("is-visible");
    var shouldAnimate = Boolean(animate && wasVisible && !prefersReducedMotion());

    if (!shouldAnimate) {
      var token = String(++pillReadySeq);
      pill.setAttribute("data-pill-seq", token);
      pill.setAttribute("data-ready", "false");
      pill.style.width = box.w + "px";
      pill.style.height = box.h + "px";
      pill.style.transform = "translate3d(" + box.x + "px, " + box.y + "px, 0)";
      pill.classList.add("is-visible");
      void pill.offsetWidth;
      window.requestAnimationFrame(function () {
        if (pill.getAttribute("data-pill-seq") === token) {
          pill.setAttribute("data-ready", "true");
        }
      });
    } else {
      pill.setAttribute("data-ready", "true");
      pill.style.width = box.w + "px";
      pill.style.height = box.h + "px";
      pill.style.transform = "translate3d(" + box.x + "px, " + box.y + "px, 0)";
      pill.classList.add("is-visible");
    }
  }

  /* Micro-blur entrance trigger with automatic cleanup */
  function triggerSilkyReveal(node, delayMs) {
    if (!node || prefersReducedMotion() || isPrintMode()) return;
    node.classList.remove("is-revealing");
    if (delayMs && delayMs > 0) {
      node.style.setProperty("--reveal-delay", delayMs + "ms");
    } else {
      node.style.removeProperty("--reveal-delay");
    }
    void node.offsetWidth;
    node.classList.add("is-revealing");
    var cleanup = function () {
      node.classList.remove("is-revealing");
      node.style.removeProperty("--reveal-delay");
      node.removeEventListener("animationend", cleanup);
    };
    node.addEventListener("animationend", cleanup);
  }

  /* Cross-browser top-layer exit detection (handles Firefox 129+ bug 1882408 & Safari missing overlay) */
  function canTransitionDisplay() {
    if (supportsDisplayTransitionCache !== undefined) return supportsDisplayTransitionCache;
    if (
      !(window.CSS && typeof window.CSS.supports === "function" && window.CSS.supports("transition-behavior", "allow-discrete")) ||
      !document.body
    ) {
      supportsDisplayTransitionCache = false;
      return false;
    }
    var probe = document.createElement("div");
    probe.style.cssText =
      "position:fixed;top:-9999px;pointer-events:none;transition:display 1s allow-discrete !important;display:block;";
    document.body.appendChild(probe);
    void window.getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransitionCache = window.getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransitionCache;
  }

  function supportsTopLayerExit() {
    return Boolean(
      window.CSS &&
        typeof window.CSS.supports === "function" &&
        window.CSS.supports("overlay", "auto") &&
        canTransitionDisplay()
    );
  }

  function invalidateDialogClose(dialog) {
    if (!dialog) return 0;
    var nextSeq = ++dialogCloseSeqCounter;
    if (dialogCloseSeqMap) dialogCloseSeqMap.set(dialog, nextSeq);
    dialog.removeAttribute("data-closing");
    return nextSeq;
  }

  function closeAnimatedDialog(dialog, immediate) {
    if (!dialog || !dialog.open) return;
    if (immediate || prefersReducedMotion() || isPrintMode() || supportsTopLayerExit()) {
      invalidateDialogClose(dialog);
      dialog.close();
      return;
    }
    if (dialog.getAttribute("data-closing") === "true") return;
    var mySeq = ++dialogCloseSeqCounter;
    if (dialogCloseSeqMap) dialogCloseSeqMap.set(dialog, mySeq);
    dialog.setAttribute("data-closing", "true");

    var isCurrent = function () {
      if (dialog.getAttribute("data-closing") !== "true") return false;
      return !dialogCloseSeqMap || dialogCloseSeqMap.get(dialog) === mySeq;
    };

    var finalize = function () {
      if (!isCurrent()) return;
      dialog.removeAttribute("data-closing");
      if (dialog.open) dialog.close();
    };

    var waitAnimations = function (anims) {
      if (!anims || anims.length === 0) {
        finalize();
        return;
      }
      var settled = false;
      var doneOnce = function () {
        if (settled) return;
        settled = true;
        finalize();
      };
      var timer = setTimeout(doneOnce, 320);
      Promise.all(
        anims.map(function (a) {
          return a.finished.catch(function () {});
        })
      ).then(function () {
        clearTimeout(timer);
        doneOnce();
      });
    };

    var animations = typeof dialog.getAnimations === "function" ? dialog.getAnimations({ subtree: false }) : [];
    if (!animations || animations.length === 0) {
      window.requestAnimationFrame(function () {
        if (!isCurrent()) return;
        var nextAnims = typeof dialog.getAnimations === "function" ? dialog.getAnimations({ subtree: false }) : [];
        waitAnimations(nextAnims);
      });
      return;
    }

    waitAnimations(animations);
  }

  function attachDialogCancelExit(dialog) {
    if (!dialog) return;
    dialog.addEventListener("cancel", function (event) {
      if (prefersReducedMotion() || isPrintMode() || supportsTopLayerExit()) return;
      event.preventDefault();
      closeAnimatedDialog(dialog, false);
    });
  }

  /* Animate UI Ripple Button delegate (strictly scoped to designated interactive buttons) */
  var RIPPLE_BUTTON_SELECTOR =
    ".action-pill, .project-demo-btn, .project-doc-btn, .inline-copy, .demo-btn";

  function initButtonRipples() {
    document.addEventListener(
      "pointerdown",
      function (event) {
        if (prefersReducedMotion() || isPrintMode()) return;
        if (typeof event.button === "number" && event.button !== 0) return;
        var target = event.target && event.target.closest ? event.target.closest(RIPPLE_BUTTON_SELECTOR) : null;
        if (!target || target.disabled) return;

        var rect = target.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        var existing = target.querySelectorAll(":scope > .ui-ripple");
        if (existing.length >= 2 && existing[0]) {
          existing[0].remove();
        }

        var localX = typeof event.clientX === "number" ? event.clientX - rect.left : rect.width / 2;
        var localY = typeof event.clientY === "number" ? event.clientY - rect.top : rect.height / 2;
        var dx = Math.max(localX, rect.width - localX);
        var dy = Math.max(localY, rect.height - localY);
        var diameter = Math.ceil(Math.hypot(dx, dy) * 2.15);

        var wave = document.createElement("span");
        wave.className = "ui-ripple";
        wave.setAttribute("aria-hidden", "true");
        wave.style.width = diameter + "px";
        wave.style.height = diameter + "px";
        wave.style.left = localX + "px";
        wave.style.top = localY + "px";
        target.appendChild(wave);

        var cleaned = false;
        var cleanup = function () {
          if (cleaned) return;
          cleaned = true;
          if (wave.parentNode) wave.parentNode.removeChild(wave);
        };
        wave.addEventListener("animationend", cleanup, { once: true });
        wave.addEventListener("animationcancel", cleanup, { once: true });
        setTimeout(cleanup, 620);
      },
      { passive: true }
    );
  }

  function cancelDetailsAnimation(details) {
    if (!details) return;
    details.removeAttribute("data-details-closing");
    if (!detailsAnimMap) return;
    var entry = detailsAnimMap.get(details);
    if (!entry) return;
    detailsAnimMap.delete(details);
    if (entry.anim) {
      try {
        entry.anim.cancel();
      } catch (_) {}
    }
    if (entry.content) {
      entry.content.style.overflow = "";
    }
  }

  /* Smooth <details> height animation fallback for Safari / Firefox lacking interpolate-size */
  function initDetailsAccordionFallback() {
    var hasNativeIntrinsicAnim = Boolean(
      window.CSS &&
        typeof window.CSS.supports === "function" &&
        window.CSS.supports("interpolate-size", "allow-keywords") &&
        window.CSS.supports("selector(::details-content)")
    );
    if (hasNativeIntrinsicAnim) return;

    document.addEventListener("click", function (event) {
      if (prefersReducedMotion() || isPrintMode()) return;
      var summary =
        event.target && event.target.closest
          ? event.target.closest(".faq-item > .faq-question, .project-details > .project-details-summary")
          : null;
      if (!summary) return;
      var details = summary.parentElement;
      if (!details || details.tagName !== "DETAILS") return;
      var content = summary.nextElementSibling;
      if (!content || typeof content.animate !== "function") return;

      event.preventDefault();

      var prevEntry = detailsAnimMap ? detailsAnimMap.get(details) : null;
      var curStyle = window.getComputedStyle(content);
      var currentH = content.getBoundingClientRect().height;
      var currentPadTop = curStyle.paddingTop;
      var currentPadBottom = curStyle.paddingBottom;
      var isClosing = prevEntry ? prevEntry.direction === "opening" : details.open;

      if (prevEntry && prevEntry.anim) {
        detailsAnimMap.delete(details);
        try {
          prevEntry.anim.cancel();
        } catch (_) {}
      }

      content.style.overflow = "clip";

      if (isClosing) {
        var startH = prevEntry ? currentH : content.offsetHeight;
        if (startH <= 1) {
          content.style.overflow = "";
          details.removeAttribute("data-details-closing");
          details.open = false;
          return;
        }
        details.setAttribute("data-details-closing", "true");
        var closeAnim = content.animate(
          [
            {
              maxHeight: startH + "px",
              paddingTop: currentPadTop,
              paddingBottom: currentPadBottom,
              opacity: 1,
              transform: "translate3d(0, 0, 0)",
            },
            {
              maxHeight: "0px",
              paddingTop: "0px",
              paddingBottom: "0px",
              opacity: 0,
              transform: "translate3d(0, -4px, 0)",
            },
          ],
          { duration: 220, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
        );
        var closeEntry = { anim: closeAnim, direction: "closing", content: content };
        if (detailsAnimMap) detailsAnimMap.set(details, closeEntry);
        closeAnim.onfinish = function () {
          if (detailsAnimMap && detailsAnimMap.get(details) !== closeEntry) return;
          if (detailsAnimMap) detailsAnimMap.delete(details);
          details.removeAttribute("data-details-closing");
          details.open = false;
          content.style.overflow = "";
        };
        closeAnim.oncancel = function () {
          if (detailsAnimMap && detailsAnimMap.get(details) !== closeEntry) return;
          if (detailsAnimMap) detailsAnimMap.delete(details);
          details.removeAttribute("data-details-closing");
          content.style.overflow = "";
        };
      } else {
        details.removeAttribute("data-details-closing");
        details.open = true;
        var targetStyle = window.getComputedStyle(content);
        var targetPadTop = targetStyle.paddingTop;
        var targetPadBottom = targetStyle.paddingBottom;
        var endH = content.offsetHeight;
        if (endH <= 1) {
          content.style.overflow = "";
          return;
        }
        var fromH = prevEntry ? Math.min(currentH, endH) : 0;
        var openAnim = content.animate(
          [
            {
              maxHeight: fromH + "px",
              paddingTop: prevEntry ? currentPadTop : "0px",
              paddingBottom: prevEntry ? currentPadBottom : "0px",
              opacity: prevEntry ? 0.6 : 0,
              transform: "translate3d(0, -4px, 0)",
            },
            {
              maxHeight: endH + "px",
              paddingTop: targetPadTop,
              paddingBottom: targetPadBottom,
              opacity: 1,
              transform: "translate3d(0, 0, 0)",
            },
          ],
          { duration: 260, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
        );
        var openEntry = { anim: openAnim, direction: "opening", content: content };
        if (detailsAnimMap) detailsAnimMap.set(details, openEntry);
        openAnim.onfinish = function () {
          if (detailsAnimMap && detailsAnimMap.get(details) !== openEntry) return;
          if (detailsAnimMap) detailsAnimMap.delete(details);
          content.style.overflow = "";
        };
        openAnim.oncancel = function () {
          if (detailsAnimMap && detailsAnimMap.get(details) !== openEntry) return;
          if (detailsAnimMap) detailsAnimMap.delete(details);
          content.style.overflow = "";
        };
      }
    });
  }

  /* 1. Profile, Role Lens Switcher & Telemetry */
  function syncProfileTextForLens(animate) {
    var p = data.profile || {};
    var m = data.meta || {};
    var lens = getActiveRoleLensObject();

    var activeStatus = (lens && lens.status) || p.status || "";
    var activeTagline = (lens && lens.tagline) || p.tagline || "";
    var activeBio = (lens && Array.isArray(lens.bio) && lens.bio) || p.bio || [];
    var activeLensNote = (lens && lens.lensNote) || "";

    if (m.domain) {
      var roleTitleSuffix =
        lens && lens.id !== "all" && lens.label
          ? "羊羽 · " + lens.label + " | " + m.domain
          : (m.title || "羊羽") + " | " + m.domain;
      document.title = roleTitleSuffix;

      var metaDescText =
        lens && lens.id !== "all" && activeTagline
          ? "羊羽 (@yangyu2004) · " + lens.label + " — " + activeTagline
          : m.description || activeTagline;
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && metaDescText) metaDesc.setAttribute("content", metaDescText);

      var ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute("content", roleTitleSuffix);
      var ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc && metaDescText) ogDesc.setAttribute("content", metaDescText);

      var twTitle = document.querySelector('meta[name="twitter:title"]');
      if (twTitle) twTitle.setAttribute("content", roleTitleSuffix);
      var twDesc = document.querySelector('meta[name="twitter:description"]');
      if (twDesc && metaDescText) twDesc.setAttribute("content", metaDescText);
    }

    var statusNode = document.getElementById("profile-status");
    if (statusNode) statusNode.textContent = activeStatus;

    var taglineNode = document.getElementById("profile-tagline");
    if (taglineNode) {
      taglineNode.textContent = activeTagline;
      if (animate) triggerSilkyReveal(taglineNode, 0);
    }

    var bioWrap = document.getElementById("profile-bio");
    if (bioWrap && Array.isArray(activeBio)) {
      bioWrap.textContent = "";
      activeBio.forEach(function (paragraph) {
        bioWrap.appendChild(el("p", "", paragraph));
      });
      if (animate) triggerSilkyReveal(bioWrap, 18);
    }

    var noteNode = document.getElementById("role-lens-note");
    if (noteNode) {
      noteNode.textContent = activeLensNote;
    }
  }

  function renderProfile() {
    var p = data.profile || {};
    var m = data.meta || {};

    var brand = document.getElementById("brand-domain");
    if (brand && m.domain) brand.textContent = m.domain;

    var tzSuffix = p.timezone ? " · " + p.timezone : " · UTC+8";
    var map = {
      "profile-location": p.location || "北京",
      "meta-updated": m.updatedAt ? "Updated " + m.updatedAt : "",
      "profile-name": p.name || "羊羽",
      "profile-handle": p.handle || "@yangyu2004",
      "hero-email-text": p.email || "",
      "contact-email": p.email || "",
      "contact-focus": p.focusRoles || p.status || "",
      "contact-location": (p.location || "北京") + tzSuffix,
      "footer-copy":
        "© " + (m.year || "2026") + " " + (p.name || "羊羽") + " · " + (m.domain || "yangyutopia.cv"),
      "print-domain":
        (p.location || "北京") +
        (p.email ? " · " + p.email : "") +
        (p.github && p.github.username ? " · github.com/" + p.github.username : "") +
        " · https://" +
        (m.domain || "yangyutopia.cv"),
      "telemetry-footnote": data.telemetryFootnote || "",
    };

    Object.keys(map).forEach(function (id) {
      var node = document.getElementById(id);
      if (node && map[id]) node.textContent = map[id];
    });

    syncProfileTextForLens(false);

    if (p.github && isSafeUrl(p.github.url)) {
      var ghHero = document.getElementById("hero-github");
      if (ghHero) ghHero.href = p.github.url;

      var ghContact = document.getElementById("contact-github");
      if (ghContact) {
        ghContact.href = p.github.url;
        ghContact.textContent = "github.com/" + p.github.username + " ↗";
      }
    }

    if (p.email) {
      var mailHref = "mailto:" + p.email;
      var mailHero = document.getElementById("hero-mailto");
      if (mailHero) mailHero.href = mailHref;

      var mailContact = document.getElementById("contact-email");
      if (mailContact) mailContact.href = mailHref;
    }
  }

  function syncRoleLensPill(animate) {
    var wrap = document.getElementById("role-lens-tabs");
    var pill = document.getElementById("role-lens-pill");
    if (!wrap || !pill) return;
    var activeBtn = wrap.querySelector('.role-lens-btn[aria-pressed="true"]');
    moveSlidingPill(wrap, pill, activeBtn, animate);
  }

  function renderRoleLensTabs() {
    var wrap = document.getElementById("role-lens-tabs");
    var shell = document.getElementById("role-lens-shell");
    var lenses = Array.isArray(data.roleLenses) ? data.roleLenses : [];
    if (!wrap || lenses.length === 0) {
      if (shell) shell.hidden = true;
      return;
    }

    wrap.textContent = "";
    var pill = el("span", "role-lens-pill");
    pill.id = "role-lens-pill";
    pill.setAttribute("aria-hidden", "true");
    wrap.appendChild(pill);

    lenses.forEach(function (lens) {
      var btn = el("button", "role-lens-btn", lens.label);
      btn.type = "button";
      btn.setAttribute("data-role", lens.id);
      btn.setAttribute("aria-pressed", lens.id === activeRoleLens ? "true" : "false");
      btn.addEventListener("click", function () {
        if (activeRoleLens === lens.id) return;
        applyRoleLens(lens.id, true, true);
      });
      wrap.appendChild(btn);
    });

    syncRoleLensPill(false);
    var activeBtn = wrap.querySelector('.role-lens-btn[aria-pressed="true"]');
    scrollChildHorizontallyIntoView(wrap, activeBtn, false);
  }

  function buildRoleShareUrl(roleId) {
    var origin = window.location.origin;
    var base =
      !origin || origin === "null"
        ? ((data.meta && data.meta.siteUrl) || "https://yangyutopia.cv") + "/"
        : origin + window.location.pathname;
    if (!roleId || roleId === "all") return base;
    return base + "?role=" + encodeURIComponent(roleId);
  }

  function syncRoleQueryToHistory(roleId, usePush) {
    try {
      var params = new URLSearchParams(window.location.search || "");
      if (!roleId || roleId === "all") {
        params.delete("role");
      } else {
        params.set("role", roleId);
      }
      var qs = params.toString();
      var nextUrl =
        window.location.pathname +
        (qs ? "?" + qs : "") +
        (window.location.hash || "");
      var currentUrl =
        window.location.pathname +
        (window.location.search || "") +
        (window.location.hash || "");
      if (nextUrl === currentUrl) return;
      if (usePush) {
        history.pushState(null, "", nextUrl);
      } else {
        history.replaceState(null, "", nextUrl);
      }
    } catch (_) {}
  }

  function applyRoleLens(roleId, animate, updateUrl) {
    if (!findRoleLensById(roleId)) roleId = "all";
    activeRoleLens = roleId;

    var wrap = document.getElementById("role-lens-tabs");
    var activeBtn = null;
    if (wrap) {
      var btns = wrap.querySelectorAll(".role-lens-btn");
      Array.prototype.forEach.call(btns, function (btn) {
        var matched = btn.getAttribute("data-role") === activeRoleLens;
        btn.setAttribute("aria-pressed", matched ? "true" : "false");
        if (matched) activeBtn = btn;
      });
    }

    var btnCopyRole = document.getElementById("btn-copy-role-link");
    if (btnCopyRole) btnCopyRole.removeAttribute("data-copied");

    syncRoleLensPill(Boolean(animate));
    scrollChildHorizontallyIntoView(wrap, activeBtn, Boolean(animate));
    syncProfileTextForLens(Boolean(animate));

    activeCategory = "all";
    renderFeaturedProjects(Boolean(animate));
    applyProjectFilter(false);

    if (updateUrl) {
      syncRoleQueryToHistory(activeRoleLens, true);
    }
  }

  function parseTelemetryToken(raw) {
    if (typeof raw !== "string") return null;
    /* Skip arrow comparison metrics ("9.62s → 8ms") and dual-metric ratios ("98%+ / 95.4%") */
    if (raw.indexOf("→") !== -1 || raw.indexOf("/") !== -1) return null;
    var match = raw.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (!match) return null;
    var prefix = match[1];
    var numPart = match[2];
    var suffix = match[3];
    var hasComma = numPart.indexOf(",") !== -1;
    var cleanNum = numPart.replace(/,/g, "");
    var dotIdx = cleanNum.indexOf(".");
    var decimals = dotIdx !== -1 ? cleanNum.length - dotIdx - 1 : 0;
    var target = parseFloat(cleanNum);
    if (!isFinite(target)) return null;
    return {
      raw: raw,
      prefix: prefix,
      suffix: suffix,
      hasComma: hasComma,
      decimals: decimals,
      target: target,
    };
  }

  function formatTelemetryValue(spec, current) {
    var fixed = current.toFixed(spec.decimals);
    if (spec.hasComma) {
      var parts = fixed.split(".");
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      fixed = parts.join(".");
    }
    return spec.prefix + fixed + spec.suffix;
  }

  function finalizeTelemetryValues() {
    if (telemetryRafId) {
      window.cancelAnimationFrame(telemetryRafId);
      telemetryRafId = 0;
    }
    var nodes = document.querySelectorAll("#telemetry-grid .telemetry-value[data-final-value]");
    Array.prototype.forEach.call(nodes, function (node) {
      var finalVal = node.getAttribute("data-final-value");
      if (finalVal) node.textContent = finalVal;
    });
    var cards = document.querySelectorAll("#telemetry-grid .telemetry-card.is-revealing");
    Array.prototype.forEach.call(cards, function (card) {
      card.classList.remove("is-revealing");
      card.style.removeProperty("--reveal-delay");
    });
  }

  function renderTelemetry() {
    var container = document.getElementById("telemetry-grid");
    if (!container || !Array.isArray(data.telemetry)) return;
    container.textContent = "";

    var animatedTasks = [];
    var shouldAnimate = !prefersReducedMotion() && !isPrintMode();

    data.telemetry.forEach(function (item, idx) {
      var card = el("div", "telemetry-card");
      var top = el("div", "telemetry-top");
      var valNode = el("span", "telemetry-value", item.value);
      valNode.setAttribute("data-final-value", item.value);
      valNode.setAttribute("aria-label", item.value);

      top.appendChild(valNode);
      top.appendChild(el("span", "telemetry-label", item.label));
      card.appendChild(top);
      if (item.detail) {
        card.appendChild(el("p", "telemetry-detail", item.detail));
      }
      container.appendChild(card);

      if (shouldAnimate) {
        triggerSilkyReveal(card, idx * 22);
        var parsed = parseTelemetryToken(item.value);
        if (parsed && parsed.target > 0) {
          animatedTasks.push({ node: valNode, spec: parsed });
        }
      }
    });

    if (animatedTasks.length > 0) {
      var duration = 340;
      var startTs = 0;
      var step = function (now) {
        if (!startTs) startTs = now;
        var elapsed = now - startTs;
        var t = Math.min(1, elapsed / duration);
        /* Critical-damping quartic ease-out from 64% baseline: fast settle, zero drag */
        var eased = 1 - Math.pow(1 - t, 4);

        for (var i = 0; i < animatedTasks.length; i++) {
          var task = animatedTasks[i];
          if (t >= 1) {
            task.node.textContent = task.spec.raw;
          } else {
            var startVal = task.spec.target * 0.64;
            var currentVal = startVal + (task.spec.target - startVal) * eased;
            task.node.textContent = formatTelemetryValue(task.spec, currentVal);
          }
        }

        if (t < 1) {
          telemetryRafId = window.requestAnimationFrame(step);
        } else {
          telemetryRafId = 0;
        }
      };
      telemetryRafId = window.requestAnimationFrame(step);
    }
  }

  /* 2. Career Experiences */
  function renderExperiences() {
    var container = document.getElementById("experience-list");
    if (!container || !Array.isArray(data.experiences)) return;
    container.textContent = "";

    data.experiences.forEach(function (exp, idx) {
      var hasBullets = Array.isArray(exp.highlights) && exp.highlights.length > 0;
      var card = el(
        "article",
        hasBullets ? "timeline-card" : "timeline-card timeline-card-compact"
      );

      var header = el("div", "timeline-header");
      var titleRow = el("div", "timeline-title-row");
      titleRow.appendChild(el("h3", "timeline-role", exp.role));
      if (exp.badge) {
        var badgeCls = idx === 0 ? "project-badge live" : "project-badge";
        titleRow.appendChild(el("span", badgeCls, exp.badge));
      }
      header.appendChild(titleRow);

      var metaRow = el("div", "timeline-meta-row");
      metaRow.appendChild(el("span", "timeline-org", exp.org));
      metaRow.appendChild(el("span", "timeline-period", exp.period));
      header.appendChild(metaRow);
      card.appendChild(header);

      if (exp.summary) {
        card.appendChild(el("p", "timeline-summary", exp.summary));
      }

      if (hasBullets) {
        var ul = el("ul", "timeline-bullets");
        exp.highlights.forEach(function (bullet) {
          ul.appendChild(el("li", "", bullet));
        });
        card.appendChild(ul);
      }

      if (Array.isArray(exp.tech) && exp.tech.length > 0) {
        var techList = el("ul", "timeline-tech");
        exp.tech.forEach(function (t) {
          techList.appendChild(el("li", "metric-chip", t));
        });
        card.appendChild(techList);
      }

      container.appendChild(card);
    });
  }

  /* 3. Engineering Principles & Tech Stack (with Segmented Core/All Gliding Filter) */
  function renderPrinciples() {
    var container = document.getElementById("principles-grid");
    if (!container || !Array.isArray(data.principles)) return;
    container.textContent = "";

    data.principles.forEach(function (item) {
      var card = el("div", "principle-card");
      var head = el("div", "principle-head");
      if (item.index) head.appendChild(el("span", "principle-index", item.index));
      head.appendChild(el("span", "principle-title", item.title));
      card.appendChild(head);
      card.appendChild(el("p", "principle-detail", item.detail));
      container.appendChild(card);
    });
  }

  function renderStack() {
    var container = document.getElementById("stack-list");
    if (!container || !Array.isArray(data.stack)) return;
    container.textContent = "";

    data.stack.forEach(function (group) {
      var row = el("div", "stack-group");
      row.appendChild(el("div", "stack-category", group.category));

      var ul = el("ul", "tag-list");
      (group.items || []).forEach(function (item) {
        var tagNode;
        if (typeof item === "string") {
          tagNode = el("li", "tag", item);
          tagNode.setAttribute("data-core", "false");
        } else if (item && item.name) {
          tagNode = el("li", item.core ? "tag core" : "tag", item.name);
          tagNode.setAttribute("data-core", item.core ? "true" : "false");
        }
        if (tagNode) ul.appendChild(tagNode);
      });

      row.appendChild(ul);
      container.appendChild(row);
    });
  }

  function syncStackFilterPill(animate) {
    var wrap = document.getElementById("stack-filters");
    var pill = document.getElementById("stack-filter-pill");
    if (!wrap || !pill) return;
    var activeBtn = wrap.querySelector('.stack-filter-btn[aria-pressed="true"]');
    moveSlidingPill(wrap, pill, activeBtn, animate);
  }

  function applyStackFilter(nextFilter, animate) {
    activeStackFilter = nextFilter;
    var wrap = document.getElementById("stack-filters");
    if (wrap) {
      var btns = wrap.querySelectorAll(".stack-filter-btn");
      Array.prototype.forEach.call(btns, function (btn) {
        var matched = btn.getAttribute("data-stack-filter") === activeStackFilter;
        btn.setAttribute("aria-pressed", matched ? "true" : "false");
      });
    }
    syncStackFilterPill(animate);

    var groups = document.querySelectorAll("#stack-list .stack-group");
    Array.prototype.forEach.call(groups, function (group, gIdx) {
      var tags = group.querySelectorAll(".tag");
      var visibleCount = 0;
      Array.prototype.forEach.call(tags, function (tag) {
        var isCore = tag.getAttribute("data-core") === "true";
        var wasHidden = tag.hidden;
        var shouldShow = activeStackFilter === "all" || isCore;
        tag.hidden = !shouldShow;
        if (shouldShow) {
          visibleCount++;
          if (animate && (wasHidden || activeStackFilter === "core")) {
            triggerSilkyReveal(tag, gIdx * 16);
          }
        }
      });
      group.hidden = visibleCount === 0;
    });
  }

  /* 4. Flagship Projects, Role-Driven Ordering, Category Filter & Native <details> Deep-Dive */
  function getOrderedProjectsForActiveLens() {
    var list = Array.isArray(data.featuredProjects) ? data.featuredProjects.slice() : [];
    var lens = getActiveRoleLensObject();
    if (!lens || !Array.isArray(lens.projectOrder) || lens.projectOrder.length === 0) {
      return list;
    }

    var orderMap = {};
    lens.projectOrder.forEach(function (id, idx) {
      orderMap[id] = idx;
    });

    list.sort(function (a, b) {
      var rankA = Object.prototype.hasOwnProperty.call(orderMap, a.id) ? orderMap[a.id] : 999;
      var rankB = Object.prototype.hasOwnProperty.call(orderMap, b.id) ? orderMap[b.id] : 999;
      return rankA - rankB;
    });
    return list;
  }

  function syncProjectFilterPill(animate) {
    var filterWrap = document.getElementById("project-filters");
    var pill = document.getElementById("filter-pill");
    if (!filterWrap || !pill) return;
    var activeBtn = filterWrap.querySelector('.filter-btn[aria-pressed="true"]');
    moveSlidingPill(filterWrap, pill, activeBtn, animate);
  }

  function renderProjectFilters() {
    var filterWrap = document.getElementById("project-filters");
    var list = data.featuredProjects || [];
    var categories = data.projectCategories || [];
    if (!filterWrap || categories.length === 0) return;
    filterWrap.textContent = "";

    var pill = el("span", "filter-pill");
    pill.id = "filter-pill";
    pill.setAttribute("aria-hidden", "true");
    filterWrap.appendChild(pill);

    categories.forEach(function (cat) {
      var count =
        cat.id === "all"
          ? list.length
          : list.filter(function (p) {
              return p.category === cat.id;
            }).length;

      var btn = el("button", "filter-btn");
      btn.type = "button";
      btn.setAttribute("data-category", cat.id);
      btn.setAttribute("aria-pressed", cat.id === activeCategory ? "true" : "false");
      btn.appendChild(el("span", "", cat.label));
      btn.appendChild(el("span", "filter-count mono", String(count)));

      btn.addEventListener("click", function () {
        if (activeCategory === cat.id) return;
        activeCategory = cat.id;
        applyProjectFilter(true);
      });

      filterWrap.appendChild(btn);
    });

    syncProjectFilterPill(false);
  }

  function applyProjectFilter(animate) {
    var filterWrap = document.getElementById("project-filters");
    var filterBtns = document.querySelectorAll("#project-filters .filter-btn");
    var activeBtn = null;
    Array.prototype.forEach.call(filterBtns, function (btn) {
      var isMatch = btn.getAttribute("data-category") === activeCategory;
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
      if (isMatch) activeBtn = btn;
    });

    syncProjectFilterPill(Boolean(animate));
    scrollChildHorizontallyIntoView(filterWrap, activeBtn, Boolean(animate));

    var cards = document.querySelectorAll("#featured-project-list .project-card");
    var visibleIdx = 0;
    Array.prototype.forEach.call(cards, function (card) {
      var cardCat = card.getAttribute("data-category") || "";
      var visible = activeCategory === "all" || cardCat === activeCategory;
      card.hidden = !visible;
      if (visible) {
        if (animate) {
          triggerSilkyReveal(card, visibleIdx * 20);
        }
        visibleIdx++;
      }
    });

    syncToggleAllButtonState();
  }

  function getVisibleProjectDetails() {
    var cards = document.querySelectorAll("#featured-project-list .project-card");
    var detailsList = [];
    Array.prototype.forEach.call(cards, function (card) {
      if (!card.hidden) {
        var d = card.querySelector(".project-details");
        if (d) detailsList.push(d);
      }
    });
    return detailsList;
  }

  function syncToggleAllButtonState() {
    var btn = document.getElementById("btn-toggle-all-projects");
    if (!btn) return;
    var visibleDetails = getVisibleProjectDetails();
    var allOpen =
      visibleDetails.length > 0 &&
      visibleDetails.every(function (d) {
        return d.open;
      });
    btn.setAttribute("aria-expanded", allOpen ? "true" : "false");
    var expandLabel = btn.querySelector(".label-expand");
    var collapseLabel = btn.querySelector(".label-collapse");
    if (expandLabel) expandLabel.setAttribute("aria-hidden", allOpen ? "true" : "false");
    if (collapseLabel) collapseLabel.setAttribute("aria-hidden", allOpen ? "false" : "true");
  }

  function renderFeaturedProjects(animate) {
    var container = document.getElementById("featured-project-list");
    var list = getOrderedProjectsForActiveLens();
    if (!container || !Array.isArray(list)) return;
    container.textContent = "";

    list.forEach(function (proj, index) {
      var card = el("article", "project-card");
      if (proj.id) card.id = "proj-" + proj.id;
      if (proj.category) card.setAttribute("data-category", proj.category);
      /* Top 4 projects of the active Role Lens print into the 2-page executive PDF */
      card.setAttribute("data-print-rank", index < 4 ? "primary" : "secondary");

      var top = el("div", "project-top");
      var h3 = el("h3", "project-title");
      if (proj.url && isSafeUrl(proj.url)) {
        var link = el("a", "", proj.name + " ↗");
        link.href = proj.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        h3.appendChild(link);
      } else {
        h3.textContent = proj.name;
      }
      top.appendChild(h3);

      if (proj.badge) {
        var isLive =
          proj.badge.indexOf("核心生产") !== -1 ||
          proj.badge.indexOf("企业级") !== -1 ||
          proj.badge.indexOf("基础设施") !== -1;
        top.appendChild(el("span", isLive ? "project-badge live" : "project-badge", proj.badge));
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

      var hasTags = Array.isArray(proj.tags) && proj.tags.length > 0;
      var relatedDoc = proj.relatedDocId ? findDocById(proj.relatedDocId) : null;
      var relatedDemo = proj.relatedDemoId ? findDemoById(proj.relatedDemoId) : null;

      if (hasTags || relatedDoc || relatedDemo) {
        var metaRow = el("div", "project-meta-row");
        if (hasTags) {
          var ul = el("ul", "project-tags");
          proj.tags.forEach(function (tag, idx) {
            var suffix = idx < proj.tags.length - 1 ? " ·" : "";
            ul.appendChild(el("li", "project-tag", tag + suffix));
          });
          metaRow.appendChild(ul);
        }

        if (relatedDemo || relatedDoc) {
          var actionsWrap = el("div", "project-actions-group print-hide");
          if (relatedDemo) {
            var demoBtn = el(
              "button",
              "project-doc-btn project-demo-btn",
              proj.relatedDemoLabel || "交互演练沙盒 ▸"
            );
            demoBtn.type = "button";
            demoBtn.addEventListener("click", function () {
              if (typeof window.openArchitectureDemo === "function") {
                window.openArchitectureDemo(relatedDemo.id);
              }
            });
            actionsWrap.appendChild(demoBtn);
          }
          if (relatedDoc) {
            var docBtn = el(
              "button",
              "project-doc-btn",
              proj.relatedDocLabel || "阅读关联排障手记 →"
            );
            docBtn.type = "button";
            docBtn.addEventListener("click", function () {
              openDocModal(relatedDoc.id);
            });
            actionsWrap.appendChild(docBtn);
          }
          metaRow.appendChild(actionsWrap);
        }

        card.appendChild(metaRow);
      }

      var hasDeepDive =
        proj.architectureFlow ||
        (Array.isArray(proj.highlights) && proj.highlights.length > 0) ||
        proj.guardrails;

      if (hasDeepDive) {
        var details = el("details", "project-details print-hide");
        if (index === 0) details.open = true;

        /* Never place h2/h3/h4 inside <summary> (preserves screen reader heading navigation) */
        var summary = el("summary", "project-details-summary");
        summary.appendChild(
          el("span", "", proj.detailsTitle || "展开架构拓扑、关键突破与生产护栏")
        );
        details.appendChild(summary);

        var body = el("div", "project-details-body");

        if (proj.architectureFlow) {
          var flowBox = el("div", "arch-flow-box");
          flowBox.appendChild(el("span", "arch-label", "Architecture & Data Flow"));
          flowBox.appendChild(el("pre", "arch-flow-code mono", proj.architectureFlow));
          body.appendChild(flowBox);
        }

        if (Array.isArray(proj.highlights) && proj.highlights.length > 0) {
          var hlList = el("ul", "deep-list");
          proj.highlights.forEach(function (hl) {
            hlList.appendChild(el("li", "", hl));
          });
          body.appendChild(hlList);
        }

        if (proj.guardrails) {
          var guard = el("div", "guardrail-box");
          guard.textContent = "稳定性与成本护栏：" + proj.guardrails;
          body.appendChild(guard);
        }

        details.appendChild(body);
        card.appendChild(details);
      }

      container.appendChild(card);
      if (animate) {
        triggerSilkyReveal(card, index * 18);
      }
    });

    syncToggleAllButtonState();
  }

  /* 5. Open Source & Creative Systems Lab */
  function renderOpenSourceProjects() {
    var container = document.getElementById("oss-project-grid");
    var list = data.openSourceProjects || [];
    if (!container || !Array.isArray(list)) return;
    container.textContent = "";

    list.forEach(function (repo) {
      var card = el("a", "oss-card");
      if (isSafeUrl(repo.url)) {
        card.href = repo.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }

      var top = el("div", "oss-top");
      var titleGroup = el("div", "oss-title-group");
      titleGroup.appendChild(el("h4", "oss-name", repo.name));
      if (repo.subtitle) {
        titleGroup.appendChild(el("span", "oss-subtitle", "— " + repo.subtitle));
      }
      top.appendChild(titleGroup);

      var right = el("div", "oss-meta-right");
      if (repo.stars) right.appendChild(el("span", "oss-stars print-hide", repo.stars));
      if (repo.repoDisplay) {
        right.appendChild(el("span", "oss-repo-url mono print-only", repo.repoDisplay));
      }
      right.appendChild(el("span", "oss-arrow mono print-hide", "↗"));
      top.appendChild(right);
      card.appendChild(top);

      card.appendChild(el("p", "oss-summary", repo.summary));

      var footer = el("div", "oss-footer");
      if (Array.isArray(repo.metrics) && repo.metrics.length > 0) {
        var mWrap = el("div", "oss-metrics");
        repo.metrics.forEach(function (m) {
          mWrap.appendChild(el("span", "metric-chip", m));
        });
        footer.appendChild(mWrap);
      }
      if (repo.lang) {
        footer.appendChild(el("span", "oss-lang mono", repo.lang));
      }
      card.appendChild(footer);

      container.appendChild(card);
    });
  }

  function renderCreativeSystems() {
    var container = document.getElementById("creative-grid");
    var list = data.creativeSystems || data.interests || [];
    if (!container || !Array.isArray(list)) return;
    container.textContent = "";

    list.forEach(function (item) {
      var card = el("article", "creative-card");
      card.appendChild(el("h4", "creative-title", item.title));
      if (item.meta) {
        card.appendChild(el("span", "creative-meta mono", item.meta));
      }
      card.appendChild(el("p", "creative-detail", item.detail));
      container.appendChild(card);
    });
  }

  /* 5b. GEO & Recruiter FAQ Section */
  function renderFaqs() {
    var container = document.getElementById("faq-list");
    var list = Array.isArray(data.faqs) ? data.faqs : [];
    if (!container || list.length === 0) return;
    container.textContent = "";

    list.forEach(function (item, idx) {
      if (!item || !item.question || !item.answer) return;
      var details = el("details", "faq-item");
      if (idx === 0) details.open = true;

      var summary = el("summary", "faq-question");
      summary.appendChild(el("span", "faq-q-text", item.question));
      details.appendChild(summary);

      var body = el("div", "faq-answer-wrap");
      body.appendChild(el("p", "faq-answer", item.answer));
      details.appendChild(body);

      container.appendChild(details);
    });
  }

  /* 6. Technical Articles & Native <dialog> Reader */
  function renderDocs() {
    var container = document.getElementById("docs-list");
    var list = Array.isArray(data.docs) ? data.docs : [];
    if (!container) return;
    container.textContent = "";

    list.forEach(function (doc) {
      if (!doc || !doc.title) return;

      var isInlineArticle = Array.isArray(doc.sections) && doc.sections.length > 0 && doc.id;
      var isExternalDoc = !isInlineArticle && isSafeUrl(doc.url);
      if (!isInlineArticle && !isExternalDoc) return;

      var row = isInlineArticle ? el("button", "doc-row") : el("a", "doc-row");
      if (isInlineArticle) {
        row.type = "button";
        row.addEventListener("click", function () {
          openDocModal(doc.id);
        });
      } else {
        row.href = doc.url;
        row.target = "_blank";
        row.rel = "noopener noreferrer";
      }

      var top = el("div", "doc-top");
      top.appendChild(
        el("span", "doc-title", isInlineArticle ? doc.title : doc.title + " ↗")
      );
      top.appendChild(
        el("span", "doc-cta mono", isInlineArticle ? "站内阅读 →" : "打开外链 ↗")
      );
      row.appendChild(top);

      if (doc.summary) {
        row.appendChild(el("p", "doc-summary", doc.summary));
      }

      var bottom = el("div", "doc-bottom");
      var tagWrap = el("div", "doc-tags");
      if (Array.isArray(doc.tags)) {
        doc.tags.forEach(function (t) {
          tagWrap.appendChild(el("span", "metric-chip", t));
        });
      }
      bottom.appendChild(tagWrap);

      var meta = el("div", "doc-meta mono");
      if (doc.source) meta.appendChild(el("span", "doc-source", doc.source));
      if (doc.readTime) meta.appendChild(el("span", "", doc.readTime));
      if (doc.note) meta.appendChild(el("span", "", doc.note));
      if (doc.date) meta.appendChild(el("span", "", doc.date));
      bottom.appendChild(meta);

      row.appendChild(bottom);
      container.appendChild(row);
    });
  }

  function findDocById(docId) {
    if (!docId || !Array.isArray(data.docs)) return null;
    for (var i = 0; i < data.docs.length; i++) {
      if (data.docs[i] && data.docs[i].id === docId) return data.docs[i];
    }
    return null;
  }

  function findDemoById(demoId) {
    if (!demoId || !Array.isArray(data.demos)) return null;
    for (var i = 0; i < data.demos.length; i++) {
      if (data.demos[i] && data.demos[i].id === demoId) return data.demos[i];
    }
    return null;
  }

  function openDocModal(docId, skipHistoryPush) {
    var doc = findDocById(docId);
    var dialog = document.getElementById("doc-dialog");
    if (!doc || !dialog || !Array.isArray(doc.sections)) return false;

    var cmdDialog = document.getElementById("cmd-dialog");
    var demoDialog = document.getElementById("demo-dialog");
    if (cmdDialog && cmdDialog.open) cmdDialog.close();
    if (demoDialog && demoDialog.open) demoDialog.close();

    currentDocId = doc.id;

    var btnCopyDocLink = document.getElementById("btn-copy-doc-link");
    if (btnCopyDocLink) btnCopyDocLink.removeAttribute("data-copied");

    var metaEl = document.getElementById("doc-dialog-meta");
    var titleEl = document.getElementById("doc-dialog-title");
    var summaryEl = document.getElementById("doc-dialog-summary");
    var bodyEl = document.getElementById("doc-dialog-body");
    var scrollEl = document.getElementById("doc-dialog-scroll");

    if (metaEl) {
      metaEl.textContent = "";
      if (doc.source) metaEl.appendChild(el("span", "doc-source", doc.source));
      if (doc.date) metaEl.appendChild(el("span", "", doc.date));
      if (doc.readTime) metaEl.appendChild(el("span", "", "阅读约 " + doc.readTime));
    }

    if (titleEl) {
      titleEl.textContent = doc.title;
      if (!prefersReducedMotion() && !isPrintMode()) {
        titleEl.classList.remove("modal-stagger");
        titleEl.style.setProperty("--stagger-i", "0");
        void titleEl.offsetWidth;
        titleEl.classList.add("modal-stagger");
      }
    }
    if (summaryEl) {
      summaryEl.textContent = doc.summary || "";
      if (!prefersReducedMotion() && !isPrintMode()) {
        summaryEl.classList.remove("modal-stagger");
        summaryEl.style.setProperty("--stagger-i", "1");
        void summaryEl.offsetWidth;
        summaryEl.classList.add("modal-stagger");
      }
    }

    if (bodyEl) {
      bodyEl.textContent = "";
      doc.sections.forEach(function (sec, secIdx) {
        var block = el("section", "doc-section");
        if (!prefersReducedMotion() && !isPrintMode() && secIdx < 4) {
          block.classList.add("modal-stagger");
          block.style.setProperty("--stagger-i", String(secIdx + 2));
        }
        if (sec.heading) {
          block.appendChild(el("h3", "doc-section-heading", sec.heading));
        }
        if (Array.isArray(sec.paragraphs)) {
          sec.paragraphs.forEach(function (p) {
            block.appendChild(el("p", "doc-section-p", p));
          });
        }
        if (sec.code) {
          var pre = el("pre", "doc-section-code mono");
          pre.appendChild(el("code", "", sec.code));
          block.appendChild(pre);
        }
        if (Array.isArray(sec.bullets)) {
          var ul = el("ul", "doc-section-list");
          sec.bullets.forEach(function (b) {
            ul.appendChild(el("li", "", b));
          });
          block.appendChild(ul);
        }
        if (Array.isArray(sec.paragraphsAfter)) {
          sec.paragraphsAfter.forEach(function (p) {
            block.appendChild(el("p", "doc-section-p", p));
          });
        }
        bodyEl.appendChild(block);
      });
    }

    invalidateDialogClose(dialog);
    if (!dialog.open && typeof dialog.showModal === "function") {
      dialog.showModal();
    }
    if (scrollEl) scrollEl.scrollTop = 0;

    if (!skipHistoryPush) {
      try {
        var targetHash = "#doc=" + encodeURIComponent(doc.id);
        if (window.location.hash !== targetHash) {
          history.pushState(
            null,
            "",
            window.location.pathname + window.location.search + targetHash
          );
        }
      } catch (_) {}
    }
    return true;
  }

  /* Backdrop click light-dismiss fallback (for browsers without <dialog closedby="any">, e.g. Safari) */
  function attachLightDismissFallback(dialog) {
    if (!dialog) return;
    attachDialogCancelExit(dialog);
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      var pointerDownOnDialog = false;
      dialog.addEventListener("pointerdown", function (event) {
        pointerDownOnDialog = event.target === dialog;
      });
      dialog.addEventListener("click", function (event) {
        if (!dialog.open || !pointerDownOnDialog || event.target !== dialog) return;
        var rect = dialog.getBoundingClientRect();
        var isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isDialogContent) {
          closeAnimatedDialog(dialog, false);
        }
      });
    }
  }

  /* 7. Command Palette (⌘K / Ctrl+K — ARIA 1.2 Combobox + Gliding Selection Pill) */
  function buildCommandIndex() {
    var items = [
      {
        title: "导出 / 打印 2 页精简简历 PDF",
        sub: "按当前选中的岗位视角导出白底黑字 2 页简历 (⌘P)",
        kind: "快捷操作",
        keywords: "pdf print resume cv 打印 导出 简历",
        run: function () {
          triggerPrint();
        },
      },
      {
        title: "切换深色 / 浅色主题",
        sub: "在暗黑工程主题与高对比浅色主题间切换",
        kind: "快捷操作",
        keywords: "theme dark light 主题 深色 浅色 暗黑",
        run: function () {
          toggleTheme();
        },
      },
      {
        title: "复制联系邮箱 (" + (data.profile.email || "") + ")",
        sub: "一键复制邮箱地址到剪贴板",
        kind: "快捷操作",
        keywords: "email copy contact 邮箱 复制 联系",
        run: function () {
          copyText(
            data.profile.email,
            "已复制邮箱：" + data.profile.email,
            document.getElementById("btn-copy-email")
          );
        },
      },
      {
        title: "展开全部代表系统架构细节",
        sub: "一次性展开 8 大代表系统的拓扑图与工程护栏",
        kind: "快捷操作",
        keywords: "expand architecture 展开 架构 拓扑",
        run: function () {
          activeCategory = "all";
          applyProjectFilter(false);
          setAllProjectsExpanded(true);
          scrollToTarget("projects");
        },
      },
      {
        title: "查看 AI 搜索引擎索引 (llms.txt)",
        sub: "打开标准 GEO / LLM 机器可读履历摘要 (/llms.txt)",
        kind: "机器索引",
        keywords: "geo llm llms.txt ai search 机器可读 索引",
        run: function () {
          window.open("./llms.txt", "_blank", "noopener,noreferrer");
        },
      },
      {
        title: "查看完整技术语料 (llms-full.txt)",
        sub: "打开含全量架构与 5 篇排障手记全文的 Markdown 语料 (/llms-full.txt)",
        kind: "机器索引",
        keywords: "geo llm llms-full.txt corpus 完整语料 手记全文",
        run: function () {
          window.open("./llms-full.txt", "_blank", "noopener,noreferrer");
        },
      },
      {
        title: "打开 GitHub 主页 (@" + (data.profile.github && data.profile.github.username) + ")",
        sub: data.profile.github && data.profile.github.url,
        kind: "外部链接",
        keywords: "github repo code 开源 代码",
        run: function () {
          if (data.profile.github && isSafeUrl(data.profile.github.url)) {
            window.open(data.profile.github.url, "_blank", "noopener,noreferrer");
          }
        },
      },
    ];

    (data.roleLenses || []).forEach(function (lens) {
      items.push({
        title: "切换岗位视角：" + lens.label,
        sub: lens.tagline || "",
        kind: "岗位视角",
        keywords: "role lens 岗位 视角 面试 " + lens.id + " " + lens.label + " " + (lens.status || ""),
        run: function () {
          applyRoleLens(lens.id, true, true);
          scrollToTarget("top");
        },
      });
    });

    (data.demos || []).forEach(function (demo) {
      if (!demo || !demo.id) return;
      items.push({
        title: "交互沙盒：" + demo.title,
        sub: demo.roleFit || demo.summary || "",
        kind: "交互演练",
        keywords: [
          "demo sandbox 沙盒 演练 交互",
          demo.id,
          demo.shortLabel,
          demo.title,
          demo.summary,
          demo.roleFit,
        ].join(" "),
        run: function () {
          if (typeof window.openArchitectureDemo === "function") {
            window.openArchitectureDemo(demo.id);
          }
        },
      });
    });

    (data.docs || []).forEach(function (doc) {
      if (!doc || !doc.title) return;
      items.push({
        title: doc.title,
        sub: doc.summary || "",
        kind: "深度手记",
        keywords: [doc.title, doc.summary, (doc.tags || []).join(" ")].join(" "),
        run: function () {
          if (doc.id && Array.isArray(doc.sections)) {
            openDocModal(doc.id);
          } else if (isSafeUrl(doc.url)) {
            window.open(doc.url, "_blank", "noopener,noreferrer");
          }
        },
      });
    });

    (data.featuredProjects || []).forEach(function (proj) {
      items.push({
        title: proj.name,
        sub: (proj.metrics || []).join(" · "),
        kind: "代表系统",
        keywords: [
          proj.name,
          proj.summary,
          (proj.tags || []).join(" "),
          (proj.metrics || []).join(" "),
          proj.architectureFlow || "",
        ].join(" "),
        run: function () {
          activeCategory = "all";
          applyProjectFilter(false);
          var card = document.getElementById("proj-" + proj.id);
          if (card) {
            var d = card.querySelector(".project-details");
            if (d) {
              cancelDetailsAnimation(d);
              d.open = true;
            }
            syncToggleAllButtonState();
            card.scrollIntoView({
              behavior: prefersReducedMotion() ? "auto" : "smooth",
              block: "start",
            });
          }
        },
      });
    });

    (data.openSourceProjects || []).forEach(function (repo) {
      items.push({
        title: repo.name + (repo.subtitle ? " — " + repo.subtitle : ""),
        sub: repo.lang || repo.url,
        kind: "GitHub 开源",
        keywords: [repo.name, repo.subtitle, repo.summary, repo.lang].join(" "),
        run: function () {
          if (isSafeUrl(repo.url)) {
            window.open(repo.url, "_blank", "noopener,noreferrer");
          }
        },
      });
    });

    [
      { id: "experience", name: "跳转至：01 工程履历与演进脉络" },
      { id: "stack", name: "跳转至：02 架构准则与技术栈矩阵" },
      { id: "projects", name: "跳转至：03 代表系统与架构深潜" },
      { id: "opensource", name: "跳转至：04 原创开源与跨端工程实验室" },
      { id: "docs", name: "跳转至：05 实战排障与技术深度手记" },
      { id: "faq", name: "跳转至：06 岗位适配问答与 AI 检索索引" },
      { id: "contact", name: "跳转至：07 联系方式与岗位意向" },
    ].forEach(function (sec) {
      items.push({
        title: sec.name,
        sub: "页面章节快速定位",
        kind: "章节导航",
        keywords: sec.name + " " + sec.id,
        run: function () {
          scrollToTarget(sec.id);
        },
      });
    });

    cmdItems = items;
  }

  function scrollToTarget(id) {
    var node = document.getElementById(id);
    if (node) {
      node.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    }
  }

  function syncCmdActivePill(animate) {
    var viewport = document.getElementById("cmd-list-viewport");
    var pill = document.getElementById("cmd-active-pill");
    var cmdDialog = document.getElementById("cmd-dialog");
    if (!viewport || !pill) return;
    if (!cmdDialog || !cmdDialog.open || filteredCmdItems.length === 0) {
      hideSlidingPill(pill);
      return;
    }
    var activeOption = document.getElementById("cmd-opt-" + activeCmdIndex);
    moveSlidingPill(viewport, pill, activeOption, animate);
  }

  function syncCmdAriaState() {
    var cmdDialog = document.getElementById("cmd-dialog");
    var cmdInput = document.getElementById("cmd-input");
    if (!cmdInput) return;

    var isOpen = Boolean(cmdDialog && cmdDialog.open);
    var hasResults = filteredCmdItems.length > 0;

    cmdInput.setAttribute("aria-expanded", isOpen && hasResults ? "true" : "false");
    if (isOpen && hasResults) {
      cmdInput.setAttribute("aria-activedescendant", "cmd-opt-" + activeCmdIndex);
    } else {
      cmdInput.removeAttribute("aria-activedescendant");
    }
  }

  function openCmdPalette() {
    var cmdDialog = document.getElementById("cmd-dialog");
    var cmdInput = document.getElementById("cmd-input");
    var viewport = document.getElementById("cmd-list-viewport");
    var pill = document.getElementById("cmd-active-pill");
    if (!cmdDialog || typeof cmdDialog.showModal !== "function") return;

    var docDialog = document.getElementById("doc-dialog");
    var demoDialog = document.getElementById("demo-dialog");
    if (docDialog && docDialog.open) docDialog.close();
    if (demoDialog && demoDialog.open) demoDialog.close();

    hideSlidingPill(pill);
    invalidateDialogClose(cmdDialog);

    if (!cmdDialog.open) {
      cmdDialog.showModal();
    }
    if (viewport) viewport.scrollTop = 0;

    if (cmdInput) {
      cmdInput.value = "";
      filterCmdPalette("", true);
      cmdInput.focus();
    }
  }

  function filterCmdPalette(query, staggerReveal) {
    var q = (query || "").trim().toLowerCase();
    if (!q) {
      filteredCmdItems = cmdItems.slice();
    } else {
      var tokens = q.split(/\s+/);
      filteredCmdItems = cmdItems.filter(function (item) {
        var hay = (item.title + " " + item.sub + " " + item.keywords).toLowerCase();
        return tokens.every(function (tok) {
          return hay.indexOf(tok) !== -1;
        });
      });
    }
    activeCmdIndex = 0;
    renderCmdList(Boolean(staggerReveal));
  }

  function renderCmdList(staggerReveal) {
    var listEl = document.getElementById("cmd-list");
    var emptyEl = document.getElementById("cmd-empty");
    var viewport = document.getElementById("cmd-list-viewport");
    var pill = document.getElementById("cmd-active-pill");
    if (!listEl) return;

    listEl.textContent = "";
    if (viewport) viewport.scrollTop = 0;

    if (filteredCmdItems.length === 0) {
      listEl.hidden = true;
      if (emptyEl) emptyEl.hidden = false;
      hideSlidingPill(pill);
      syncCmdAriaState();
      return;
    }

    listEl.hidden = false;
    if (emptyEl) emptyEl.hidden = true;

    filteredCmdItems.forEach(function (item, idx) {
      var opt = el("div", "cmd-item");
      opt.id = "cmd-opt-" + idx;
      opt.setAttribute("role", "option");
      opt.setAttribute("tabindex", "-1");
      opt.setAttribute("aria-selected", idx === activeCmdIndex ? "true" : "false");
      if (staggerReveal && !prefersReducedMotion() && !isPrintMode() && idx < 8) {
        opt.classList.add("cmd-item-enter");
        opt.style.setProperty("--stagger-i", String(idx));
      }

      var main = el("div", "cmd-item-main");
      main.appendChild(el("span", "cmd-item-title", item.title));
      if (item.sub) main.appendChild(el("span", "cmd-item-sub", item.sub));
      opt.appendChild(main);

      opt.appendChild(el("span", "cmd-item-kind mono", item.kind));

      opt.addEventListener("mousedown", function (event) {
        /* Keep keyboard focus inside combobox input */
        event.preventDefault();
      });

      opt.addEventListener("mouseenter", function () {
        if (activeCmdIndex === idx) return;
        activeCmdIndex = idx;
        updateCmdActiveSelection(false);
      });

      opt.addEventListener("click", function () {
        executeCmdItem(idx);
      });

      listEl.appendChild(opt);
    });

    syncCmdAriaState();
    /* Snap pill on fresh list render so it never flies from stale row coordinates */
    hideSlidingPill(pill);
    syncCmdActivePill(false);
  }

  function updateCmdActiveSelection(shouldScroll) {
    var options = document.querySelectorAll("#cmd-list .cmd-item");
    Array.prototype.forEach.call(options, function (opt, idx) {
      var selected = idx === activeCmdIndex;
      opt.setAttribute("aria-selected", selected ? "true" : "false");
      if (selected && shouldScroll) {
        opt.scrollIntoView({ block: "nearest" });
      }
    });
    syncCmdAriaState();
    syncCmdActivePill(true);
  }

  function executeCmdItem(idx) {
    var item = filteredCmdItems[idx];
    var cmdDialog = document.getElementById("cmd-dialog");
    if (!item) return;
    if (cmdDialog && cmdDialog.open) cmdDialog.close();
    item.run();
  }

  /* 8. Utilities: In-Place Morphing Clipboard, Flicker-Free Theme, 2-Page Print & Gliding Nav Spy */
  var toastTimer = null;
  function showToast(msg) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  function triggerCopyButtonMorph(btn) {
    if (!btn || !btn.classList || !btn.classList.contains("morph-btn")) return;
    btn.setAttribute("data-copied", "true");

    if (copyMorphTimers) {
      var prev = copyMorphTimers.get(btn);
      if (prev) clearTimeout(prev);
      var timer = setTimeout(function () {
        btn.removeAttribute("data-copied");
      }, 1800);
      copyMorphTimers.set(btn, timer);
    } else {
      setTimeout(function () {
        btn.removeAttribute("data-copied");
      }, 1800);
    }
  }

  function copyText(text, successMsg, triggerBtn) {
    if (!text) return;
    var onCopied = function () {
      triggerCopyButtonMorph(triggerBtn);
      showToast(successMsg);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(onCopied)
        .catch(function () {
          fallbackCopy(text, successMsg, triggerBtn);
        });
    } else {
      fallbackCopy(text, successMsg, triggerBtn);
    }
  }

  function fallbackCopy(text, successMsg, triggerBtn) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      triggerCopyButtonMorph(triggerBtn);
      showToast(successMsg);
    } catch (_) {
      showToast("请手动复制：" + text);
    }
    document.body.removeChild(ta);
  }

  function applyThemeToDom(nextTheme) {
    var root = document.documentElement;
    root.setAttribute("data-theme", nextTheme);
    try {
      localStorage.setItem("yangyutopia-theme", nextTheme);
    } catch (_) {}
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", nextTheme === "dark" ? "#090a0d" : "#f8f9fb");
    }
  }

  function toggleTheme(triggerEvent) {
    var root = document.documentElement;
    var current = root.getAttribute("data-theme") || "dark";
    var next = current === "dark" ? "light" : "dark";

    var instantSwitch = function () {
      window.cancelAnimationFrame(themeSwitchRaf1);
      window.cancelAnimationFrame(themeSwitchRaf2);
      root.classList.add("theme-switching");
      applyThemeToDom(next);
      themeSwitchRaf1 = window.requestAnimationFrame(function () {
        themeSwitchRaf2 = window.requestAnimationFrame(function () {
          root.classList.remove("theme-switching");
        });
      });
    };

    if (
      typeof document.startViewTransition !== "function" ||
      prefersReducedMotion() ||
      isPrintMode()
    ) {
      instantSwitch();
      return;
    }

    /* Resolve circular reveal origin from pointer click or theme button center */
    var x = window.innerWidth / 2;
    var y = 32;
    if (
      triggerEvent &&
      typeof triggerEvent.clientX === "number" &&
      typeof triggerEvent.clientY === "number" &&
      (triggerEvent.clientX !== 0 || triggerEvent.clientY !== 0)
    ) {
      x = triggerEvent.clientX;
      y = triggerEvent.clientY;
    } else {
      var btn = document.getElementById("btn-theme");
      if (btn) {
        var r = btn.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          x = r.left + r.width / 2;
          y = r.top + r.height / 2;
        }
      }
    }

    var maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    var mySeq = ++themeVtSeq;

    try {
      var transition = document.startViewTransition(function () {
        /* Suppress per-element color transitions during snapshot capture to prevent inverse-flash */
        root.classList.add("theme-switching");
        applyThemeToDom(next);
        if (document.body) void document.body.offsetHeight;
        root.classList.remove("theme-switching");
      });

      if (transition && transition.ready && typeof transition.ready.then === "function") {
        transition.ready
          .then(function () {
            if (mySeq !== themeVtSeq) return;
            document.documentElement.animate(
              {
                clipPath: [
                  "circle(0px at " + x + "px " + y + "px)",
                  "circle(" + Math.ceil(maxRadius) + "px at " + x + "px " + y + "px)",
                ],
              },
              {
                duration: 420,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                pseudoElement: "::view-transition-new(root)",
              }
            );
          })
          .catch(function () {});
      }
    } catch (_) {
      instantSwitch();
    }
  }

  function setAllProjectsExpanded(expand) {
    var list = getVisibleProjectDetails();
    list.forEach(function (d) {
      cancelDetailsAnimation(d);
      d.open = expand;
    });
    syncToggleAllButtonState();
  }

  function prepareForPrint() {
    finalizeTelemetryValues();
    var docDialog = document.getElementById("doc-dialog");
    var cmdDialog = document.getElementById("cmd-dialog");
    var demoDialog = document.getElementById("demo-dialog");
    if (docDialog && docDialog.open) docDialog.close();
    if (cmdDialog && cmdDialog.open) cmdDialog.close();
    if (demoDialog && demoDialog.open) demoDialog.close();

    if (prePrintFilterState === null) {
      prePrintFilterState = {
        category: activeCategory,
        stackFilter: activeStackFilter,
      };
      if (activeCategory !== "all") {
        activeCategory = "all";
        applyProjectFilter(false);
      }
      if (activeStackFilter !== "all") {
        applyStackFilter("all", false);
      }
    }
  }

  function restoreAfterPrint() {
    if (!prePrintFilterState) return;
    if (prePrintFilterState.category !== activeCategory) {
      activeCategory = prePrintFilterState.category;
      applyProjectFilter(false);
    }
    if (prePrintFilterState.stackFilter !== activeStackFilter) {
      applyStackFilter(prePrintFilterState.stackFilter, false);
    }
    prePrintFilterState = null;
  }

  function triggerPrint() {
    prepareForPrint();
    window.print();
  }

  function syncDocModalWithUrlHash() {
    var hash = window.location.hash || "";
    var dialog = document.getElementById("doc-dialog");
    if (hash.indexOf("#doc=") === 0) {
      var docId = "";
      try {
        docId = decodeURIComponent(hash.slice(5));
      } catch (_) {
        docId = "";
      }
      if (docId && findDocById(docId)) {
        if (currentDocId !== docId || !(dialog && dialog.open)) {
          openDocModal(docId, true);
        }
        return;
      }
      /* Clean malformed or nonexistent #doc= fragment */
      try {
        history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
      } catch (_) {}
    }

    if (dialog && dialog.open) {
      dialog.close();
    }
  }

  function syncNavPill(animate) {
    var navWrap = document.getElementById("nav-links");
    var navPill = document.getElementById("nav-pill");
    if (!navWrap || !navPill) return;

    var target =
      hoveredNavLink ||
      (activeNavSection
        ? navWrap.querySelector('.nav-link[data-section="' + activeNavSection + '"]')
        : null);

    moveSlidingPill(navWrap, navPill, target, animate);
  }

  function initScrollTelemetryAndNavPill() {
    var progressEl = document.getElementById("scroll-progress");
    var navWrap = document.getElementById("nav-links");
    var navLinks = document.querySelectorAll(".nav-link[data-section]");
    var sectionIds = ["experience", "stack", "projects", "opensource", "docs", "faq", "contact"];
    var ticking = false;
    var initialized = false;

    if (navWrap) {
      navWrap.classList.add("has-pill");
      Array.prototype.forEach.call(navLinks, function (link) {
        link.addEventListener("mouseenter", function () {
          hoveredNavLink = link;
          syncNavPill(true);
        });
        link.addEventListener("focus", function () {
          hoveredNavLink = link;
          syncNavPill(true);
        });
      });

      navWrap.addEventListener("mouseleave", function () {
        hoveredNavLink = null;
        syncNavPill(true);
      });

      navWrap.addEventListener("focusout", function (event) {
        if (!navWrap.contains(event.relatedTarget)) {
          hoveredNavLink = null;
          syncNavPill(true);
        }
      });
    }

    function updateOnScroll() {
      ticking = false;
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      var docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (progressEl) {
        var ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        progressEl.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      }

      var currentSection = "";
      for (var i = 0; i < sectionIds.length; i++) {
        var sec = document.getElementById(sectionIds[i]);
        if (sec) {
          var rect = sec.getBoundingClientRect();
          if (rect.top <= 148) {
            currentSection = sectionIds[i];
          }
        }
      }

      /* If scrolled directly to bottom of page, highlight final contact section */
      if (docHeight > 0 && scrollTop >= docHeight - 16) {
        currentSection = sectionIds[sectionIds.length - 1];
      }

      var sectionChanged = currentSection !== activeNavSection;
      activeNavSection = currentSection;

      var activeLinkNode = null;
      Array.prototype.forEach.call(navLinks, function (link) {
        var isCurrent = link.getAttribute("data-section") === currentSection;
        link.classList.toggle("active", isCurrent);
        if (isCurrent) {
          link.setAttribute("aria-current", "location");
          activeLinkNode = link;
        } else {
          link.removeAttribute("aria-current");
        }
      });

      if (!initialized) {
        initialized = true;
        syncNavPill(false);
      } else if (sectionChanged && !hoveredNavLink) {
        syncNavPill(true);
        scrollChildHorizontallyIntoView(navWrap, activeLinkNode, true);
      }
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true }
    );
    updateOnScroll();
  }

  function initResizeObservers() {
    var resyncAllPills = function () {
      syncNavPill(false);
      syncRoleLensPill(false);
      syncStackFilterPill(false);
      syncProjectFilterPill(false);
      syncCmdActivePill(false);
    };

    if (typeof ResizeObserver === "function") {
      var ro = new ResizeObserver(function () {
        resyncAllPills();
      });
      [
        "nav-links",
        "role-lens-tabs",
        "stack-filters",
        "project-filters",
        "cmd-list-viewport",
      ].forEach(function (id) {
        var node = document.getElementById(id);
        if (node) ro.observe(node);
      });
    } else {
      window.addEventListener("resize", resyncAllPills, { passive: true });
    }

    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === "function") {
      document.fonts.ready.then(resyncAllPills).catch(function () {});
    }
  }

  function initControls() {
    var btnTheme = document.getElementById("btn-theme");
    if (btnTheme) {
      btnTheme.addEventListener("click", function (event) {
        toggleTheme(event);
      });
    }

    ["btn-print", "btn-hero-print"].forEach(function (id) {
      var btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", triggerPrint);
    });

    window.addEventListener("beforeprint", prepareForPrint);
    window.addEventListener("afterprint", restoreAfterPrint);

    ["btn-copy-email", "btn-copy-email-footer"].forEach(function (id) {
      var btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", function () {
          copyText(data.profile.email, "已复制邮箱：" + data.profile.email, btn);
        });
      }
    });

    var btnCopyRoleLink = document.getElementById("btn-copy-role-link");
    if (btnCopyRoleLink) {
      btnCopyRoleLink.addEventListener("click", function () {
        var lens = getActiveRoleLensObject();
        var url = buildRoleShareUrl(activeRoleLens);
        var label = lens && lens.label ? lens.label : "当前";
        copyText(url, "已复制「" + label + "」视角链接", btnCopyRoleLink);
      });
    }

    /* Stack Segmented Filter */
    var stackFilterWrap = document.getElementById("stack-filters");
    if (stackFilterWrap) {
      var stackBtns = stackFilterWrap.querySelectorAll(".stack-filter-btn");
      Array.prototype.forEach.call(stackBtns, function (btn) {
        btn.addEventListener("click", function () {
          var next = btn.getAttribute("data-stack-filter") || "all";
          if (next === activeStackFilter) return;
          applyStackFilter(next, true);
        });
      });
      syncStackFilterPill(false);
    }

    /* Toggle all project details */
    var btnToggleAll = document.getElementById("btn-toggle-all-projects");
    if (btnToggleAll) {
      btnToggleAll.addEventListener("click", function () {
        var shouldExpand = btnToggleAll.getAttribute("aria-expanded") !== "true";
        setAllProjectsExpanded(shouldExpand);
      });
    }

    /* Keep toggle-all aria-expanded synced when individual <details> open/close */
    document.addEventListener(
      "toggle",
      function (event) {
        if (
          event.target &&
          event.target.classList &&
          event.target.classList.contains("project-details")
        ) {
          syncToggleAllButtonState();
        }
      },
      { capture: true }
    );

    /* Document Modal Controls */
    var docDialog = document.getElementById("doc-dialog");
    attachLightDismissFallback(docDialog);

    var btnCloseDoc = document.getElementById("btn-close-doc");
    if (btnCloseDoc && docDialog) {
      btnCloseDoc.addEventListener("click", function () {
        closeAnimatedDialog(docDialog, false);
      });
    }

    if (docDialog) {
      docDialog.addEventListener("close", function () {
        docDialog.removeAttribute("data-closing");
        currentDocId = null;
        if (window.location.hash.indexOf("#doc=") === 0) {
          try {
            history.replaceState(
              null,
              "",
              window.location.pathname + window.location.search
            );
          } catch (_) {}
        }
      });
    }

    var btnCopyDocLink = document.getElementById("btn-copy-doc-link");
    if (btnCopyDocLink) {
      btnCopyDocLink.addEventListener("click", function () {
        if (!currentDocId) return;
        var origin = window.location.origin;
        var base =
          !origin || origin === "null"
            ? ((data.meta && data.meta.siteUrl) || "https://yangyutopia.cv") + "/"
            : origin + window.location.pathname;
        var shareUrl =
          base +
          (window.location.search || "") +
          "#doc=" +
          encodeURIComponent(currentDocId);
        copyText(shareUrl, "已复制文章直链", btnCopyDocLink);
      });
    }

    /* Command Palette Modal Controls */
    var cmdDialog = document.getElementById("cmd-dialog");
    var cmdInput = document.getElementById("cmd-input");
    var cmdPill = document.getElementById("cmd-active-pill");
    attachLightDismissFallback(cmdDialog);

    var btnCmd = document.getElementById("btn-cmd");
    if (btnCmd) btnCmd.addEventListener("click", openCmdPalette);

    var btnCloseCmd = document.getElementById("btn-close-cmd");
    if (btnCloseCmd && cmdDialog) {
      btnCloseCmd.addEventListener("click", function () {
        closeAnimatedDialog(cmdDialog, false);
      });
    }

    if (cmdDialog) {
      cmdDialog.addEventListener("close", function () {
        cmdDialog.removeAttribute("data-closing");
        hideSlidingPill(cmdPill);
        syncCmdAriaState();
      });
    }

    if (cmdInput) {
      cmdInput.addEventListener("input", function () {
        filterCmdPalette(cmdInput.value);
      });

      cmdInput.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          if (filteredCmdItems.length > 0) {
            activeCmdIndex = (activeCmdIndex + 1) % filteredCmdItems.length;
            updateCmdActiveSelection(true);
          }
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          if (filteredCmdItems.length > 0) {
            activeCmdIndex =
              (activeCmdIndex - 1 + filteredCmdItems.length) % filteredCmdItems.length;
            updateCmdActiveSelection(true);
          }
        } else if (event.key === "Enter") {
          event.preventDefault();
          if (filteredCmdItems.length > 0) {
            executeCmdItem(activeCmdIndex);
          }
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (cmdDialog && cmdDialog.open && cmdDialog.getAttribute("data-closing") !== "true") {
          closeAnimatedDialog(cmdDialog, false);
        } else {
          openCmdPalette();
        }
      }
    });

    window.addEventListener("hashchange", syncDocModalWithUrlHash);
    window.addEventListener("popstate", function () {
      var nextRole = resolveInitialRoleLens();
      if (nextRole !== activeRoleLens) {
        applyRoleLens(nextRole, false, false);
      }
      syncDocModalWithUrlHash();
    });
  }

  /* Expose shared animation primitives for demos.js */
  window.__YANGYUTOPIA_UI = {
    closeDialog: closeAnimatedDialog,
    invalidateDialogClose: invalidateDialogClose,
    attachLightDismiss: attachLightDismissFallback,
    moveSlidingPill: moveSlidingPill,
    getRelativeLayoutBox: getRelativeLayoutBox,
    scrollChildHorizontallyIntoView: scrollChildHorizontallyIntoView,
    prefersReducedMotion: prefersReducedMotion,
    isPrintMode: isPrintMode,
  };

  renderProfile();
  renderRoleLensTabs();
  renderTelemetry();
  renderExperiences();
  renderPrinciples();
  renderStack();
  renderProjectFilters();
  renderFeaturedProjects(false);
  renderOpenSourceProjects();
  renderCreativeSystems();
  renderDocs();
  renderFaqs();
  buildCommandIndex();
  initControls();
  initButtonRipples();
  initDetailsAccordionFallback();
  initScrollTelemetryAndNavPill();
  initResizeObservers();
  syncDocModalWithUrlHash();
})();
