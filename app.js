(function () {
  "use strict";

  var dataEl = document.getElementById("folden-page-data");
  if (!dataEl) return;
  var DATA;
  try {
    DATA = JSON.parse(dataEl.textContent);
  } catch (e) {
    return;
  }

  var LANG = DATA.lang === "pl" ? "pl" : "en";
  var PREFIX = DATA.assetPrefix || "./";
  var ASSET_REV = DATA.assetRev || "3.8.6-r1";
  var PRESETS = DATA.presets || [];
  var SLIDES = DATA.slides || [];
  var S = DATA.strings || {};
  var REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var state = {
    heroMode: "compare",
    qfSummoned: true,
    presetCat: "all",
    activePresetId: PRESETS[0] ? PRESETS[0].id : "fluent-acrylic",
    perfMode: "visible",
    compareFilter: "all",
    faqTab: "privacy",
    lightboxIndex: -1,
    customLightbox: false
  };

  /* Persist language choice & preserve #hash when jumping between / and /pl/ */
  var langLinks = document.querySelectorAll("[data-lang-link]");
  for (var ll = 0; ll < langLinks.length; ll++) {
    langLinks[ll].addEventListener("click", function (ev) {
      var targetLang = this.getAttribute("data-lang-link");
      try { localStorage.setItem("folden_lang", targetLang); } catch (e) {}
      if (window.location.hash) {
        ev.preventDefault();
        window.location.href = this.getAttribute("href") + window.location.hash;
      }
    });
  }

  /* Toast */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl || !msg) return;
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.add("hidden");
    }, 2800);
  }

  /* Copy Helper */
  function copyText(text, btn, idleLabel, okLabel) {
    function done(ok) {
      if (btn && idleLabel && okLabel) {
        btn.textContent = ok ? okLabel : S.toastCopyFail;
        btn.classList.toggle("is-copied", ok);
        setTimeout(function () {
          btn.textContent = idleLabel;
          btn.classList.remove("is-copied");
        }, 1800);
      } else {
        showToast(ok ? S.toastCopied : S.toastCopyFail);
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallback(); });
    } else {
      fallback();
    }
    function fallback() {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        done(true);
      } catch (e) {
        done(false);
      }
    }
  }

  /* Sticky Header & Accurate Scroll-Spy */
  var headerEl = document.getElementById("siteHeader");
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a[data-spy]"));
  var spySections = spyLinks.map(function (a) {
    var id = a.getAttribute("data-spy");
    return { id: id, el: document.getElementById(id) };
  }).filter(function (x) { return Boolean(x.el); });

  function updateHeader() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (headerEl) headerEl.classList.toggle("is-scrolled", y > 8);
    var activeId = "";
    var probe = y + 160;
    for (var i = 0; i < spySections.length; i++) {
      if (spySections[i].el.offsetTop <= probe) activeId = spySections[i].id;
    }
    for (var j = 0; j < spyLinks.length; j++) {
      spyLinks[j].classList.toggle("is-active", spyLinks[j].getAttribute("data-spy") === activeId);
    }
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("resize", updateHeader, { passive: true });
  updateHeader();

  /* Mobile Drawer */
  var navToggleBtn = document.getElementById("navToggleBtn");
  var mobileDrawer = document.getElementById("mobileDrawer");
  function setDrawerOpen(open) {
    if (!navToggleBtn || !mobileDrawer) return;
    var wasOpen = navToggleBtn.getAttribute("aria-expanded") === "true";
    navToggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
    mobileDrawer.classList.toggle("hidden", !open);
    mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.classList.toggle("drawer-open", open);
    if (open) {
      var firstLink = mobileDrawer.querySelector("a, button");
      if (firstLink && firstLink.focus) firstLink.focus();
    } else if (wasOpen && navToggleBtn.focus) {
      navToggleBtn.focus();
    }
  }
  if (navToggleBtn) {
    navToggleBtn.addEventListener("click", function () {
      setDrawerOpen(navToggleBtn.getAttribute("aria-expanded") !== "true");
    });
  }
  var drawerLinks = document.querySelectorAll("[data-drawer-close]");
  for (var dl = 0; dl < drawerLinks.length; dl++) {
    drawerLinks[dl].addEventListener("click", function () { setDrawerOpen(false); });
  }

  /* Post-click Setup.exe helper bar (non-intrusive SmartScreen reassurance) */
  var dlHelper = document.getElementById("dlHelper");
  var closingDlHelper = document.getElementById("closingDlHelper");

  /* Before / After Slider */
  var baSlider = document.getElementById("baSlider");
  var baRange = document.getElementById("baRange");
  var baBadgeLeft = document.getElementById("baBadgeLeft");
  var baBadgeRight = document.getElementById("baBadgeRight");

  function setBaPos(val) {
    var pct = Math.max(0, Math.min(100, Number(val)));
    if (baSlider) baSlider.style.setProperty("--pos", pct.toFixed(2) + "%");
    if (baRange && document.activeElement !== baRange) baRange.value = String(Math.round(pct));
    if (baBadgeLeft) baBadgeLeft.classList.toggle("is-hidden", pct < 18);
    if (baBadgeRight) baBadgeRight.classList.toggle("is-hidden", pct > 80);
  }
  if (baRange) {
    baRange.addEventListener("input", function () { setBaPos(baRange.value); });
    baRange.addEventListener("focus", function () { if (baSlider) baSlider.classList.add("is-focused"); });
    baRange.addEventListener("blur", function () { if (baSlider) baSlider.classList.remove("is-focused"); });
  }
  setBaPos(38.5);

  /* Hero Mode Switch */
  function setHeroMode(mode) {
    state.heroMode = mode;
    var tabs = document.querySelectorAll("[data-hero-mode]");
    for (var i = 0; i < tabs.length; i++) {
      var act = tabs[i].getAttribute("data-hero-mode") === mode;
      tabs[i].classList.toggle("active", act);
      tabs[i].setAttribute("aria-selected", act ? "true" : "false");
      tabs[i].setAttribute("tabindex", act ? "0" : "-1");
    }
    var cmp = document.getElementById("heroModeCompare");
    var col = document.getElementById("heroModeCollapsed");
    var vid = document.getElementById("heroModeVideo");
    if (cmp) cmp.classList.toggle("hidden", mode !== "compare");
    if (col) col.classList.toggle("hidden", mode !== "collapsed");
    if (vid) vid.classList.toggle("hidden", mode !== "video");
    if (mode !== "video") pauseInlineVideo("overviewPlayer");
    var hint = document.getElementById("heroStageHint");
    if (hint) {
      hint.textContent = mode === "collapsed" ? S.heroHintCollapsed : (mode === "video" ? S.heroHintVideo : S.heroHintCompare);
    }
  }

  /* Quick Flop Toggle + Live Alt+~ Hotkey */
  var qfToggleBtn = document.getElementById("qfToggleBtn");
  var qfStage = document.getElementById("qfStage");
  var qfLabel = document.getElementById("qfStateLabel");
  function setQfState(summoned) {
    state.qfSummoned = summoned;
    if (qfStage) qfStage.classList.toggle("is-summoned", summoned);
    if (qfToggleBtn) qfToggleBtn.setAttribute("aria-pressed", summoned ? "true" : "false");
    if (qfLabel) qfLabel.textContent = summoned ? S.qfStateOverlay : S.qfStateDesktop;
  }
  function triggerQfToggle() {
    if (qfToggleBtn) {
      qfToggleBtn.classList.add("is-pressed");
      setTimeout(function () { qfToggleBtn.classList.remove("is-pressed"); }, 140);
    }
    setQfState(!state.qfSummoned);
  }
  if (qfToggleBtn) qfToggleBtn.addEventListener("click", triggerQfToggle);

  /* Presets Studio (ALL thumbnails lazy-loaded, unified ASSET_REV) */
  var presetRail = document.getElementById("presetRail");
  function getFilteredPresets() {
    return PRESETS.filter(function (p) { return state.presetCat === "all" || p.cat === state.presetCat; });
  }
  function findPreset(id) {
    for (var i = 0; i < PRESETS.length; i++) {
      if (PRESETS[i].id === id) return PRESETS[i];
    }
    return PRESETS[0];
  }
  function renderActivePreset() {
    var list = getFilteredPresets();
    var p = findPreset(state.activePresetId);
    if (!p) return;

    var liveShot = document.getElementById("livePresetShot");
    if (liveShot) {
      var nextSrc = PREFIX + "assets/screenshots/presets/preset-" + p.id + ".webp?v=" + ASSET_REV;
      if (liveShot.getAttribute("src") !== nextSrc) {
        liveShot.classList.add("is-switching");
        setTimeout(function () {
          liveShot.src = nextSrc;
          liveShot.alt = p.name + S.presetAltSuffix;
          liveShot.classList.remove("is-switching");
        }, 70);
      }
    }

    var nameEl = document.getElementById("presetActiveName");
    if (nameEl) nameEl.textContent = p.name;

    var tierEl = document.getElementById("presetActiveTier");
    if (tierEl) {
      var isFree = p.tier === "free";
      tierEl.textContent = isFree ? "FREE" : "PRO";
      tierEl.classList.toggle("is-free", isFree);
      tierEl.classList.toggle("is-pro", !isFree);
    }

    var blurEl = document.getElementById("specBlurVal");
    var barEl = document.getElementById("specBarVal");
    var radEl = document.getElementById("specRadiusVal");
    var opEl = document.getElementById("specOpacityVal");
    if (blurEl) blurEl.textContent = p.blur === "None" ? S.metaNone : p.blur;
    if (barEl) barEl.textContent = p.hdrPos === "bottom" ? S.metaBottom : S.metaTop;
    if (radEl) {
      radEl.textContent = (p.blur !== "None" && p.radius > 0)
        ? (p.radius + " px (DWM " + (p.radius <= 5 ? 4 : 8) + " px)")
        : (p.radius + " px");
    }
    if (opEl) opEl.textContent = Math.round(p.bgAlpha * 100) + "%";

    var swatchBg = document.getElementById("swatchBg");
    var swatchBgHex = document.getElementById("swatchBgHex");
    var swatchBorder = document.getElementById("swatchBorder");
    var swatchBorderHex = document.getElementById("swatchBorderHex");
    var swatchGlowRow = document.getElementById("swatchGlowRow");
    var swatchGlow = document.getElementById("swatchGlow");
    var swatchGlowHex = document.getElementById("swatchGlowHex");

    if (swatchBg) swatchBg.style.background = p.bg;
    if (swatchBgHex) swatchBgHex.textContent = p.bg;
    if (swatchBorder) swatchBorder.style.background = p.borderThick > 0 ? p.borderColor : "transparent";
    if (swatchBorderHex) swatchBorderHex.textContent = p.borderThick > 0 ? p.borderColor : S.borderNone;
    if (swatchGlowRow) {
      swatchGlowRow.classList.toggle("hidden", !p.glow);
      if (p.glow && swatchGlow) swatchGlow.style.background = p.glowColor;
      if (p.glow && swatchGlowHex) swatchGlowHex.textContent = p.glowColor;
    }

    var posEl = document.getElementById("presetPosCount");
    if (posEl && list.length) {
      var idx = 0;
      for (var k = 0; k < list.length; k++) {
        if (list[k].id === p.id) { idx = k; break; }
      }
      posEl.textContent = (idx + 1) + " / " + list.length;
    }

    var cards = document.querySelectorAll(".preset-card");
    for (var i = 0; i < cards.length; i++) {
      var isAct = cards[i].getAttribute("data-preset-id") === p.id;
      cards[i].classList.toggle("is-active", isAct);
      cards[i].setAttribute("aria-pressed", isAct ? "true" : "false");
    }
  }

  function stepPreset(delta) {
    var list = getFilteredPresets();
    if (!list.length) return;
    var cur = 0;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === state.activePresetId) { cur = i; break; }
    }
    var next = (cur + delta + list.length) % list.length;
    state.activePresetId = list[next].id;
    renderActivePreset();
    var activeCard = presetRail && presetRail.querySelector('.preset-card[data-preset-id="' + state.activePresetId + '"]');
    if (activeCard && activeCard.scrollIntoView) {
      activeCard.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "nearest", inline: "nearest" });
    }
  }

  function renderPresetRail() {
    if (!presetRail) return;
    presetRail.innerHTML = "";
    var list = getFilteredPresets();
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preset-card" + (p.id === state.activePresetId ? " is-active" : "");
      btn.setAttribute("data-preset-id", p.id);
      btn.setAttribute("aria-pressed", p.id === state.activePresetId ? "true" : "false");

      var thumb = document.createElement("div");
      thumb.className = "preset-thumb";
      var thumbImg = document.createElement("img");
      thumbImg.src = PREFIX + "assets/screenshots/presets/preset-" + p.id + ".webp?v=" + ASSET_REV;
      thumbImg.alt = "";
      thumbImg.width = 960;
      thumbImg.height = 660;
      thumbImg.loading = "lazy";
      thumbImg.decoding = "async";
      thumb.appendChild(thumbImg);

      var foot = document.createElement("div");
      foot.className = "preset-card-foot";
      var nm = document.createElement("span");
      nm.className = "preset-card-name";
      nm.textContent = p.name;
      nm.title = p.name;
      var tierBadge = document.createElement("span");
      tierBadge.className = "tier-tag " + (p.tier === "free" ? "is-free" : "is-pro");
      tierBadge.textContent = p.tier === "free" ? "FREE" : "PRO";
      foot.appendChild(nm);
      foot.appendChild(tierBadge);
      btn.appendChild(thumb);
      btn.appendChild(foot);
      presetRail.appendChild(btn);
    }
    if (!list.some(function (x) { return x.id === state.activePresetId; }) && list.length) {
      state.activePresetId = list[0].id;
    }
    renderActivePreset();
  }
  renderPresetRail();

  /* Performance Task Manager Switch */
  function setPerfMode(mode) {
    state.perfMode = mode === "bg" ? "bg" : "visible";
    var isBg = state.perfMode === "bg";
    var isPl = LANG === "pl";
    var visBtn = document.getElementById("perfModeVisBtn");
    var bgBtn = document.getElementById("perfModeBgBtn");
    if (visBtn) { visBtn.classList.toggle("active", !isBg); visBtn.setAttribute("aria-pressed", !isBg ? "true" : "false"); }
    if (bgBtn) { bgBtn.classList.toggle("active", isBg); bgBtn.setAttribute("aria-pressed", isBg ? "true" : "false"); }
    var shotBtn = document.getElementById("perfShotBtn");
    if (shotBtn) shotBtn.setAttribute("data-lightbox-index", isBg ? "10" : "9");
    var shotImg = document.getElementById("perfShotImg");
    if (shotImg) {
      shotImg.src = PREFIX + (isBg ? "assets/screenshots/09b-idle-background-en.png?v=" + ASSET_REV : "assets/screenshots/09-idle-performance-en.png?v=" + ASSET_REV);
      shotImg.alt = isBg ? S.perfAltBg : S.perfAltVisible;
    }
    var cpuEl = document.getElementById("perfCpuVal");
    var ramEl = document.getElementById("perfRamVal");
    var diskEl = document.getElementById("perfDiskVal");
    if (cpuEl) cpuEl.textContent = "0%";
    if (ramEl) ramEl.textContent = isBg ? (isPl ? "ok. 3,1 MB" : "~3.1 MB") : (isPl ? "ok. 27,7 MB" : "~27.7 MB");
    if (diskEl) diskEl.textContent = "0 MB/s";
  }

  /* Compare Table Filter (static rows stay in DOM) */
  function applyCompareFilter(filter) {
    state.compareFilter = filter === "pro" ? "pro" : "all";
    var allRows = document.querySelectorAll("#compareTableBody tr.compare-row");
    for (var i = 0; i < allRows.length; i++) {
      var isDiff = allRows[i].getAttribute("data-diff") === "1";
      allRows[i].classList.toggle("hidden", state.compareFilter === "pro" && !isDiff);
    }
    var btns = document.querySelectorAll("[data-compare-filter]");
    for (var b = 0; b < btns.length; b++) {
      var act = btns[b].getAttribute("data-compare-filter") === state.compareFilter;
      btns[b].classList.toggle("active", act);
      btns[b].setAttribute("aria-pressed", act ? "true" : "false");
    }
  }

  /* FAQ Tabs & Accordion (all 12 remain in DOM for SEO) */
  function setFaqTab(tabId) {
    state.faqTab = tabId;
    var tabs = document.querySelectorAll("[data-faq-tab]");
    var activeTabBtn = null;
    for (var t = 0; t < tabs.length; t++) {
      var act = tabs[t].getAttribute("data-faq-tab") === tabId;
      tabs[t].classList.toggle("active", act);
      tabs[t].setAttribute("aria-selected", act ? "true" : "false");
      tabs[t].setAttribute("tabindex", act ? "0" : "-1");
      if (act) activeTabBtn = tabs[t];
    }
    var listEl = document.getElementById("faqList");
    if (listEl && activeTabBtn) listEl.setAttribute("aria-labelledby", activeTabBtn.id);
    var items = document.querySelectorAll(".faq-item[data-faq-group]");
    var firstInGroup = true;
    for (var i = 0; i < items.length; i++) {
      var match = items[i].getAttribute("data-faq-group") === tabId;
      items[i].classList.toggle("is-group-hidden", !match);
      if (match) {
        setFaqItemOpen(items[i], firstInGroup);
        firstInGroup = false;
      }
    }
  }

  function setFaqItemOpen(item, open) {
    item.classList.toggle("is-open", open);
    var btn = item.querySelector(".faq-q-btn");
    var icon = item.querySelector(".faq-icon");
    var panel = item.querySelector(".faq-a-panel");
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (icon) icon.textContent = open ? "−" : "+";
    if (panel) panel.hidden = !open;
  }

  /* SmartScreen Modal */
  var ssModal = document.getElementById("smartscreenModal");
  var ssLastFocus = null;
  function openSmartScreenModal(trigger) {
    if (!ssModal) return;
    ssLastFocus = trigger || document.activeElement;
    ssModal.classList.remove("hidden");
    document.body.classList.add("modal-open");
    var closeBtn = document.getElementById("ssModalCloseBtn");
    if (closeBtn) closeBtn.focus();
  }
  function closeSmartScreenModal() {
    if (!ssModal) return;
    ssModal.classList.add("hidden");
    document.body.classList.remove("modal-open");
    if (ssLastFocus && ssLastFocus.focus) ssLastFocus.focus();
  }

  /* Lightbox */
  var lbModal = document.getElementById("lightboxModal");
  var lbMedia = document.getElementById("lightboxMedia");
  var lbImg = document.getElementById("lightboxImg");
  var lbCaption = document.getElementById("lightboxCaption");
  var lbCounter = document.getElementById("lbCounter");
  var lbZoomReset = document.getElementById("lbZoomResetBtn");
  var lbZoomIn = document.getElementById("lbZoomInBtn");
  var lbZoomOut = document.getElementById("lbZoomOutBtn");
  var lbPrev = document.getElementById("lbPrevBtn");
  var lbNext = document.getElementById("lbNextBtn");
  var lbScale = 1, lbTx = 0, lbTy = 0, lbDragging = false, lbStartX = 0, lbStartY = 0;
  var lbLastFocus = null;

  function applyLbTransform() {
    if (!lbImg || !lbMedia) return;
    var mw = lbMedia.clientWidth || 1;
    var mh = lbMedia.clientHeight || 1;
    var bw = lbImg.offsetWidth || mw;
    var bh = lbImg.offsetHeight || mh;
    var maxX = Math.max(0, (bw * lbScale - mw) / 2);
    var maxY = Math.max(0, (bh * lbScale - mh) / 2);
    lbTx = Math.max(-maxX, Math.min(maxX, lbTx));
    lbTy = Math.max(-maxY, Math.min(maxY, lbTy));
    lbImg.style.transform = "translate3d(" + lbTx.toFixed(1) + "px, " + lbTy.toFixed(1) + "px, 0) scale(" + lbScale.toFixed(3) + ")";
    lbMedia.classList.toggle("is-zoomed", lbScale > 1.02);
    if (lbZoomReset) lbZoomReset.textContent = Math.round(lbScale * 100) + "%";
    if (lbZoomOut) lbZoomOut.disabled = lbScale <= 1.02;
    if (lbZoomIn) lbZoomIn.disabled = lbScale >= 3.98;
  }
  function resetLbZoom() { lbScale = 1; lbTx = 0; lbTy = 0; applyLbTransform(); }
  function renderLightboxSlide() {
    var s = SLIDES[state.lightboxIndex];
    if (!s || !lbImg) return;
    lbImg.src = s.src;
    lbImg.alt = s.caption;
    if (lbCaption) lbCaption.textContent = s.caption;
    if (lbCounter) lbCounter.textContent = (state.lightboxIndex + 1) + " / " + SLIDES.length;
    if (lbPrev) lbPrev.classList.remove("hidden");
    if (lbNext) lbNext.classList.remove("hidden");
    if (lbCounter) lbCounter.classList.remove("hidden");
    resetLbZoom();
  }
  function openLightbox(idx, trigger) {
    if (!lbModal || !SLIDES.length) return;
    state.customLightbox = false;
    lbLastFocus = trigger || document.activeElement;
    state.lightboxIndex = (idx + SLIDES.length) % SLIDES.length;
    lbModal.classList.remove("hidden");
    document.body.classList.add("lb-open");
    renderLightboxSlide();
    var closeBtn = document.getElementById("lbCloseBtn");
    if (closeBtn) closeBtn.focus();
  }
  function openCustomLightbox(src, caption, trigger) {
    if (!lbModal || !lbImg) return;
    state.customLightbox = true;
    state.lightboxIndex = 0;
    lbLastFocus = trigger || document.activeElement;
    lbImg.src = src;
    lbImg.alt = caption;
    if (lbCaption) lbCaption.textContent = caption;
    if (lbPrev) lbPrev.classList.add("hidden");
    if (lbNext) lbNext.classList.add("hidden");
    if (lbCounter) lbCounter.classList.add("hidden");
    lbModal.classList.remove("hidden");
    document.body.classList.add("lb-open");
    resetLbZoom();
    var closeBtn = document.getElementById("lbCloseBtn");
    if (closeBtn) closeBtn.focus();
  }
  function closeLightbox() {
    if (!lbModal) return;
    lbModal.classList.add("hidden");
    document.body.classList.remove("lb-open");
    state.lightboxIndex = -1;
    state.customLightbox = false;
    if (lbLastFocus && lbLastFocus.focus) lbLastFocus.focus();
  }
  if (lbMedia) {
    lbMedia.addEventListener("pointerdown", function (ev) {
      if (lbScale <= 1.02) return;
      lbDragging = true;
      lbStartX = ev.clientX - lbTx;
      lbStartY = ev.clientY - lbTy;
      lbMedia.classList.add("is-dragging");
      lbMedia.setPointerCapture(ev.pointerId);
    });
    lbMedia.addEventListener("pointermove", function (ev) {
      if (!lbDragging) return;
      lbTx = ev.clientX - lbStartX;
      lbTy = ev.clientY - lbStartY;
      applyLbTransform();
    });
    lbMedia.addEventListener("pointerup", function () {
      lbDragging = false;
      lbMedia.classList.remove("is-dragging");
    });
    lbMedia.addEventListener("dblclick", function () {
      if (lbScale > 1.02) resetLbZoom();
      else { lbScale = 2; applyLbTransform(); }
    });
    lbMedia.addEventListener("wheel", function (ev) {
      ev.preventDefault();
      var delta = ev.deltaY < 0 ? 0.25 : -0.25;
      lbScale = Math.max(1, Math.min(4, lbScale + delta));
      applyLbTransform();
    }, { passive: false });
  }

  /* Inline & Modal Videos */
  function pauseInlineVideo(frameId) {
    var frame = frameId ? document.getElementById(frameId) : null;
    if (!frame) return;
    var vid = frame.querySelector(".inline-video-el");
    if (vid && !vid.paused) vid.pause();
  }
  function pauseAllInlineVideos(exceptId) {
    var frames = document.querySelectorAll(".inline-video-frame");
    for (var i = 0; i < frames.length; i++) {
      if (exceptId && frames[i].id === exceptId) continue;
      pauseInlineVideo(frames[i].id);
    }
  }
  function playInlineVideo(frameId) {
    var frame = frameId ? document.getElementById(frameId) : null;
    if (!frame) return;
    var vid = frame.querySelector(".inline-video-el");
    var src = frame.getAttribute("data-inline-video-src") || "";
    var poster = frame.getAttribute("data-inline-video-poster") || "";
    if (!vid || !src) return;
    pauseAllInlineVideos(frameId);
    if (!vid.getAttribute("src")) {
      if (poster) vid.setAttribute("poster", poster);
      vid.src = src;
    }
    vid.classList.remove("hidden");
    frame.classList.add("is-playing");
    var pp = vid.play();
    if (pp && pp.catch) pp.catch(function () {});
  }

  function setThemeMode(mode) {
    var next = (mode === "shots" || mode === "video") ? mode : "live";
    var liveBtn = document.getElementById("presetModeLiveBtn");
    var shotsBtn = document.getElementById("presetModeShotsBtn");
    var videoBtn = document.getElementById("presetModeVideoBtn");
    var liveArea = document.getElementById("presetLiveArea");
    var shotsArea = document.getElementById("presetShotsArea");
    var videoArea = document.getElementById("presetVideoArea");
    if (liveBtn) { liveBtn.classList.toggle("active", next === "live"); liveBtn.setAttribute("aria-pressed", next === "live" ? "true" : "false"); }
    if (shotsBtn) { shotsBtn.classList.toggle("active", next === "shots"); shotsBtn.setAttribute("aria-pressed", next === "shots" ? "true" : "false"); }
    if (videoBtn) { videoBtn.classList.toggle("active", next === "video"); videoBtn.setAttribute("aria-pressed", next === "video" ? "true" : "false"); }
    if (liveArea) liveArea.classList.toggle("hidden", next !== "live");
    if (shotsArea) shotsArea.classList.toggle("hidden", next !== "shots");
    if (videoArea) videoArea.classList.toggle("hidden", next !== "video");
    if (next !== "video") pauseInlineVideo("presetsGlowPlayer");
  }

  var videoModal = document.getElementById("videoModal");
  var videoPlayer = document.getElementById("videoModalPlayer");
  var videoTitleEl = document.getElementById("videoModalTitle");
  var videoLastFocus = null;
  function openVideoModal(trigger) {
    if (!videoModal || !videoPlayer || !trigger) return;
    pauseAllInlineVideos("");
    videoLastFocus = trigger;
    var src = trigger.getAttribute("data-video-src") || "";
    var poster = trigger.getAttribute("data-video-poster") || "";
    var titleKey = trigger.getAttribute("data-video-title-key") || "";
    if (videoTitleEl) videoTitleEl.textContent = (titleKey && S[titleKey]) ? S[titleKey] : "";
    if (poster) videoPlayer.setAttribute("poster", poster);
    else videoPlayer.removeAttribute("poster");
    videoPlayer.src = src;
    videoModal.classList.remove("hidden");
    document.body.classList.add("lb-open");
    var pp = videoPlayer.play();
    if (pp && pp.catch) pp.catch(function () {});
    var closeBtn = document.getElementById("videoModalCloseBtn");
    if (closeBtn) closeBtn.focus();
  }
  function closeVideoModal() {
    if (!videoModal || !videoPlayer) return;
    videoPlayer.pause();
    videoPlayer.removeAttribute("src");
    videoPlayer.load();
    videoModal.classList.add("hidden");
    document.body.classList.remove("lb-open");
    if (videoLastFocus && videoLastFocus.focus) videoLastFocus.focus();
  }

  /* Theme Gallery Collection Switch */
  var themeGalleryImg = document.getElementById("themeGalleryImg");
  var themeGalleryBtn = document.getElementById("themeGalleryBtn");
  function setThemeShotVariant(variant) {
    var darkTab = document.getElementById("shotDarkTab");
    var lightTab = document.getElementById("shotLightTab");
    var colorTab = document.getElementById("shotColorTab");
    if (darkTab) { darkTab.classList.toggle("active", variant === "dark"); darkTab.setAttribute("aria-pressed", variant === "dark" ? "true" : "false"); }
    if (lightTab) { lightTab.classList.toggle("active", variant === "light"); lightTab.setAttribute("aria-pressed", variant === "light" ? "true" : "false"); }
    if (colorTab) { colorTab.classList.toggle("active", variant === "colorful"); colorTab.setAttribute("aria-pressed", variant === "colorful" ? "true" : "false"); }
    var lbIdx = variant === "light" ? "7" : (variant === "colorful" ? "8" : "6");
    var nextFile = PREFIX + (variant === "light" ? "assets/screenshots/06b-presets-light.webp" : (variant === "colorful" ? "assets/screenshots/06c-presets-colorful.webp" : "assets/screenshots/06-presets-dark.webp")) + "?v=" + ASSET_REV;
    if (themeGalleryBtn) themeGalleryBtn.setAttribute("data-lightbox-index", lbIdx);
    if (themeGalleryImg) {
      themeGalleryImg.classList.add("is-switching");
      setTimeout(function () {
        themeGalleryImg.src = nextFile;
        themeGalleryImg.classList.remove("is-switching");
      }, 90);
    }
  }

  /* Global Click Delegation */
  document.addEventListener("click", function (ev) {
    var dlHelperClose = ev.target.closest("[data-dl-helper-close]");
    if (dlHelperClose) {
      var targetHelperId = dlHelperClose.getAttribute("data-dl-helper-close");
      var targetHelperEl = targetHelperId ? document.getElementById(targetHelperId) : null;
      if (targetHelperEl) targetHelperEl.classList.add("hidden");
      return;
    }

    var dlLink = ev.target.closest("[data-dl-kind='setup']");
    if (dlLink) {
      if (dlLink.closest("#download-cta") && closingDlHelper) {
        closingDlHelper.classList.remove("hidden");
      } else if (dlHelper) {
        dlHelper.classList.remove("hidden");
      }
    }

    var heroModeBtn = ev.target.closest("[data-hero-mode]");
    if (heroModeBtn) { setHeroMode(heroModeBtn.getAttribute("data-hero-mode")); return; }

    var catBtn = ev.target.closest("[data-preset-cat]");
    if (catBtn) {
      state.presetCat = catBtn.getAttribute("data-preset-cat");
      var allCat = document.querySelectorAll("[data-preset-cat]");
      for (var i = 0; i < allCat.length; i++) {
        var act = allCat[i] === catBtn;
        allCat[i].classList.toggle("active", act);
        allCat[i].setAttribute("aria-selected", act ? "true" : "false");
        allCat[i].setAttribute("tabindex", act ? "0" : "-1");
      }
      renderPresetRail();
      return;
    }

    var pCard = ev.target.closest(".preset-card[data-preset-id]");
    if (pCard) { state.activePresetId = pCard.getAttribute("data-preset-id"); renderActivePreset(); return; }
    if (ev.target.closest("#presetPrevBtn")) { stepPreset(-1); return; }
    if (ev.target.closest("#presetNextBtn")) { stepPreset(1); return; }

    if (ev.target.closest("#livePresetZoomBtn")) {
      var p = findPreset(state.activePresetId);
      if (p) {
        openCustomLightbox(
          PREFIX + "assets/screenshots/presets/preset-" + p.id + ".webp?v=" + ASSET_REV,
          p.name + S.presetAltSuffix,
          ev.target.closest("#livePresetZoomBtn")
        );
      }
      return;
    }

    if (ev.target.closest("#presetModeLiveBtn")) { setThemeMode("live"); return; }
    if (ev.target.closest("#presetModeShotsBtn")) { setThemeMode("shots"); return; }
    if (ev.target.closest("#presetModeVideoBtn")) { setThemeMode("video"); return; }

    var inlinePlayBtn = ev.target.closest("[data-inline-play]");
    if (inlinePlayBtn) { playInlineVideo(inlinePlayBtn.getAttribute("data-inline-play")); return; }

    var shotVar = ev.target.closest("[data-theme-variant]");
    if (shotVar) { setThemeShotVariant(shotVar.getAttribute("data-theme-variant")); return; }

    var perfVar = ev.target.closest("[data-perf-mode]");
    if (perfVar) { setPerfMode(perfVar.getAttribute("data-perf-mode")); return; }

    var shaBtn = ev.target.closest("[data-copy-sha]");
    if (shaBtn) { copyText(shaBtn.getAttribute("data-copy-sha"), shaBtn, S.vtCopySha, S.vtCopiedSha); return; }

    if (ev.target.closest("#shareSiteLinkBtn, [data-share-site-link]")) {
      var url = DATA.canonicalUrl || window.location.href;
      if (navigator.share) {
        navigator.share({ title: S.mobileShareTitle, text: S.mobileShareText, url: url }).catch(function (err) {
          if (err && err.name === "AbortError") return;
          copyText(url, null, "", "");
          showToast(S.toastLinkCopied);
        });
      } else {
        copyText(url, null, "", "");
        showToast(S.toastLinkCopied);
      }
      return;
    }

    if (ev.target.closest("#ssCopyCmdBtn")) {
      copyText(S.ssHashCmd, ev.target.closest("#ssCopyCmdBtn"), S.ssCopy, "✓");
      return;
    }

    var cmpBtn = ev.target.closest("[data-compare-filter]");
    if (cmpBtn) { applyCompareFilter(cmpBtn.getAttribute("data-compare-filter")); return; }

    var faqTab = ev.target.closest("[data-faq-tab]");
    if (faqTab) { setFaqTab(faqTab.getAttribute("data-faq-tab")); return; }

    var faqBtn = ev.target.closest(".faq-q-btn");
    if (faqBtn) {
      var item = faqBtn.closest(".faq-item");
      if (item) setFaqItemOpen(item, !item.classList.contains("is-open"));
      return;
    }

    var ssOpen = ev.target.closest("[data-open-smartscreen]");
    if (ssOpen) { openSmartScreenModal(ssOpen); return; }
    if (ev.target.closest("#ssModalCloseBtn") || ev.target === ssModal || ev.target.closest("#ssModalSecLink")) {
      closeSmartScreenModal();
      return;
    }

    var vidTrigger = ev.target.closest("[data-video-src]");
    if (vidTrigger) { openVideoModal(vidTrigger); return; }
    if (ev.target.closest("#videoModalCloseBtn") || ev.target === videoModal) {
      closeVideoModal();
      return;
    }

    var lbTrigger = ev.target.closest("[data-lightbox-index]");
    if (lbTrigger) {
      openLightbox(parseInt(lbTrigger.getAttribute("data-lightbox-index"), 10) || 0, lbTrigger);
      return;
    }
    if (ev.target.closest("#lbCloseBtn") || ev.target === lbModal) { closeLightbox(); return; }
    if (!state.customLightbox && ev.target.closest("#lbPrevBtn")) {
      state.lightboxIndex = (state.lightboxIndex - 1 + SLIDES.length) % SLIDES.length;
      renderLightboxSlide();
      return;
    }
    if (!state.customLightbox && ev.target.closest("#lbNextBtn")) {
      state.lightboxIndex = (state.lightboxIndex + 1) % SLIDES.length;
      renderLightboxSlide();
      return;
    }
    if (ev.target.closest("#lbZoomInBtn")) { lbScale = Math.min(4, lbScale + 0.5); applyLbTransform(); return; }
    if (ev.target.closest("#lbZoomOutBtn")) { lbScale = Math.max(1, lbScale - 0.5); applyLbTransform(); return; }
    if (ev.target.closest("#lbZoomResetBtn")) { resetLbZoom(); return; }
  });

  /* Focus Trap Helper for Active Modals / Drawer */
  function getActiveTrapContainer() {
    if (videoModal && !videoModal.classList.contains("hidden")) return videoModal;
    if (lbModal && !lbModal.classList.contains("hidden")) return lbModal;
    if (ssModal && !ssModal.classList.contains("hidden")) return ssModal;
    if (mobileDrawer && !mobileDrawer.classList.contains("hidden")) return mobileDrawer;
    return null;
  }

  function trapModalTab(ev, container) {
    var selector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';
    var raw = Array.prototype.slice.call(container.querySelectorAll(selector));
    var nodes = raw.filter(function (el) {
      return !el.classList.contains("hidden") && el.offsetParent !== null;
    });
    if (!nodes.length) return;
    var first = nodes[0];
    var last = nodes[nodes.length - 1];
    var active = document.activeElement;
    if (ev.shiftKey) {
      if (active === first || !container.contains(active)) {
        ev.preventDefault();
        last.focus();
      }
    } else if (active === last || !container.contains(active)) {
      ev.preventDefault();
      first.focus();
    }
  }

  /* WAI-ARIA Roving Tabindex Keyboard Navigation for [role="tablist"] */
  function handleTablistKeydown(ev) {
    var tab = ev.target && ev.target.closest ? ev.target.closest('[role="tab"]') : null;
    if (!tab) return;
    var tablist = tab.closest('[role="tablist"]');
    if (!tablist) return;
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    var idx = tabs.indexOf(tab);
    if (idx < 0 || tabs.length < 2) return;
    var nextIdx = -1;
    if (ev.key === "ArrowRight" || ev.key === "ArrowDown") nextIdx = (idx + 1) % tabs.length;
    else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (ev.key === "Home") nextIdx = 0;
    else if (ev.key === "End") nextIdx = tabs.length - 1;
    if (nextIdx < 0) return;
    ev.preventDefault();
    var target = tabs[nextIdx];
    target.focus();
    if (target.hasAttribute("data-faq-tab")) {
      setFaqTab(target.getAttribute("data-faq-tab"));
    } else if (target.hasAttribute("data-hero-mode")) {
      setHeroMode(target.getAttribute("data-hero-mode"));
    } else if (target.hasAttribute("data-preset-cat")) {
      target.click();
    }
  }

  /* Capture-phase keydown so Escape ALWAYS closes #videoModal even when native <video controls> has focus! */
  window.addEventListener("keydown", function (ev) {
    if (ev.key === "Tab") {
      var trapEl = getActiveTrapContainer();
      if (trapEl) {
        trapModalTab(ev, trapEl);
        return;
      }
    }
    if (ev.key === "Escape") {
      if (videoModal && !videoModal.classList.contains("hidden")) {
        ev.preventDefault();
        ev.stopPropagation();
        closeVideoModal();
        return;
      }
      if (state.lightboxIndex >= 0) {
        ev.preventDefault();
        closeLightbox();
        return;
      }
      if (ssModal && !ssModal.classList.contains("hidden")) {
        ev.preventDefault();
        closeSmartScreenModal();
        return;
      }
      if (mobileDrawer && !mobileDrawer.classList.contains("hidden")) {
        setDrawerOpen(false);
        return;
      }
    }
    if (state.lightboxIndex >= 0 && !state.customLightbox) {
      if (ev.key === "ArrowLeft") { state.lightboxIndex = (state.lightboxIndex - 1 + SLIDES.length) % SLIDES.length; renderLightboxSlide(); }
      else if (ev.key === "ArrowRight") { state.lightboxIndex = (state.lightboxIndex + 1) % SLIDES.length; renderLightboxSlide(); }
      else if (ev.key === "+" || ev.key === "=") { lbScale = Math.min(4, lbScale + 0.5); applyLbTransform(); }
      else if (ev.key === "-") { lbScale = Math.max(1, lbScale - 0.5); applyLbTransform(); }
      else if (ev.key === "0") { resetLbZoom(); }
      return;
    }
    if (ev.key === "ArrowLeft" || ev.key === "ArrowRight" || ev.key === "ArrowUp" || ev.key === "ArrowDown" || ev.key === "Home" || ev.key === "End") {
      handleTablistKeydown(ev);
    }
    if (ev.altKey && (ev.code === "Backquote" || ev.key === "`" || ev.key === "~")) {
      var noModal = (!videoModal || videoModal.classList.contains("hidden")) && (!ssModal || ssModal.classList.contains("hidden")) && state.lightboxIndex < 0;
      if (noModal) {
        ev.preventDefault();
        triggerQfToggle();
      }
    }
  }, true);

  function parsePriceValue(str) {
    var raw = String(str || "").trim();
    var usd = raw.match(/^\$\s*([0-9]+(?:[.,][0-9]+)?)$/);
    if (usd) {
      var uv = parseFloat(usd[1].replace(",", "."));
      return isFinite(uv) && uv > 0 ? { currency: "USD", amount: uv } : null;
    }
    var pln = raw.match(/^([0-9]+(?:[.,][0-9]+)?)\s*(?:zł|PLN)$/i);
    if (pln) {
      var pv = parseFloat(pln[1].replace(",", "."));
      return isFinite(pv) && pv > 0 ? { currency: "PLN", amount: pv } : null;
    }
    return null;
  }

  function formatPerPcBundle(p1Str, p3Str) {
    var a1 = parsePriceValue(p1Str);
    var a3 = parsePriceValue(p3Str);
    if (a1 && a3 && a1.currency === a3.currency && S.proPerPcTpl) {
      var perVal = a3.amount / 3;
      var perStr = a3.currency === "PLN"
        ? (perVal.toFixed(2).replace(".", ",") + " zł")
        : ("$" + perVal.toFixed(2));
      var pct = Math.max(0, Math.round((1 - a3.amount / (a1.amount * 3)) * 100));
      return S.proPerPcTpl.replace("{p3}", p3Str).replace("{per}", perStr).replace("{pct}", String(pct));
    }
    return (S.proBundleSimpleTpl || "{p3}").replace("{p3}", p3Str);
  }

  function formatBytesSize(bytes, isPl) {
    var n = Number(bytes);
    if (!isFinite(n) || n <= 0) return "";
    if (n >= 1024 * 1024) {
      var mb = (n / (1024 * 1024)).toFixed(2);
      return (isPl ? mb.replace(".", ",") : mb) + " MB";
    }
    if (n >= 1024) {
      return Math.round(n / 1024) + " KB";
    }
    return Math.round(n) + " B";
  }

  function isSafeReleaseUrl(val) {
    var s = String(val || "").trim();
    return /^https:\/\/[^\s]+$/i.test(s) || /^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?\/[^\s]*$/i.test(s);
  }

  function applyStableRelease(sr, isPl) {
    if (!sr || typeof sr !== "object") return;
    var rawVer = String(sr.version || "").trim().replace(/^v/i, "");
    var hasVer = /^[0-9]+(?:\.[0-9]+){1,3}(?:-[a-zA-Z0-9._-]+)?$/.test(rawVer);
    if (hasVer) {
      var verSlots = document.querySelectorAll('[data-ver-slot="prefixed"]');
      for (var i = 0; i < verSlots.length; i++) {
        verSlots[i].textContent = "v" + rawVer;
      }
      if (DATA.githubRepoUrl) {
        var relLinks = document.querySelectorAll("[data-releases-link]");
        var nextRelHref = DATA.githubRepoUrl + "/releases/tag/v" + encodeURIComponent(rawVer);
        for (var r = 0; r < relLinks.length; r++) {
          relLinks[r].setAttribute("href", nextRelHref);
        }
      }
    }

    if (isSafeReleaseUrl(sr.installer_url)) {
      var setupLinks = document.querySelectorAll('[data-dl-kind="setup"]');
      for (var s = 0; s < setupLinks.length; s++) {
        setupLinks[s].setAttribute("href", String(sr.installer_url).trim());
      }
    }
    if (isSafeReleaseUrl(sr.portable_url)) {
      var portLinks = document.querySelectorAll('[data-dl-kind="portable"]');
      for (var p = 0; p < portLinks.length; p++) {
        portLinks[p].setAttribute("href", String(sr.portable_url).trim());
      }
    }

    var setupSizeText = formatBytesSize(sr.installer_size, isPl);
    if (setupSizeText) {
      var setupSizeSlots = document.querySelectorAll('[data-size-slot="setup"]');
      for (var ss = 0; ss < setupSizeSlots.length; ss++) {
        setupSizeSlots[ss].textContent = setupSizeText;
      }
    }
    var portableSizeText = formatBytesSize(sr.portable_size, isPl);
    if (portableSizeText) {
      var portSizeSlots = document.querySelectorAll('[data-size-slot="portable"]');
      for (var ps = 0; ps < portSizeSlots.length; ps++) {
        portSizeSlots[ps].textContent = portableSizeText;
      }
    }

    function updateManifestRow(kind, fileName, shaRaw, vtUrl) {
      var row = document.querySelector('.manifest-row[data-manifest-id="' + kind + '"]');
      if (!row) return;
      if (hasVer && fileName) {
        var nameEl = row.querySelector(".manifest-name");
        if (nameEl) nameEl.textContent = fileName;
      }
      var sha = String(shaRaw || "").trim().toLowerCase();
      if (/^[a-f0-9]{64}$/.test(sha)) {
        var shortEl = row.querySelector(".vt-hash-short");
        if (shortEl) {
          shortEl.setAttribute("title", sha);
          shortEl.textContent = sha.slice(0, 8) + "\u2026" + sha.slice(-8);
        }
        var copyBtn = row.querySelector("[data-copy-sha]");
        if (copyBtn) {
          copyBtn.setAttribute("data-copy-sha", sha);
        }
        var vtLink = row.querySelector(".vt-text-link");
        if (vtLink) {
          if (isSafeReleaseUrl(vtUrl)) {
            vtLink.setAttribute("href", String(vtUrl).trim());
          } else {
            vtLink.setAttribute("href", "https://www.virustotal.com/gui/file/" + sha);
          }
        }
      } else if (isSafeReleaseUrl(vtUrl)) {
        var vtOnlyLink = row.querySelector(".vt-text-link");
        if (vtOnlyLink) {
          vtOnlyLink.setAttribute("href", String(vtUrl).trim());
        }
      }
    }

    updateManifestRow(
      "portable",
      hasVer ? ("Folden-v" + rawVer + "-Portable.zip") : "",
      sr.portable_sha256,
      sr.vt_portable_url
    );
    updateManifestRow(
      "setup",
      hasVer ? ("Folden-v" + rawVer + "-Setup.exe") : "",
      sr.installer_sha256,
      sr.vt_installer_url
    );
  }

  /* Non-blocking background sync with Worker /v1/site/config (preserves static PLN fallback & avoids flash) */
  if (typeof fetch === "function" && DATA.workerOrigin) {
    fetch(DATA.workerOrigin + "/v1/site/config", { mode: "cors", credentials: "omit" })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (cfg) {
        if (!cfg || !cfg.ok) return;
        var isPl = LANG === "pl";

        // Optional announcement banner
        var b = cfg.banner;
        var bannerEl = document.getElementById("siteBanner");
        if (b && b.enabled && bannerEl) {
          var bText = isPl ? (b.pl || b.en) : (b.en || b.pl);
          if (bText) {
            bannerEl.textContent = bText;
            bannerEl.classList.toggle("is-warn", b.severity === "warn");
            bannerEl.classList.remove("hidden");
          }
        }

        // Dynamic stable_release sync (version, URLs, file sizes, SHA-256, VirusTotal links)
        if (cfg.stable_release) {
          applyStableRelease(cfg.stable_release, isPl);
        }

        var buy = cfg.buy;
        if (!buy) return;
        var p1El = document.getElementById("proPriceMain");
        var suffixEl = document.getElementById("proPriceSuffix");
        var altEl = document.getElementById("proPriceAlt");
        var taxEl = document.getElementById("proPriceTax");
        var badgeEl = document.getElementById("proBadge");
        var ctaEl = document.getElementById("proCtaBtn");
        var omniEl = document.getElementById("proPriceOmnibus");
        var trustStripEl = document.querySelector(".pricing-trust-strip");
        var archPriceEl = document.getElementById("archComparePrice");

        if (buy.mode === "coming_soon") {
          if (badgeEl && S.proBadgeSoon) badgeEl.textContent = S.proBadgeSoon;
          if (p1El && S.proPriceSoon) p1El.textContent = S.proPriceSoon;
          if (suffixEl) suffixEl.classList.add("hidden");
          if (altEl && S.proPriceAltSoon) altEl.textContent = S.proPriceAltSoon;
          if (ctaEl && S.proCtaSoon) ctaEl.textContent = S.proCtaSoon;
          if (taxEl) taxEl.classList.add("hidden");
          if (omniEl) omniEl.classList.add("hidden");
          if (trustStripEl) trustStripEl.classList.add("hidden");
          if (archPriceEl && S.comparePricingSoon) archPriceEl.textContent = S.comparePricingSoon;
          return;
        }

        if (buy.mode === "launch" || buy.mode === "regular") {
          if (trustStripEl) trustStripEl.classList.remove("hidden");
          // On /pl/, never overwrite static PLN prices with USD when price_1pc_pln is empty
          var p1 = isPl ? (buy.price_1pc_pln || "") : (buy.price_1pc || "");
          var p3 = isPl ? (buy.price_3pc_pln || "") : (buy.price_3pc || "");
          var effectiveP1 = p1 || (p1El ? p1El.textContent : "");
          if (suffixEl) suffixEl.classList.remove("hidden");
          if (p1 && p1El) p1El.textContent = p1;
          if (p1 && archPriceEl && S.comparePricingTpl) {
            archPriceEl.textContent = S.comparePricingTpl.replace("{p1}", p1);
          }
          if (badgeEl) {
            var nextBadge = buy.mode === "launch" ? S.proBadgeLaunch : S.proBadgeAvail;
            if (nextBadge && badgeEl.textContent !== nextBadge) badgeEl.textContent = nextBadge;
          }
          if (ctaEl && S.proCtaBuy) ctaEl.textContent = S.proCtaBuy;
          if (taxEl) {
            var rawTaxMode = String(buy.tax_mode || "").trim().toLowerCase();
            var taxMode = (rawTaxMode === "inclusive" || rawTaxMode === "exclusive" || rawTaxMode === "location")
              ? rawTaxMode
              : (buy.prices_include_tax ? "inclusive" : "location");
            var taxText = "";
            if (taxMode === "inclusive") {
              taxText = S.proTaxInclusive || "";
            } else if (taxMode === "exclusive") {
              taxText = S.proTaxExclusive || "";
            } else {
              var isPlnPrice = /zł|pln/i.test(effectiveP1);
              taxText = isPlnPrice ? (S.proTaxLocationPln || "") : (S.proTaxLocationUsd || "");
            }
            if (taxText) taxEl.textContent = taxText;
            taxEl.classList.remove("hidden");
          }
          var low1 = isPl ? (buy.lowest_30d_1pc_pln || "") : (buy.lowest_30d_1pc || "");
          var low3 = isPl ? (buy.lowest_30d_3pc_pln || "") : (buy.lowest_30d_3pc || "");
          if ((low1 || low3) && omniEl) {
            var omniText = (low1 && low3)
              ? ("1 PC: " + low1 + " · " + (isPl ? "3 PC: " : "3 PCs: ") + low3)
              : (low1 || ((isPl ? "3 PC: " : "3 PCs: ") + low3));
            omniEl.textContent = (isPl ? "Najniższa cena z 30 dni przed obniżką: " : "Lowest price in last 30 days: ") + omniText;
            omniEl.classList.remove("hidden");
          } else if (omniEl) {
            omniEl.classList.add("hidden");
          }
          if (p3 && altEl) {
            altEl.textContent = formatPerPcBundle(effectiveP1, p3);
          }
        }
      })
      .catch(function () {});
  }
})();
