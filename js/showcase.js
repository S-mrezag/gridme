/* ==========================================================================
   GridMe Showcase Controllers:
   - Interactive Feature Spotlights
   - Before / After Comparison Slider
   - OS Install Tabs + Copy Buttons
   - FAQ Accordion + Download Modal + Mobile Menu
   ========================================================================== */

(function () {
  /* ------------------------------------------------------------------------
     1. INTERACTIVE FEATURE SPOTLIGHTS
     ------------------------------------------------------------------------ */
  var spotStageTitle = document.getElementById("spotStageTitle");
  var spotStageSub = document.getElementById("spotStageSub");
  var spotCodePill = document.getElementById("spotCodePill");
  var spotVisualBox = document.getElementById("spotVisualBox");
  var spotControlsBar = document.getElementById("spotControlsBar");

  var spotState = {
    tab: "geometry",
    showAxes: true,
    showDiag: true,
    showCircles: true,
    dashed: false,
    anchorSize: 8,
    linked: true,
    logoFillOpacity: 25,
    logoFillOn: true,
    csMult: 1,
    dimMode: "WH",
    minSize: true
  };

  var SPOT_META = {
    geometry: {
      en: {
        title: "Structural Grid & True Circle Engine",
        sub: "Isolates true construction circles and straight axes directly from Bezier geometry."
      },
      fr: {
        title: "Moteur Grille & Cercles Vrais",
        sub: "Isole les vrais cercles de construction et axes droits depuis les courbes de Bézier."
      },
      ar: {
        title: "محرك الشبكة والدوائر الحقيقية",
        sub: "يستخرج الدوائر الهندسية الحقيقية ومحاور الانحناء بدقة من مسارات بيزييه."
      },
      code: "extractTrueCircles() · buildStructuralGridLines()"
    },
    links: {
      en: {
        title: "Proportional Ratio Links & Scrubbing",
        sub: "Lock Anchor Size with Handle Size & Line Stroke, or scrub numeric steppers."
      },
      fr: {
        title: "Liens de Ratio & Glissement Numérique",
        sub: "Verrouillez la taille d'ancrage avec les poignées ou ajustez par glissement horizontal."
      },
      ar: {
        title: "روابط النسب والسحب الرقمي",
        sub: "ربط حجم نقاط الارتكاز مع المقابض والخطوط أو تعديل القيم بالسحب الأفقي."
      },
      code: "syncProportionalLink() · captureAnchorHandleRatios()"
    },
    layers: {
      en: {
        title: "Logo_Fill & Logo_Stroke Sublayers",
        sub: "Separates fill and stroke paths so Fill opacity never dims the outline."
      },
      fr: {
        title: "Sous-calques Logo_Fill & Logo_Stroke",
        sub: "Sépare fond et contour afin que l'opacité du fond n'affecte jamais le contour."
      },
      ar: {
        title: "فصل طبقات Logo_Fill و Logo_Stroke",
        sub: "فصل التعبئة عن الحد كي لا تؤثر شفافية التعبئة على وضوح الخطوط."
      },
      code: "Logo/Logo_Fill · Logo/Logo_Stroke"
    },
    rules: {
      en: {
        title: "Clearspace & Dimension Callouts",
        sub: "Generates 1X/2X safe zones with W × H or Ratio dimensions and Min Size."
      },
      fr: {
        title: "Zone Sûre & Cotes de Dimensions",
        sub: "Génère des zones sûres 1X/2X avec cotes L × H ou Ratio et taille minimale."
      },
      ar: {
        title: "منطقة الأمان وخطوط الأبعاد",
        sub: "توليد منطقة أمان بنسبة 1X/2X مع قياسات العرض والارتفاع والحد الأدنى."
      },
      code: "Clearspace · Dimensions · Min Size"
    }
  };

  function renderSpot() {
    var meta = SPOT_META[spotState.tab] || SPOT_META.geometry;
    var lang = window.GridMeSiteLang || document.documentElement.getAttribute("data-lang") || "en";
    var copy = meta[lang] || meta.en;
    spotStageTitle.textContent = copy.title;
    spotStageSub.textContent = copy.sub;
    spotCodePill.textContent = meta.code;

    if (spotState.tab === "geometry") {
      var dAttr = spotState.dashed ? ' stroke-dasharray="5 4"' : "";
      var s = ['<svg viewBox="0 0 520 240" width="100%" height="230">'];
      if (spotState.showAxes) {
        s.push('<g stroke="#a855f7" stroke-opacity="0.55" stroke-width="1"' + dAttr + '>');
        s.push('<line x1="20" y1="50" x2="500" y2="50"/><line x1="20" y1="190" x2="500" y2="190"/>');
        s.push('<line x1="170" y1="10" x2="170" y2="230"/><line x1="350" y1="10" x2="350" y2="230"/>');
        s.push('</g>');
      }
      if (spotState.showDiag) {
        s.push('<g stroke="#00d4ff" stroke-opacity="0.55" stroke-width="1"' + dAttr + '>');
        s.push('<line x1="120" y1="10" x2="400" y2="230"/><line x1="400" y1="10" x2="120" y2="230"/>');
        s.push('</g>');
      }
      if (spotState.showCircles) {
        s.push('<g fill="none" stroke="#ffb703" stroke-opacity="0.8" stroke-width="1.2"' + dAttr + '>');
        s.push('<circle cx="260" cy="120" r="70"/><circle cx="260" cy="120" r="34"/>');
        s.push('</g>');
      }
      s.push('<path d="M 260 50 C 299 50 330 81 330 120 C 330 159 299 190 260 190 C 221 190 190 159 190 120 C 190 81 221 50 260 50 Z" fill="none" stroke="#ffffff" stroke-width="1.6"/>');
      s.push('<rect x="170" y="50" width="180" height="140" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1"/>');
      s.push('</svg>');
      spotVisualBox.innerHTML = s.join("");

      spotControlsBar.innerHTML =
        '<div class="spot-ctrl-group">' +
        '<button type="button" class="spot-pill-btn' + (spotState.showAxes ? " active" : "") + '" data-sg="showAxes">H / V Axes</button>' +
        '<button type="button" class="spot-pill-btn' + (spotState.showDiag ? " active" : "") + '" data-sg="showDiag">Diagonals</button>' +
        '<button type="button" class="spot-pill-btn' + (spotState.showCircles ? " active" : "") + '" data-sg="showCircles">True Circles</button>' +
        '<button type="button" class="spot-pill-btn' + (spotState.dashed ? " active" : "") + '" data-sg="dashed">Dashed</button>' +
        '</div>' +
        '<span class="mono" style="font-size:11px;color:var(--muted);">circumcircle() tolerance: ±3.2%</span>';

      spotControlsBar.querySelectorAll("[data-sg]").forEach(function (b) {
        b.addEventListener("click", function () {
          var k = b.getAttribute("data-sg");
          spotState[k] = !spotState[k];
          renderSpot();
        });
      });
    } else if (spotState.tab === "links") {
      var aSz = spotState.anchorSize;
      var hSz = spotState.linked ? Math.max(2, Math.round(aSz * (6 / 7))) : 6;
      var hLn = spotState.linked ? Number((aSz * (1 / 7)).toFixed(1)) : 1.0;

      spotVisualBox.innerHTML =
        '<svg viewBox="0 0 520 220" width="100%" height="220">' +
        '<path d="M 110 170 C 110 70 410 70 410 170" fill="none" stroke="#ffffff" stroke-width="1.6"/>' +
        '<line x1="110" y1="70" x2="410" y2="70" stroke="#00d4ff" stroke-width="' + Math.max(0.8, hLn * 1.4) + '"/>' +
        '<circle cx="110" cy="70" r="' + hSz + '" fill="#00d4ff"/>' +
        '<circle cx="410" cy="70" r="' + hSz + '" fill="#00d4ff"/>' +
        '<rect x="' + (260 - aSz) + '" y="' + (95 - aSz) + '" width="' + (aSz * 2) + '" height="' + (aSz * 2) + '" fill="#00ff79"/>' +
        '<text x="260" y="205" text-anchor="middle" fill="#8a8f98" font-family="JetBrains Mono, monospace" font-size="11">Anchor: ' + aSz + 'px  ·  Handle: ' + hSz + 'px  ·  Line: ' + hLn + 'pt</text>' +
        '</svg>';

      spotControlsBar.innerHTML =
        '<div class="spot-ctrl-group">' +
        '<button type="button" class="spot-pill-btn' + (spotState.linked ? " active" : "") + '" id="spotToggleLink">' + (spotState.linked ? "Chain Linked ✓" : "Chain Unlinked") + '</button>' +
        '</div>' +
        '<label class="spot-slider-wrap"><span>Anchor Size (' + aSz + ')</span><input type="range" min="3" max="18" value="' + aSz + '" id="spotAnchorRange" /></label>';

      document.getElementById("spotToggleLink").addEventListener("click", function () {
        spotState.linked = !spotState.linked;
        renderSpot();
      });
      document.getElementById("spotAnchorRange").addEventListener("input", function (e) {
        spotState.anchorSize = parseInt(e.target.value, 10);
        renderSpot();
      });
    } else if (spotState.tab === "layers") {
      var op = spotState.logoFillOn ? (spotState.logoFillOpacity / 100) : 0;
      spotVisualBox.innerHTML =
        '<svg viewBox="0 0 520 220" width="100%" height="220">' +
        '<g transform="translate(80, 35)">' +
        '<rect x="0" y="0" width="160" height="150" fill="#181a1c" stroke="#3a3d42"/>' +
        '<path d="M 120 35 L 75 35 C 48 35 28 53 28 75 C 28 97 48 115 75 115 L 120 115 L 120 72 L 92 72 L 92 90 L 75 90 C 65 90 57 83 57 75 C 57 67 65 60 75 60 L 120 60 Z" fill="#ff4d6d" fill-opacity="' + op + '"/>' +
        '<path d="M 120 35 L 75 35 C 48 35 28 53 28 75 C 28 97 48 115 75 115 L 120 115 L 120 72 L 92 72 L 92 90 L 75 90 C 65 90 57 83 57 75 C 57 67 65 60 75 60 L 120 60 Z" fill="none" stroke="#ffffff" stroke-width="1.8"/>' +
        '<text x="80" y="138" text-anchor="middle" fill="#8a8f98" font-family="JetBrains Mono, monospace" font-size="10">Combined Preview</text>' +
        '</g>' +
        '<g transform="translate(275, 42)" font-family="JetBrains Mono, monospace" font-size="11">' +
        '<rect x="0" y="0" width="210" height="38" fill="#181a1c" stroke="#8f283b"/>' +
        '<text x="12" y="23" fill="#ff4d6d">Logo_Fill · Opacity: ' + (spotState.logoFillOn ? spotState.logoFillOpacity + "%" : "None") + '</text>' +
        '<rect x="0" y="50" width="210" height="38" fill="#181a1c" stroke="#3a3d42"/>' +
        '<text x="12" y="73" fill="#ffffff">Logo_Stroke · Always 100%</text>' +
        '<text x="0" y="120" fill="#8a8f98" font-size="10">Fill opacity never dims stroke.</text>' +
        '</g>' +
        '</svg>';

      spotControlsBar.innerHTML =
        '<div class="spot-ctrl-group">' +
        '<button type="button" class="spot-pill-btn' + (spotState.logoFillOn ? " active" : "") + '" id="spotFillToggle">' + (spotState.logoFillOn ? "Fill Enabled" : "Fill: None") + '</button>' +
        '</div>' +
        '<label class="spot-slider-wrap"><span>Logo_Fill Opacity (' + spotState.logoFillOpacity + '%)</span><input type="range" min="0" max="100" value="' + spotState.logoFillOpacity + '" id="spotFillRange" /></label>';

      document.getElementById("spotFillToggle").addEventListener("click", function () {
        spotState.logoFillOn = !spotState.logoFillOn;
        renderSpot();
      });
      document.getElementById("spotFillRange").addEventListener("input", function (e) {
        spotState.logoFillOpacity = parseInt(e.target.value, 10);
        spotState.logoFillOn = true;
        renderSpot();
      });
    } else if (spotState.tab === "rules") {
      var pad = 16 * spotState.csMult;
      var bx = 180, by = 60, bw = 160, bh = 100;
      var topTxt = spotState.dimMode === "Ratio" ? "Ratio: 1.60 : 1" : "W: 160 px";
      var leftTxt = spotState.dimMode === "Ratio" ? "1.00" : "H: 100 px";

      spotVisualBox.innerHTML =
        '<svg viewBox="0 0 520 220" width="100%" height="220">' +
        '<rect x="' + (bx - pad) + '" y="' + (by - pad) + '" width="' + (bw + pad * 2) + '" height="' + (bh + pad * 2) + '" fill="none" stroke="#14b8a6" stroke-width="1.2" stroke-dasharray="5 3"/>' +
        '<text x="' + (bx - pad + 5) + '" y="' + (by - pad + 13) + '" fill="#14b8a6" font-family="JetBrains Mono, monospace" font-size="10">' + spotState.csMult + 'X</text>' +
        '<g stroke="#f472b6" fill="#f472b6" font-family="JetBrains Mono, monospace" font-size="10">' +
        '<line x1="' + bx + '" y1="' + (by - 14) + '" x2="' + (bx + bw) + '" y2="' + (by - 14) + '"/>' +
        '<text x="' + (bx + bw / 2) + '" y="' + (by - 19) + '" text-anchor="middle" stroke="none">' + topTxt + '</text>' +
        '<line x1="' + (bx - 14) + '" y1="' + by + '" x2="' + (bx - 14) + '" y2="' + (by + bh) + '"/>' +
        '<text x="' + (bx - 20) + '" y="' + (by + bh / 2 + 4) + '" text-anchor="end" stroke="none">' + leftTxt + '</text>' +
        (spotState.minSize ? '<text x="' + bx + '" y="' + (by + bh + 18) + '" stroke="none">Min Size: 24 px</text>' : '') +
        '</g>' +
        '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" fill="rgba(255,255,255,0.06)" stroke="#ffffff" stroke-width="1.4"/>' +
        '</svg>';

      spotControlsBar.innerHTML =
        '<div class="spot-ctrl-group">' +
        '<button type="button" class="spot-pill-btn' + (spotState.csMult === 1 ? " active" : "") + '" data-cs="1">1X</button>' +
        '<button type="button" class="spot-pill-btn' + (spotState.csMult === 2 ? " active" : "") + '" data-cs="2">2X</button>' +
        '<button type="button" class="spot-pill-btn' + (spotState.dimMode === "WH" ? " active" : "") + '" data-dm="WH">W × H</button>' +
        '<button type="button" class="spot-pill-btn' + (spotState.dimMode === "Ratio" ? " active" : "") + '" data-dm="Ratio">Ratio</button>' +
        '</div>' +
        '<button type="button" class="spot-pill-btn' + (spotState.minSize ? " active" : "") + '" id="spotMinSizeBtn">Min Size Label</button>';

      spotControlsBar.querySelectorAll("[data-cs]").forEach(function (b) {
        b.addEventListener("click", function () {
          spotState.csMult = parseInt(b.getAttribute("data-cs"), 10);
          renderSpot();
        });
      });
      spotControlsBar.querySelectorAll("[data-dm]").forEach(function (b) {
        b.addEventListener("click", function () {
          spotState.dimMode = b.getAttribute("data-dm");
          renderSpot();
        });
      });
      document.getElementById("spotMinSizeBtn").addEventListener("click", function () {
        spotState.minSize = !spotState.minSize;
        renderSpot();
      });
    }
  }

  document.querySelectorAll(".spotlight-tab").forEach(function (t) {
    t.addEventListener("click", function () {
      document.querySelectorAll(".spotlight-tab").forEach(function (x) { x.classList.remove("active"); });
      t.classList.add("active");
      spotState.tab = t.getAttribute("data-spot");
      renderSpot();
    });
  });

  document.querySelectorAll(".lang-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      setTimeout(renderSpot, 0);
    });
  });

  renderSpot();

  /* ------------------------------------------------------------------------
     2. BEFORE / AFTER COMPARISON SLIDER
     ------------------------------------------------------------------------ */
  var compareStage = document.getElementById("compareStage");
  var compareAfter = document.getElementById("compareAfterLayer");
  var compareDivider = document.getElementById("compareDivider");
  var cmpPercentReadout = document.getElementById("cmpPercentReadout");

  if (compareStage && compareAfter && compareDivider) {
    var setSplit = function (pct) {
      var clamped = Math.max(4, Math.min(96, pct));
      compareAfter.style.clipPath = "inset(0 0 0 " + clamped + "%)";
      compareDivider.style.left = clamped + "%";
      if (cmpPercentReadout) cmpPercentReadout.textContent = "SPLIT: " + Math.round(clamped) + "%";
    };

    var updateFromPointer = function (clientX) {
      var rect = compareStage.getBoundingClientRect();
      var pct = ((clientX - rect.left) / rect.width) * 100;
      setSplit(pct);
    };

    var draggingCmp = false;
    compareStage.addEventListener("mousedown", function (e) {
      draggingCmp = true;
      updateFromPointer(e.clientX);
    });
    window.addEventListener("mousemove", function (e) {
      if (draggingCmp) updateFromPointer(e.clientX);
    });
    window.addEventListener("mouseup", function () { draggingCmp = false; });

    compareStage.addEventListener("touchstart", function (e) {
      draggingCmp = true;
      if (e.touches[0]) updateFromPointer(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener("touchmove", function (e) {
      if (draggingCmp && e.touches[0]) updateFromPointer(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener("touchend", function () { draggingCmp = false; });
  }

  /* ------------------------------------------------------------------------
     3. OS INSTALL TABS & COPY BUTTONS
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".os-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var os = tab.getAttribute("data-os");
      document.querySelectorAll(".os-tab").forEach(function (t) {
        t.classList.toggle("active", t.getAttribute("data-os") === os);
      });
      document.querySelectorAll(".os-panel").forEach(function (p) {
        p.classList.toggle("active", p.id === "osPanel_" + os);
      });
    });
  });

  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(function () {});
      }
      var orig = btn.textContent;
      btn.textContent = "Copied ✓";
      btn.classList.add("copied");
      setTimeout(function () {
        btn.textContent = orig;
        btn.classList.remove("copied");
      }, 1400);
    });
  });

  /* ------------------------------------------------------------------------
     4. FAQ ACCORDION, BENTO CHIPS, DOWNLOAD MODAL & MOBILE MENU
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.closest(".faq-item");
      if (item) item.classList.toggle("is-open");
    });
  });

  document.querySelectorAll(".micro-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      var parent = chip.closest(".micro-chips");
      if (parent) parent.querySelectorAll(".micro-chip").forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
    });
  });

  var cfg = window.GRIDME_CONFIG || {};
  if (cfg.REPO_URL) {
    document.querySelectorAll("[data-repo-link]").forEach(function (a) {
      a.setAttribute("href", cfg.REPO_URL);
    });
  }
  if (cfg.ISSUES_URL) {
    document.querySelectorAll("[data-issues-link]").forEach(function (a) {
      a.setAttribute("href", cfg.ISSUES_URL);
    });
  }
  if (cfg.INSTAGRAM_URL) {
    document.querySelectorAll("[data-instagram-link]").forEach(function (a) {
      a.setAttribute("href", cfg.INSTAGRAM_URL);
    });
  }
  if (cfg.ZIP_URL) {
    document.querySelectorAll("[data-zip-link]").forEach(function (a) {
      a.setAttribute("href", cfg.ZIP_URL);
      if (cfg.ZIP_FILENAME) a.setAttribute("download", cfg.ZIP_FILENAME);
    });
  }

  var downloadModal = document.getElementById("downloadModal");
  var openModal = function () { if (downloadModal) downloadModal.classList.add("is-open"); };
  var closeModal = function () { if (downloadModal) downloadModal.classList.remove("is-open"); };

  var heroDownloadBtn = document.getElementById("heroDownloadBtn");
  if (heroDownloadBtn) heroDownloadBtn.addEventListener("click", openModal);
  ["closeModalBtn", "modalCloseSecondary", "modalGoInstall"].forEach(function (id) {
    var b = document.getElementById(id);
    if (b) b.addEventListener("click", closeModal);
  });
  if (downloadModal) {
    downloadModal.addEventListener("click", function (e) {
      if (e.target === downloadModal) closeModal();
    });
  }

  var mobileMenuBtn = document.getElementById("mobileMenuBtn");
  var navLinks = document.getElementById("navLinks");
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = navLinks.classList.toggle("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", function (e) {
      if (navLinks.classList.contains("is-open") && !navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        navLinks.classList.remove("is-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navLinks.classList.contains("is-open")) {
        navLinks.classList.remove("is-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }
})();
