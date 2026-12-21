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
  var ASSET_REV = DATA.assetRev || "3.8.5-r30";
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
    navToggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
    mobileDrawer.classList.toggle("hidden", !open);
    mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.classList.toggle("drawer-open", open);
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
  var dlHelperCloseBtn = document.getElementById("dlHelperCloseBtn");
  if (dlHelperCloseBtn && dlHelper) {
    dlHelperCloseBtn.addEventListener("click", function () {
      dlHelper.classList.add("hidden");
    });
  }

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
    if (radEl) radEl.textContent = p.radius + " px";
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
    if (ramEl) ramEl.textContent = isBg ? (isPl ? "3,1 MB" : "3.1 MB") : (isPl ? "27,7 MB" : "27.7 MB");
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
    var nextFile = PREFIX + (variant === "light" ? "assets/screenshots/06b-presets-light.webp" : (variant === "colorful" ? "assets/screenshots/06c-presets-colorful.webp" : "assets/screenshots/06-presets-dark.webp"));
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
    var dlLink = ev.target.closest("[data-dl-kind='setup']");
    if (dlLink && dlHelper) {
      dlHelper.classList.remove("hidden");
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

    if (ev.target.closest("#shareSiteLinkBtn")) {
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

  /* Capture-phase keydown so Escape ALWAYS closes #videoModal even when native <video controls> has focus! */
  window.addEventListener("keydown", function (ev) {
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
    if (ev.altKey && (ev.code === "Backquote" || ev.key === "`" || ev.key === "~")) {
      var noModal = (!videoModal || videoModal.classList.contains("hidden")) && (!ssModal || ssModal.classList.contains("hidden")) && state.lightboxIndex < 0;
      if (noModal) {
        ev.preventDefault();
        triggerQfToggle();
      }
    }
  }, true);

  /* Non-blocking background sync with Worker /v1/site/config (NEVER hides static prices) */
  if (typeof fetch === "function" && DATA.workerOrigin) {
    fetch(DATA.workerOrigin + "/v1/site/config", { mode: "cors", credentials: "omit" })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (cfg) {
        if (!cfg || !cfg.ok) return;

        // Optional announcement banner
        var b = cfg.banner;
        var bannerEl = document.getElementById("siteBanner");
        if (b && b.enabled && bannerEl) {
          var bText = LANG === "pl" ? (b.pl || b.en) : (b.en || b.pl);
          if (bText) {
            bannerEl.textContent = bText;
            bannerEl.classList.toggle("is-warn", b.severity === "warn");
            bannerEl.classList.remove("hidden");
          }
        }

        // Seamless live pricing refresh without hiding or CLS
        var buy = cfg.buy;
        if (buy && (buy.mode === "launch" || buy.mode === "regular")) {
          var isPl = LANG === "pl";
          var p1 = isPl && buy.price_1pc_pln ? buy.price_1pc_pln : buy.price_1pc;
          var p3 = isPl && buy.price_3pc_pln ? buy.price_3pc_pln : buy.price_3pc;
          var p1El = document.getElementById("proPriceMain");
          var badgeEl = document.getElementById("proBadge");
          var ctaEl = document.getElementById("proCtaBtn");
          if (p1 && p1El) p1El.textContent = p1;
          if (badgeEl) badgeEl.textContent = buy.mode === "launch" ? S.proBadgeLaunch : S.proBadgeAvail;
          if (ctaEl) ctaEl.textContent = S.proCtaBuy;
          var low = isPl && buy.lowest_30d_1pc_pln ? buy.lowest_30d_1pc_pln : buy.lowest_30d_1pc;
          var omniEl = document.getElementById("proPriceOmnibus");
          if (low && omniEl) {
            omniEl.textContent = (isPl ? "Najniższa cena z 30 dni przed obniżką: " : "Lowest price in last 30 days: ") + low;
            omniEl.classList.remove("hidden");
          }
          if (p3) {
            var altEl = document.getElementById("proPriceAlt");
            if (altEl && altEl.textContent.indexOf(p3) === -1) {
              altEl.textContent = (isPl ? "3 PC: " : "3 PCs: ") + p3;
            }
          }
        }
      })
      .catch(function () {});
  }
})();
