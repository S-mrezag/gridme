/* ==========================================================================
   GridMe Interactive CEP Panel & Live Artboard Canvas Simulator
   Mirrors GridMe/js/main.js & GridMe/jsx/hostscript.jsx behaviors
   ========================================================================== */

(function () {
  var UNIT_TO_PT = { px: 1.0, pt: 1.0, mm: 2.83464567, cm: 28.3464567, in: 72.0 };
  var PALETTE = [
    "#00FFB0", "#00FF79", "#00D4FF", "#A855F7", "#FFB703",
    "#FF4D6D", "#CCCCCC", "#FFFFFF", "#181A1C", "#3D7EFF"
  ];

  var PRESET_01 = {
    enAnchor: true, anchorSize: 7, anchorShape: "Square", anchorColor: "#00FFB0",
    enHandle: true, handleShapeSize: 6, handleShape: "Circle", handleLineStroke: 1, handleColor: "#00FFB0",
    enGrids: true, gridFullMargin: true, gridStroke: 0.5, gridCustomSize: 60, gridStrokeColor: "#FFFFFF",
    gridDashed: false, gridDash: 4, gridGap: 4,
    enCircle: true, circleStroke: 0.5, circleStrokeColor: "#FFFFFF",
    circleDashed: false, circleDash: 3, circleGap: 3,
    enLogoStyle: true, enBgStyle: true, abUnit: "px", abPadW: 500, abPadH: 300, logoOutlineStroke: 1.4,
    logoOutlineColor: "#FFFFFF", logoFillColor: "#FFFFFF", logoFillOpacity: 18, logoFillEnable: false,
    artboardBgColor: "#181A1C", artboardBgOpacity: 100, artboardBgEnable: true,
    enClearspace: false, csRatioEnable: true, csRatioVal: 1, csUnit: "X", csShowLabel: true, clearspaceColor: "#14B8A6",
    enDimensions: false, dimMode: "WH", dimOffset: 24, enMinSize: true, minSizeVal: 24, dimColor: "#F472B6"
  };

  var PRESET_02 = {
    enAnchor: true, anchorSize: 8, anchorShape: "Circle", anchorColor: "#00D4FF",
    enHandle: true, handleShapeSize: 6, handleShape: "Circle", handleLineStroke: 1.2, handleColor: "#FF4D6D",
    enGrids: true, gridFullMargin: false, gridStroke: 0.6, gridCustomSize: 80, gridStrokeColor: "#A855F7",
    gridDashed: true, gridDash: 4, gridGap: 3,
    enCircle: true, circleStroke: 0.8, circleStrokeColor: "#FFB703",
    circleDashed: false, circleDash: 3, circleGap: 3,
    enLogoStyle: true, enBgStyle: true, abUnit: "px", abPadW: 420, abPadH: 260, logoOutlineStroke: 1.6,
    logoOutlineColor: "#FFFFFF", logoFillColor: "#00FF79", logoFillOpacity: 14, logoFillEnable: true,
    artboardBgColor: "#12151A", artboardBgOpacity: 100, artboardBgEnable: true,
    enClearspace: true, csRatioEnable: true, csRatioVal: 1, csUnit: "X", csShowLabel: true, clearspaceColor: "#14B8A6",
    enDimensions: true, dimMode: "WH", dimOffset: 24, enMinSize: true, minSizeVal: 24, dimColor: "#F472B6"
  };

  var presetsStore = {
    "Preset 01": JSON.parse(JSON.stringify(PRESET_01)),
    "Blueprint Specs": JSON.parse(JSON.stringify(PRESET_02))
  };

  // Sample Marks in 640x400 Artboard Space
  var SAMPLES = {
    gmark: {
      name: "G-Monogram",
      wLabel: 260,
      hLabel: 250,
      bounds: [200, 95, 440, 305], // [left, top, right, bottom]
      paths: [
        "M 440 95 L 305 95 C 247 95 200 142 200 200 C 200 258 247 305 305 305 L 440 305 L 440 194 L 368 194 L 368 238 L 305 238 C 284 238 267 221 267 200 C 267 179 284 162 305 162 L 440 162 Z"
      ],
      hAxes: [95, 162, 194, 238, 305],
      vAxes: [200, 267, 305, 368, 440],
      diagonals: [],
      circles: [
        { cx: 305, cy: 200, r: 105 },
        { cx: 305, cy: 200, r: 38 }
      ],
      handles: [
        [[305, 95], [250, 95], [360, 95]],
        [[200, 200], [200, 145], [200, 255]],
        [[305, 305], [250, 305], [360, 305]],
        [[305, 162], [282, 162], [328, 162]],
        [[267, 200], [267, 178], [267, 222]],
        [[305, 238], [282, 238], [328, 238]]
      ],
      anchors: [
        [440, 95], [305, 95], [200, 200], [305, 305], [440, 305],
        [440, 194], [368, 194], [368, 238], [305, 238], [267, 200], [305, 162], [440, 162]
      ]
    },
    aperture: {
      name: "Aperture Ring",
      wLabel: 240,
      hLabel: 240,
      bounds: [215, 95, 425, 305],
      paths: [
        "M 320 95 C 378 95 425 142 425 200 C 425 258 378 305 320 305 C 262 305 215 258 215 200 C 215 142 262 95 320 95 Z M 320 148 C 291 148 268 171 268 200 C 268 229 291 252 320 252 C 349 252 372 229 372 200 C 372 171 349 148 320 148 Z",
        "M 320 95 L 425 200",
        "M 215 200 L 320 305"
      ],
      hAxes: [95, 148, 200, 252, 305],
      vAxes: [215, 268, 320, 372, 425],
      diagonals: [
        [215, 95, 425, 305],
        [425, 95, 215, 305]
      ],
      circles: [
        { cx: 320, cy: 200, r: 105 },
        { cx: 320, cy: 200, r: 52 }
      ],
      handles: [
        [[320, 95], [262, 95], [378, 95]],
        [[425, 200], [425, 142], [425, 258]],
        [[320, 305], [262, 305], [378, 305]],
        [[215, 200], [215, 142], [215, 258]],
        [[320, 148], [291, 148], [349, 148]],
        [[320, 252], [291, 252], [349, 252]]
      ],
      anchors: [
        [320, 95], [425, 200], [320, 305], [215, 200],
        [320, 148], [372, 200], [320, 252], [268, 200]
      ]
    },
    prism: {
      name: "Prism Crest",
      wLabel: 260,
      hLabel: 224,
      bounds: [200, 95, 440, 305],
      paths: [
        "M 320 95 L 440 305 L 200 305 Z M 320 165 L 380 270 L 260 270 Z"
      ],
      hAxes: [95, 165, 270, 305],
      vAxes: [200, 260, 320, 380, 440],
      diagonals: [
        [320, 95, 440, 305],
        [320, 95, 200, 305],
        [320, 165, 380, 270],
        [320, 165, 260, 270]
      ],
      circles: [
        { cx: 320, cy: 235, r: 70 }
      ],
      handles: [],
      anchors: [
        [320, 95], [440, 305], [200, 305],
        [320, 165], [380, 270], [260, 270]
      ]
    }
  };

  var SIM_I18N = {
    en: {
      generate: "Generate",
      regenerate: "Regenerate",
      newBoard: "New Board",
      "tab.elements": "Elements",
      "tab.appearance": "Appearance",
      "tab.rules": "Rules",
      "mod.anchor": "Anchor",
      "mod.handle": "Handle",
      "mod.grid": "Grid",
      "mod.circle": "Circle",
      "mod.logo": "Logo",
      "mod.background": "Background",
      "mod.clearspace": "Clearspace",
      "mod.dimensions": "Dimensions",
      "lbl.shape": "Shape",
      "lbl.color": "Color",
      "lbl.size": "Size",
      "lbl.line": "Line",
      "lbl.stroke": "Stroke",
      "lbl.margin": "Margin",
      "lbl.full": "Full",
      "lbl.dashed": "Dashed",
      "lbl.unit": "Unit",
      "lbl.ratio": "Ratio",
      "lbl.label": "Label",
      "lbl.show": "Show",
      "lbl.offset": "Offset"
    },
    fr: {
      generate: "Générer",
      regenerate: "Régénérer",
      newBoard: "Nouveau plan",
      "tab.elements": "Éléments",
      "tab.appearance": "Apparence",
      "tab.rules": "Règles",
      "mod.anchor": "Ancrage",
      "mod.handle": "Poignée",
      "mod.grid": "Grille",
      "mod.circle": "Cercle",
      "mod.logo": "Logo",
      "mod.background": "Arrière-plan",
      "mod.clearspace": "Zone sûre",
      "mod.dimensions": "Dimensions",
      "lbl.shape": "Forme",
      "lbl.color": "Couleur",
      "lbl.size": "Taille",
      "lbl.line": "Ligne",
      "lbl.stroke": "Contour",
      "lbl.margin": "Marge",
      "lbl.full": "Plein",
      "lbl.dashed": "Tirets",
      "lbl.unit": "Unité",
      "lbl.ratio": "Ratio",
      "lbl.label": "Libellé",
      "lbl.show": "Afficher",
      "lbl.offset": "Décalage"
    },
    ar: {
      generate: "توليد",
      regenerate: "إعادة توليد",
      newBoard: "لوح جديد",
      "tab.elements": "العناصر",
      "tab.appearance": "المظهر",
      "tab.rules": "القواعد",
      "mod.anchor": "نقاط الارتكاز",
      "mod.handle": "المقابض",
      "mod.grid": "الشبكة",
      "mod.circle": "الدوائر",
      "mod.logo": "الشعار",
      "mod.background": "الخلفية",
      "mod.clearspace": "مساحة الأمان",
      "mod.dimensions": "الأبعاد",
      "lbl.shape": "الشكل",
      "lbl.color": "اللون",
      "lbl.size": "الحجم",
      "lbl.line": "الخط",
      "lbl.stroke": "الحد",
      "lbl.margin": "الهامش",
      "lbl.full": "كامل",
      "lbl.dashed": "متقطع",
      "lbl.unit": "الوحدة",
      "lbl.ratio": "النسبة",
      "lbl.label": "التسمية",
      "lbl.show": "إظهار",
      "lbl.offset": "الإزاحة"
    }
  };

  var state = {
    selectedPreset: "Preset 01",
    sampleKey: "gmark",
    panelLang: "en",
    hasGenerated: false,
    showGridMap: false,
    showOverlay: true,
    linkedAH: true,
    sizeRatio: 6 / 7,
    lineRatio: 1 / 7,
    linkedGC: true,
    gcRatio: 1.0,
    archivedBoards: [],
    viewingBoard: "active",

    enAnchor: true, anchorShape: "Square",
    enHandle: true, handleShape: "Circle",
    enGrids: true, gridFullMargin: true, gridDashed: false,
    enCircle: true, circleDashed: false,
    enLogoStyle: true, enBgStyle: true, abUnit: "px",
    enClearspace: false, csRatioEnable: true, csUnit: "X", csShowLabel: true,
    enDimensions: false, dimMode: "WH", enMinSize: true,

    colors: {
      anchorColor: "#00FFB0",
      handleColor: "#00FFB0",
      gridStroke: "#FFFFFF",
      circleStroke: "#FFFFFF",
      logoFill: "#FFFFFF",
      logoOutline: "#FFFFFF",
      artboardBg: "#181A1C",
      clearspaceColor: "#14B8A6",
      dimColor: "#F472B6"
    },
    fills: { logoFill: false, artboardBg: true },
    opacities: { logoFill: 18, artboardBg: 100 }
  };

  var el = {
    btnLang: document.getElementById("simBtnLang"),
    langBadge: document.getElementById("simLangBadge"),
    btnInfo: document.getElementById("simBtnInfo"),
    infoDrawer: document.getElementById("simInfoDrawer"),
    btnReset: document.getElementById("simBtnReset"),
    presetSelectCell: document.getElementById("simPresetSelectCell"),
    presetTrigger: document.getElementById("simPresetTrigger"),
    presetLabel: document.getElementById("simPresetLabel"),
    presetChev: document.getElementById("simPresetChev"),
    presetMenu: document.getElementById("simPresetMenu"),
    presetGrid: document.getElementById("simPresetGridContainer"),
    presetInputCell: document.getElementById("simPresetInputCell"),
    presetNameInput: document.getElementById("simPresetNameInput"),
    btnConfirmPreset: document.getElementById("simBtnConfirmPreset"),
    btnCancelPreset: document.getElementById("simBtnCancelPreset"),
    btnSavePreset: document.getElementById("simBtnSavePreset"),
    btnClearLayer: document.getElementById("simBtnClearLayer"),

    swAnchor: document.getElementById("simSw_anchor"),
    anchorSize: document.getElementById("simAnchorSize"),
    btnLinkAH: document.getElementById("simBtnLinkAH"),

    swHandle: document.getElementById("simSw_handle"),
    handleSize: document.getElementById("simHandleSize"),
    handleLine: document.getElementById("simHandleLine"),

    swGrid: document.getElementById("simSw_grid"),
    gridStroke: document.getElementById("simGridStroke"),
    btnGridFull: document.getElementById("simBtnGridFull"),
    gridMarginStepper: document.getElementById("simGridMarginStepper"),
    gridCustomSize: document.getElementById("simGridCustomSize"),
    btnGridDashed: document.getElementById("simBtnGridDashed"),
    gridDashStepper: document.getElementById("simGridDashStepper"),
    gridGapStepper: document.getElementById("simGridGapStepper"),
    gridDash: document.getElementById("simGridDash"),
    gridGap: document.getElementById("simGridGap"),
    btnLinkGC: document.getElementById("simBtnLinkGC"),

    swCircle: document.getElementById("simSw_circle"),
    circleStroke: document.getElementById("simCircleStroke"),
    btnCircleDashed: document.getElementById("simBtnCircleDashed"),
    circleDashStepper: document.getElementById("simCircleDashStepper"),
    circleGapStepper: document.getElementById("simCircleGapStepper"),
    circleDash: document.getElementById("simCircleDash"),
    circleGap: document.getElementById("simCircleGap"),

    swLogoStyle: document.getElementById("simSw_logoStyle"),
    logoStroke: document.getElementById("simLogoStroke"),

    swBgStyle: document.getElementById("simSw_bgStyle"),
    abUnitSelect: document.getElementById("simAbUnitSelect"),
    abPadW: document.getElementById("simAbPadW"),
    abPadH: document.getElementById("simAbPadH"),

    swClearspace: document.getElementById("simSw_clearspace"),
    btnCsRatio: document.getElementById("simBtnCsRatio"),
    csRatioStepper: document.getElementById("simCsRatioStepper"),
    csRatioVal: document.getElementById("simCsRatioVal"),
    csUnitSelect: document.getElementById("simCsUnitSelect"),
    btnCsLabel: document.getElementById("simBtnCsLabel"),

    swDimensions: document.getElementById("simSw_dimensions"),
    dimOffset: document.getElementById("simDimOffset"),
    btnMinSize: document.getElementById("simBtnMinSize"),
    minSizeStepper: document.getElementById("simMinSizeStepper"),
    minSizeVal: document.getElementById("simMinSizeVal"),

    miniPreviewBox: document.getElementById("simMiniPreviewBox"),
    btnToggleEye: document.getElementById("simBtnToggleEye"),
    miniSvg: document.getElementById("cepMiniSvg"),
    btnGenerate: document.getElementById("simBtnGenerate"),
    generateLabel: document.getElementById("simGenerateLabel"),
    btnNewBoard: document.getElementById("simBtnNewBoard"),
    newBoardLabel: document.getElementById("simNewBoardLabel"),

    artboardFrame: document.getElementById("simArtboardFrame"),
    artboardTag: document.getElementById("simArtboardTag"),
    mainArtboardSvg: document.getElementById("mainArtboardSvg"),
    boardBar: document.getElementById("simBoardBar"),
    boardGridMap: document.getElementById("simBoardGridMap"),
    boardGridCount: document.getElementById("simBoardGridCount"),
    boardGridCells: document.getElementById("simBoardGridCells"),
    layerTree: document.getElementById("simLayerTree"),
    canvasMetrics: document.getElementById("simCanvasMetrics"),

    colorPopover: document.getElementById("simColorPopover"),
    popTitle: document.getElementById("simPopTitle"),
    btnToggleNone: document.getElementById("simBtnToggleNone"),
    nativePicker: document.getElementById("simNativePicker"),
    popOpacityRow: document.getElementById("simPopOpacityRow"),
    popOpacityRange: document.getElementById("simPopOpacityRange"),
    popOpacityVal: document.getElementById("simPopOpacityVal"),
    popSwatches: document.getElementById("simPopSwatches"),
    popHex: document.getElementById("simPopHex"),
    btnApplyHex: document.getElementById("simBtnApplyHex")
  };

  if (!el.mainArtboardSvg) return;

  var activeColorKey = null;
  var activeColorNoNone = false;

  function hexToRgb(hex) {
    var clean = hex.replace("#", "");
    return [
      parseInt(clean.substring(0, 2), 16),
      parseInt(clean.substring(2, 4), 16),
      parseInt(clean.substring(4, 6), 16)
    ];
  }

  function normalizeHex(val) {
    if (!val) return null;
    var s = val.trim().toUpperCase();
    if (s.charAt(0) !== "#") s = "#" + s;
    return /^#[0-9A-F]{6}$/.test(s) ? s : null;
  }

  function switchSimTab(tabName) {
    document.querySelectorAll(".cep-folder-tab").forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-sim-tab") === tabName);
    });
    document.querySelectorAll(".cep-tab-panel").forEach(function (p) {
      p.classList.toggle("active", p.id === "simTab_" + tabName);
    });
  }

  document.querySelectorAll(".cep-folder-tab").forEach(function (t) {
    t.addEventListener("click", function () {
      switchSimTab(t.getAttribute("data-sim-tab"));
    });
  });

  function syncSwatches() {
    ["anchorColor", "handleColor"].forEach(function (k) {
      var n = document.getElementById("simSwFill_" + k);
      if (n) n.style.backgroundColor = state.colors[k];
    });
    ["logoFill", "artboardBg"].forEach(function (k) {
      var n = document.getElementById("simSwFill_" + k);
      if (!n) return;
      n.style.backgroundColor = state.colors[k];
      if (state.fills[k]) {
        n.classList.remove("is-none");
        n.style.opacity = Math.max(0.2, state.opacities[k] / 100);
      } else {
        n.classList.add("is-none");
        n.style.opacity = 1;
      }
    });
    ["gridStroke", "circleStroke", "logoOutline", "clearspaceColor", "dimColor"].forEach(function (k) {
      var n = document.getElementById("simSwStk_" + k);
      if (n) n.style.borderColor = state.colors[k];
    });
  }

  function syncBoxes() {
    var map = {
      anchor: { on: state.enAnchor, sw: el.swAnchor },
      handle: { on: state.enHandle, sw: el.swHandle },
      grid: { on: state.enGrids, sw: el.swGrid },
      circle: { on: state.enCircle, sw: el.swCircle },
      logoStyle: { on: state.enLogoStyle, sw: el.swLogoStyle },
      bgStyle: { on: state.enBgStyle, sw: el.swBgStyle },
      clearspace: { on: state.enClearspace, sw: el.swClearspace },
      dimensions: { on: state.enDimensions, sw: el.swDimensions }
    };
    Object.keys(map).forEach(function (mod) {
      var box = document.querySelector('.cep-mod-box[data-sim-module="' + mod + '"]');
      var sw = map[mod].sw;
      if (!box || !sw) return;
      box.classList.toggle("is-enabled", map[mod].on);
      sw.classList.toggle("on", map[mod].on);
    });

    el.btnGridFull.classList.toggle("active", state.gridFullMargin);
    el.gridMarginStepper.classList.toggle("is-disabled", state.gridFullMargin);
    el.btnGridDashed.classList.toggle("active", state.gridDashed);
    el.gridDashStepper.classList.toggle("is-disabled", !state.gridDashed);
    el.gridGapStepper.classList.toggle("is-disabled", !state.gridDashed);

    el.btnCircleDashed.classList.toggle("active", state.circleDashed);
    el.circleDashStepper.classList.toggle("is-disabled", !state.circleDashed);
    el.circleGapStepper.classList.toggle("is-disabled", !state.circleDashed);

    el.btnCsRatio.classList.toggle("active", state.csRatioEnable);
    el.csRatioStepper.classList.toggle("is-disabled", !state.csRatioEnable);
    el.csUnitSelect.disabled = !state.csRatioEnable;
    el.btnCsLabel.classList.toggle("active", state.csShowLabel);
    el.btnCsLabel.textContent = state.csShowLabel ? "Show" : "Hide";
    el.csUnitSelect.value = state.csUnit;
    el.abUnitSelect.value = state.abUnit;

    el.btnMinSize.classList.toggle("active", state.enMinSize);
    el.minSizeStepper.classList.toggle("is-disabled", !state.enMinSize);
  }

  function setSeg(id, val) {
    var box = document.getElementById(id);
    if (!box) return;
    box.querySelectorAll(".cep-sub-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-val") === String(val));
    });
  }

  function getConfig() {
    return {
      enAnchor: state.enAnchor,
      anchorSize: parseFloat(el.anchorSize.value) || 7,
      anchorShape: state.anchorShape,
      anchorColor: state.colors.anchorColor,

      enHandle: state.enHandle,
      handleShapeSize: parseFloat(el.handleSize.value) || 6,
      handleShape: state.handleShape,
      handleLineStroke: parseFloat(el.handleLine.value) || 1,
      handleColor: state.colors.handleColor,

      enGrids: state.enGrids,
      gridFullMargin: state.gridFullMargin,
      gridStroke: parseFloat(el.gridStroke.value) || 0.5,
      gridCustomSize: parseFloat(el.gridCustomSize.value) || 60,
      gridStrokeColor: state.colors.gridStroke,
      gridDashed: state.gridDashed,
      gridDash: Math.max(1, parseFloat(el.gridDash.value) || 4),
      gridGap: Math.max(1, parseFloat(el.gridGap.value) || 4),

      enCircle: state.enCircle,
      circleStroke: parseFloat(el.circleStroke.value) || 0.5,
      circleStrokeColor: state.colors.circleStroke,
      circleDashed: state.circleDashed,
      circleDash: Math.max(1, parseFloat(el.circleDash.value) || 3),
      circleGap: Math.max(1, parseFloat(el.circleGap.value) || 3),

      enLogoStyle: state.enLogoStyle,
      enBgStyle: state.enBgStyle,
      abUnit: state.abUnit,
      abPadW: parseFloat(el.abPadW.value) || 500,
      abPadH: parseFloat(el.abPadH.value) || 300,
      logoOutlineStroke: parseFloat(el.logoStroke.value) || 1.4,
      logoOutlineColor: state.colors.logoOutline,
      logoFillColor: state.colors.logoFill,
      logoFillOpacity: state.opacities.logoFill,
      logoFillEnable: state.fills.logoFill,
      artboardBgColor: state.colors.artboardBg,
      artboardBgOpacity: state.opacities.artboardBg,
      artboardBgEnable: state.fills.artboardBg,

      enClearspace: state.enClearspace,
      csRatioEnable: state.csRatioEnable,
      csRatioVal: Math.max(0.5, parseFloat(el.csRatioVal.value) || 1),
      csUnit: state.csUnit,
      csShowLabel: state.csShowLabel,
      clearspaceColor: state.colors.clearspaceColor,

      enDimensions: state.enDimensions,
      dimMode: state.dimMode,
      dimOffset: Math.max(6, parseFloat(el.dimOffset.value) || 24),
      enMinSize: state.enMinSize,
      minSizeVal: Math.max(4, parseFloat(el.minSizeVal.value) || 24),
      dimColor: state.colors.dimColor
    };
  }

  function applyConfig(cfg) {
    state.enAnchor = cfg.enAnchor !== undefined ? !!cfg.enAnchor : true;
    el.anchorSize.value = cfg.anchorSize !== undefined ? cfg.anchorSize : 7;
    state.anchorShape = cfg.anchorShape || "Square";
    setSeg("simSeg_anchorShape", state.anchorShape);
    if (cfg.anchorColor) state.colors.anchorColor = cfg.anchorColor;

    state.enHandle = cfg.enHandle !== undefined ? !!cfg.enHandle : true;
    el.handleSize.value = cfg.handleShapeSize !== undefined ? cfg.handleShapeSize : 6;
    state.handleShape = cfg.handleShape || "Circle";
    setSeg("simSeg_handleShape", state.handleShape);
    el.handleLine.value = cfg.handleLineStroke !== undefined ? cfg.handleLineStroke : 1;
    if (cfg.handleColor) state.colors.handleColor = cfg.handleColor;

    state.enGrids = cfg.enGrids !== undefined ? !!cfg.enGrids : true;
    state.gridFullMargin = cfg.gridFullMargin !== undefined ? !!cfg.gridFullMargin : true;
    el.gridStroke.value = cfg.gridStroke !== undefined ? cfg.gridStroke : 0.5;
    el.gridCustomSize.value = cfg.gridCustomSize !== undefined ? cfg.gridCustomSize : 60;
    if (cfg.gridStrokeColor) state.colors.gridStroke = cfg.gridStrokeColor;
    state.gridDashed = !!cfg.gridDashed;
    el.gridDash.value = cfg.gridDash !== undefined ? cfg.gridDash : 4;
    el.gridGap.value = cfg.gridGap !== undefined ? cfg.gridGap : 4;

    state.enCircle = cfg.enCircle !== undefined ? !!cfg.enCircle : true;
    el.circleStroke.value = cfg.circleStroke !== undefined ? cfg.circleStroke : 0.5;
    if (cfg.circleStrokeColor) state.colors.circleStroke = cfg.circleStrokeColor;
    state.circleDashed = !!cfg.circleDashed;
    el.circleDash.value = cfg.circleDash !== undefined ? cfg.circleDash : 3;
    el.circleGap.value = cfg.circleGap !== undefined ? cfg.circleGap : 3;

    state.enLogoStyle = cfg.enLogoStyle !== undefined ? !!cfg.enLogoStyle : true;
    state.enBgStyle = cfg.enBgStyle !== undefined ? !!cfg.enBgStyle : true;
    state.abUnit = cfg.abUnit || "px";
    el.abPadW.value = cfg.abPadW !== undefined ? cfg.abPadW : 500;
    el.abPadH.value = cfg.abPadH !== undefined ? cfg.abPadH : 300;
    el.logoStroke.value = cfg.logoOutlineStroke !== undefined ? cfg.logoOutlineStroke : 1.4;
    if (cfg.logoOutlineColor) state.colors.logoOutline = cfg.logoOutlineColor;
    if (cfg.logoFillColor) state.colors.logoFill = cfg.logoFillColor;
    if (cfg.artboardBgColor) state.colors.artboardBg = cfg.artboardBgColor;
    state.opacities.logoFill = cfg.logoFillOpacity !== undefined ? cfg.logoFillOpacity : 18;
    state.opacities.artboardBg = cfg.artboardBgOpacity !== undefined ? cfg.artboardBgOpacity : 100;
    state.fills.logoFill = !!cfg.logoFillEnable;
    state.fills.artboardBg = cfg.artboardBgEnable !== undefined ? !!cfg.artboardBgEnable : true;

    state.enClearspace = !!cfg.enClearspace;
    state.csRatioEnable = cfg.csRatioEnable !== undefined ? !!cfg.csRatioEnable : true;
    el.csRatioVal.value = cfg.csRatioVal !== undefined ? cfg.csRatioVal : 1;
    state.csUnit = cfg.csUnit || "X";
    state.csShowLabel = cfg.csShowLabel !== undefined ? !!cfg.csShowLabel : true;
    if (cfg.clearspaceColor) state.colors.clearspaceColor = cfg.clearspaceColor;

    state.enDimensions = !!cfg.enDimensions;
    state.dimMode = cfg.dimMode || "WH";
    setSeg("simSeg_dimMode", state.dimMode);
    el.dimOffset.value = cfg.dimOffset !== undefined ? cfg.dimOffset : 24;
    state.enMinSize = cfg.enMinSize !== undefined ? !!cfg.enMinSize : true;
    el.minSizeVal.value = cfg.minSizeVal !== undefined ? cfg.minSizeVal : 24;
    if (cfg.dimColor) state.colors.dimColor = cfg.dimColor;

    syncRatios();
    syncSwatches();
    syncBoxes();
    renderAll();
  }

  function syncRatios() {
    var aSz = Math.max(1, parseFloat(el.anchorSize.value) || 7);
    var hSz = Math.max(1, parseFloat(el.handleSize.value) || 6);
    var hLn = Math.max(0.2, parseFloat(el.handleLine.value) || 1);
    state.sizeRatio = hSz / aSz;
    state.lineRatio = hLn / aSz;
    var gSt = Math.max(0.1, parseFloat(el.gridStroke.value) || 0.5);
    var cSt = Math.max(0.1, parseFloat(el.circleStroke.value) || 0.5);
    state.gcRatio = cSt / gSt;
  }

  function applyProportional(targetId) {
    if (state.linkedAH) {
      if (targetId === "simAnchorSize") {
        var aSz = Math.max(1, parseFloat(el.anchorSize.value) || 7);
        el.handleSize.value = Math.min(22, Math.max(1, Math.round(aSz * state.sizeRatio)));
        el.handleLine.value = Math.min(6, Math.max(0.2, Number((aSz * state.lineRatio).toFixed(1))));
      } else if (targetId === "simHandleSize") {
        var hSz = Math.max(1, parseFloat(el.handleSize.value) || 6);
        var nextA = Math.min(24, Math.max(1, Math.round(hSz / Math.max(0.1, state.sizeRatio))));
        el.anchorSize.value = nextA;
        el.handleLine.value = Math.min(6, Math.max(0.2, Number((nextA * state.lineRatio).toFixed(1))));
      }
    }
    if (state.linkedGC) {
      if (targetId === "simGridStroke") {
        var g = Math.max(0.1, parseFloat(el.gridStroke.value) || 0.5);
        el.circleStroke.value = Math.min(4, Math.max(0.1, Number((g * state.gcRatio).toFixed(1))));
      } else if (targetId === "simCircleStroke") {
        var c = Math.max(0.1, parseFloat(el.circleStroke.value) || 0.5);
        el.gridStroke.value = Math.min(4, Math.max(0.1, Number((c / Math.max(0.1, state.gcRatio)).toFixed(1))));
      }
    }
  }

  function renderMiniPreview(cfg) {
    if (cfg.enBgStyle && cfg.artboardBgEnable) {
      var rgb = hexToRgb(cfg.artboardBgColor);
      el.miniPreviewBox.style.backgroundColor = "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + (cfg.artboardBgOpacity / 100) + ")";
    } else {
      el.miniPreviewBox.style.backgroundColor = "#181a1c";
    }

    var svg = [];
    var gPath = "M 206 24 L 128 24 C 92 24 64 52 64 88 C 64 124 92 152 128 152 L 206 152 L 206 84 L 164 84 L 164 110 L 128 110 C 115 110 106 100 106 88 C 106 76 115 66 128 66 L 206 66 Z";
    var anchors = [[206,24],[128,24],[64,88],[128,152],[206,152],[206,84],[164,84],[164,110],[128,110],[106,88],[128,66],[206,66]];
    var handles = [[[128,24],[94,24],[162,24]], [[64,88],[64,50],[64,126]], [[128,152],[94,152],[162,152]]];

    if (state.showOverlay && cfg.enGrids) {
      var gx1 = cfg.gridFullMargin ? 0 : Math.max(6, 64 - cfg.gridCustomSize * 0.3);
      var gx2 = cfg.gridFullMargin ? 280 : Math.min(274, 206 + cfg.gridCustomSize * 0.3);
      var gy1 = cfg.gridFullMargin ? 0 : Math.max(6, 24 - cfg.gridCustomSize * 0.25);
      var gy2 = cfg.gridFullMargin ? 175 : Math.min(169, 152 + cfg.gridCustomSize * 0.25);
      var dash = cfg.gridDashed ? ' stroke-dasharray="' + cfg.gridDash + ' ' + cfg.gridGap + '"' : "";
      svg.push('<g class="interactive-part" data-jump="grid" style="cursor:pointer">');
      [24, 66, 84, 110, 152].forEach(function (y) {
        svg.push('<line x1="' + gx1 + '" y1="' + y + '" x2="' + gx2 + '" y2="' + y + '" stroke="' + cfg.gridStrokeColor + '" stroke-width="' + Math.max(0.4, cfg.gridStroke * 0.9) + '" stroke-opacity="0.45"' + dash + '/>');
      });
      [64, 106, 128, 164, 206].forEach(function (x) {
        svg.push('<line x1="' + x + '" y1="' + gy1 + '" x2="' + x + '" y2="' + gy2 + '" stroke="' + cfg.gridStrokeColor + '" stroke-width="' + Math.max(0.4, cfg.gridStroke * 0.9) + '" stroke-opacity="0.45"' + dash + '/>');
      });
      svg.push("</g>");
    }

    if (state.showOverlay && cfg.enCircle) {
      var cdash = cfg.circleDashed ? ' stroke-dasharray="' + cfg.circleDash + ' ' + cfg.circleGap + '"' : "";
      svg.push('<g class="interactive-part" data-jump="circle" style="cursor:pointer">');
      svg.push('<circle cx="128" cy="88" r="64" fill="none" stroke="' + cfg.circleStrokeColor + '" stroke-width="' + Math.max(0.4, cfg.circleStroke * 0.9) + '" stroke-opacity="0.55"' + cdash + '/>');
      svg.push('<circle cx="128" cy="88" r="22" fill="none" stroke="' + cfg.circleStrokeColor + '" stroke-width="' + Math.max(0.4, cfg.circleStroke * 0.9) + '" stroke-opacity="0.5"' + cdash + '/>');
      svg.push("</g>");
    }

    if (cfg.enLogoStyle && cfg.logoFillEnable) {
      svg.push('<path d="' + gPath + '" fill="' + cfg.logoFillColor + '" fill-opacity="' + (cfg.logoFillOpacity / 100) + '"/>');
    }
    svg.push('<path class="interactive-part" data-jump="logoStyle" d="' + gPath + '" fill="none" stroke="' + (cfg.enLogoStyle ? cfg.logoOutlineColor : "#8a8f98") + '" stroke-width="' + (cfg.enLogoStyle ? Math.max(0.6, cfg.logoOutlineStroke * 0.8) : 1) + '"/>');

    if (state.showOverlay && cfg.enHandle) {
      var hs = Math.max(2.2, cfg.handleShapeSize * 0.55);
      handles.forEach(function (t) {
        svg.push('<line x1="' + t[1][0] + '" y1="' + t[1][1] + '" x2="' + t[2][0] + '" y2="' + t[2][1] + '" stroke="' + cfg.handleColor + '" stroke-width="' + Math.max(0.5, cfg.handleLineStroke * 0.75) + '"/>');
        [t[1], t[2]].forEach(function (p) {
          svg.push(cfg.handleShape === "Circle"
            ? '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (hs / 2) + '" fill="' + cfg.handleColor + '"/>'
            : '<rect x="' + (p[0] - hs / 2) + '" y="' + (p[1] - hs / 2) + '" width="' + hs + '" height="' + hs + '" fill="' + cfg.handleColor + '"/>');
        });
      });
    }

    if (state.showOverlay && cfg.enAnchor) {
      var as = Math.max(2.6, cfg.anchorSize * 0.55);
      anchors.forEach(function (p) {
        svg.push(cfg.anchorShape === "Circle"
          ? '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (as / 2) + '" fill="' + cfg.anchorColor + '"/>'
          : '<rect x="' + (p[0] - as / 2) + '" y="' + (p[1] - as / 2) + '" width="' + as + '" height="' + as + '" fill="' + cfg.anchorColor + '"/>');
      });
    }

    el.miniSvg.innerHTML = svg.join("");
  }

  function renderMainArtboard(cfg) {
    var sample = SAMPLES[state.sampleKey] || SAMPLES.gmark;
    var b = sample.bounds; // [left, top, right, bottom]

    if (cfg.enBgStyle && cfg.artboardBgEnable) {
      var rgb = hexToRgb(cfg.artboardBgColor);
      el.artboardFrame.style.backgroundColor = "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + (cfg.artboardBgOpacity / 100) + ")";
    } else {
      el.artboardFrame.style.backgroundColor = "#141618";
    }

    var mult = UNIT_TO_PT[cfg.abUnit] || 1;
    var boardTitle = state.viewingBoard === "active" ? "GridMe_Active_Artboard" : state.viewingBoard;
    var totalW = Math.round(sample.wLabel + (cfg.abPadW * mult) * 0.45);
    var totalH = Math.round(sample.hLabel + (cfg.abPadH * mult) * 0.45);
    el.artboardTag.textContent = boardTitle + " · " + totalW + " × " + totalH + " " + cfg.abUnit;

    var s = [];

    // 1. Structural Grid
    if (state.showOverlay && cfg.enGrids) {
      var pad = cfg.gridCustomSize * 0.7;
      var gx1 = cfg.gridFullMargin ? 0 : Math.max(12, b[0] - pad);
      var gx2 = cfg.gridFullMargin ? 640 : Math.min(628, b[2] + pad);
      var gy1 = cfg.gridFullMargin ? 0 : Math.max(12, b[1] - pad);
      var gy2 = cfg.gridFullMargin ? 400 : Math.min(388, b[3] + pad);
      var gsw = Math.max(0.45, cfg.gridStroke * 1.15);
      var gDash = cfg.gridDashed ? ' stroke-dasharray="' + cfg.gridDash + ' ' + cfg.gridGap + '"' : "";

      s.push('<g id="layer_Grid">');
      sample.hAxes.forEach(function (y) {
        s.push('<line x1="' + gx1 + '" y1="' + y + '" x2="' + gx2 + '" y2="' + y + '" stroke="' + cfg.gridStrokeColor + '" stroke-width="' + gsw + '" stroke-opacity="0.42"' + gDash + '/>');
      });
      sample.vAxes.forEach(function (x) {
        s.push('<line x1="' + x + '" y1="' + gy1 + '" x2="' + x + '" y2="' + gy2 + '" stroke="' + cfg.gridStrokeColor + '" stroke-width="' + gsw + '" stroke-opacity="0.42"' + gDash + '/>');
      });
      sample.diagonals.forEach(function (d) {
        // Extend diagonal across clipping bounds
        var dx = d[2] - d[0], dy = d[3] - d[1];
        var len = Math.sqrt(dx * dx + dy * dy) || 1;
        var ux = dx / len, uy = dy / len;
        var ext = cfg.gridFullMargin ? 320 : 140;
        var mx = (d[0] + d[2]) / 2, my = (d[1] + d[3]) / 2;
        s.push('<line x1="' + (mx - ux * ext) + '" y1="' + (my - uy * ext) + '" x2="' + (mx + ux * ext) + '" y2="' + (my + uy * ext) + '" stroke="' + cfg.gridStrokeColor + '" stroke-width="' + gsw + '" stroke-opacity="0.38"' + gDash + '/>');
      });
      s.push("</g>");
    }

    // 2. True Circles
    if (state.showOverlay && cfg.enCircle) {
      var csw = Math.max(0.5, cfg.circleStroke * 1.15);
      var cDash = cfg.circleDashed ? ' stroke-dasharray="' + cfg.circleDash + ' ' + cfg.circleGap + '"' : "";
      s.push('<g id="layer_Circle">');
      sample.circles.forEach(function (c) {
        s.push('<circle cx="' + c.cx + '" cy="' + c.cy + '" r="' + c.r + '" fill="none" stroke="' + cfg.circleStrokeColor + '" stroke-width="' + csw + '" stroke-opacity="0.65"' + cDash + '/>');
      });
      s.push("</g>");
    }

    // 3. Clearspace Safe Zone
    if (state.showOverlay && cfg.enClearspace) {
      var csPad = cfg.csRatioEnable
        ? (cfg.csUnit === "X" ? Math.min(68, 28 * cfg.csRatioVal) : Math.min(68, Math.max(12, cfg.csRatioVal * 1.4)))
        : 28;
      var csTxt = cfg.csRatioEnable ? (cfg.csUnit === "X" ? cfg.csRatioVal + "X" : cfg.csRatioVal + " " + cfg.csUnit) : "1X";
      s.push('<g id="layer_Clearspace">');
      s.push('<rect x="' + (b[0] - csPad) + '" y="' + (b[1] - csPad) + '" width="' + (b[2] - b[0] + csPad * 2) + '" height="' + (b[3] - b[1] + csPad * 2) + '" fill="none" stroke="' + cfg.clearspaceColor + '" stroke-width="1.1" stroke-dasharray="6 4"/>');
      if (cfg.csShowLabel) {
        s.push('<text x="' + (b[0] - csPad + 6) + '" y="' + (b[1] - csPad + 16) + '" fill="' + cfg.clearspaceColor + '" font-family="JetBrains Mono, monospace" font-size="11">' + csTxt + '</text>');
      }
      s.push("</g>");
    }

    // 4. Dimensions
    if (state.showOverlay && cfg.enDimensions) {
      var off = Math.max(10, Math.min(54, cfg.dimOffset * 0.85));
      var topY = b[1] - off;
      var leftX = b[0] - off;
      var wTxt = cfg.dimMode === "Ratio" ? "Ratio: " + (sample.wLabel / sample.hLabel).toFixed(2) + " : 1" : "W: " + sample.wLabel + " " + cfg.abUnit;
      var hTxt = cfg.dimMode === "Ratio" ? "1.00" : "H: " + sample.hLabel + " " + cfg.abUnit;

      s.push('<g id="layer_Dimensions" stroke="' + cfg.dimColor + '" fill="' + cfg.dimColor + '" font-family="JetBrains Mono, monospace" font-size="10.5">');
      s.push('<line x1="' + b[0] + '" y1="' + topY + '" x2="' + b[2] + '" y2="' + topY + '" stroke-width="1"/>');
      s.push('<line x1="' + b[0] + '" y1="' + (topY - 4) + '" x2="' + b[0] + '" y2="' + (topY + 4) + '" stroke-width="1"/>');
      s.push('<line x1="' + b[2] + '" y1="' + (topY - 4) + '" x2="' + b[2] + '" y2="' + (topY + 4) + '" stroke-width="1"/>');
      s.push('<text x="' + ((b[0] + b[2]) / 2) + '" y="' + (topY - 6) + '" text-anchor="middle" stroke="none">' + wTxt + '</text>');

      s.push('<line x1="' + leftX + '" y1="' + b[1] + '" x2="' + leftX + '" y2="' + b[3] + '" stroke-width="1"/>');
      s.push('<line x1="' + (leftX - 4) + '" y1="' + b[1] + '" x2="' + (leftX + 4) + '" y2="' + b[1] + '" stroke-width="1"/>');
      s.push('<line x1="' + (leftX - 4) + '" y1="' + b[3] + '" x2="' + (leftX + 4) + '" y2="' + b[3] + '" stroke-width="1"/>');
      s.push('<text x="' + (leftX - 7) + '" y="' + ((b[1] + b[3]) / 2 + 4) + '" text-anchor="end" stroke="none">' + hTxt + '</text>');

      if (cfg.enMinSize) {
        s.push('<text x="' + b[0] + '" y="' + (b[3] + 22) + '" stroke="none">Min Size: ' + cfg.minSizeVal + ' ' + cfg.abUnit + '</text>');
      }
      s.push("</g>");
    }

    // 5. Logo_Fill + Logo_Stroke
    if (cfg.enLogoStyle && cfg.logoFillEnable) {
      s.push('<g id="layer_LogoFill">');
      sample.paths.forEach(function (d) {
        s.push('<path d="' + d + '" fill="' + cfg.logoFillColor + '" fill-opacity="' + (cfg.logoFillOpacity / 100) + '" stroke="none"/>');
      });
      s.push("</g>");
    }
    var lStk = cfg.enLogoStyle ? cfg.logoOutlineColor : "#8a8f98";
    var lSw = cfg.enLogoStyle ? cfg.logoOutlineStroke : 1.0;
    s.push('<g id="layer_LogoStroke">');
    sample.paths.forEach(function (d) {
      s.push('<path d="' + d + '" fill="none" stroke="' + lStk + '" stroke-width="' + lSw + '"/>');
    });
    s.push("</g>");

    // 6. Handles
    if (state.showOverlay && cfg.enHandle && sample.handles.length > 0) {
      var hs = Math.max(3, cfg.handleShapeSize * 0.9);
      s.push('<g id="layer_Handles">');
      sample.handles.forEach(function (t) {
        s.push('<line x1="' + t[1][0] + '" y1="' + t[1][1] + '" x2="' + t[2][0] + '" y2="' + t[2][1] + '" stroke="' + cfg.handleColor + '" stroke-width="' + cfg.handleLineStroke + '"/>');
        [t[1], t[2]].forEach(function (p) {
          s.push(cfg.handleShape === "Circle"
            ? '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (hs / 2) + '" fill="' + cfg.handleColor + '"/>'
            : '<rect x="' + (p[0] - hs / 2) + '" y="' + (p[1] - hs / 2) + '" width="' + hs + '" height="' + hs + '" fill="' + cfg.handleColor + '"/>');
        });
      });
      s.push("</g>");
    }

    // 7. Anchors
    if (state.showOverlay && cfg.enAnchor) {
      var as = Math.max(3.5, cfg.anchorSize * 0.95);
      s.push('<g id="layer_Anchors">');
      sample.anchors.forEach(function (p) {
        s.push(cfg.anchorShape === "Circle"
          ? '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (as / 2) + '" fill="' + cfg.anchorColor + '"/>'
          : '<rect x="' + (p[0] - as / 2) + '" y="' + (p[1] - as / 2) + '" width="' + as + '" height="' + as + '" fill="' + cfg.anchorColor + '"/>');
      });
      s.push("</g>");
    }

    el.mainArtboardSvg.innerHTML = s.join("");

    // Layer Tree & Metrics Bar
    var chips = [
      { key: "bgStyle", label: "Background", on: cfg.enBgStyle && cfg.artboardBgEnable, col: "#3d7eff" },
      { key: "logoFill", label: "Logo_Fill", on: cfg.enLogoStyle && cfg.logoFillEnable, col: "#ff4d6d" },
      { key: "logoStyle", label: "Logo_Stroke", on: cfg.enLogoStyle, col: "#ff4d6d" },
      { key: "grid", label: "Grid", on: cfg.enGrids, col: "#a855f7" },
      { key: "circle", label: "Circle", on: cfg.enCircle && sample.circles.length > 0, col: "#ffb703" },
      { key: "clearspace", label: "Clearspace", on: cfg.enClearspace, col: "#14b8a6" },
      { key: "dimensions", label: "Dimensions", on: cfg.enDimensions, col: "#f472b6" },
      { key: "handle", label: "Handles", on: cfg.enHandle && sample.handles.length > 0, col: "#00d4ff" },
      { key: "anchor", label: "Anchors", on: cfg.enAnchor, col: "#00ff79" }
    ];
    el.layerTree.innerHTML = '<span style="color: var(--muted); margin-right: 4px;">GridMe_Layer &gt;</span>' + chips.map(function (c) {
      return '<span class="layer-chip' + (c.on ? " on" : "") + '" data-chip-mod="' + c.key + '" title="Click to toggle" style="--lc-color:' + c.col + '">' + c.label + '</span>';
    }).join("");

    el.layerTree.querySelectorAll(".layer-chip[data-chip-mod]").forEach(function (chipEl) {
      chipEl.addEventListener("click", function () {
        var mod = chipEl.getAttribute("data-chip-mod");
        if (mod === "bgStyle") state.enBgStyle = !state.enBgStyle;
        else if (mod === "logoFill") {
          if (!state.enLogoStyle) state.enLogoStyle = true;
          state.fills.logoFill = !state.fills.logoFill;
        }
        else if (mod === "logoStyle") state.enLogoStyle = !state.enLogoStyle;
        else if (mod === "grid") state.enGrids = !state.enGrids;
        else if (mod === "circle") state.enCircle = !state.enCircle;
        else if (mod === "clearspace") state.enClearspace = !state.enClearspace;
        else if (mod === "dimensions") state.enDimensions = !state.enDimensions;
        else if (mod === "handle") state.enHandle = !state.enHandle;
        else if (mod === "anchor") state.enAnchor = !state.enAnchor;
        syncBoxes();
        syncSwatches();
        renderAll();
      });
    });

    var axesCount = sample.hAxes.length + sample.vAxes.length + sample.diagonals.length;
    el.canvasMetrics.innerHTML =
      '<span>Anchors: <strong>' + sample.anchors.length + '</strong></span>' +
      '<span>Axes: <strong>' + axesCount + '</strong></span>' +
      '<span>Circles: <strong>' + sample.circles.length + '</strong></span>';
  }

  function renderAll() {
    var cfg = getConfig();
    renderMiniPreview(cfg);
    renderMainArtboard(cfg);
    if (state.showGridMap) renderBoardGridMap();
  }

  // Accordion & Switches
  document.querySelectorAll("[data-sim-toggle]").forEach(function (cell) {
    cell.addEventListener("click", function () {
      var mod = cell.getAttribute("data-sim-toggle");
      var box = document.querySelector('.cep-mod-box[data-sim-module="' + mod + '"]');
      if (box) box.classList.toggle("is-open");
    });
  });

  function bindSwitch(btn, prop, mod) {
    btn.addEventListener("click", function () {
      state[prop] = !state[prop];
      var box = document.querySelector('.cep-mod-box[data-sim-module="' + mod + '"]');
      if (box) box.classList.toggle("is-open", state[prop]);
      syncBoxes();
      renderAll();
    });
  }

  bindSwitch(el.swAnchor, "enAnchor", "anchor");
  bindSwitch(el.swHandle, "enHandle", "handle");
  bindSwitch(el.swGrid, "enGrids", "grid");
  bindSwitch(el.swCircle, "enCircle", "circle");
  bindSwitch(el.swLogoStyle, "enLogoStyle", "logoStyle");
  bindSwitch(el.swBgStyle, "enBgStyle", "bgStyle");
  bindSwitch(el.swClearspace, "enClearspace", "clearspace");
  bindSwitch(el.swDimensions, "enDimensions", "dimensions");

  // Steppers + Horizontal Scrubbing
  document.querySelectorAll(".cep-stepper").forEach(function (cell) {
    var targetId = cell.getAttribute("data-target");
    var step = parseFloat(cell.getAttribute("data-step")) || 1;
    var min = parseFloat(cell.getAttribute("data-min"));
    var max = parseFloat(cell.getAttribute("data-max"));
    var inp = cell.querySelector(".cep-st-val");
    var minus = cell.querySelector(".minus");
    var plus = cell.querySelector(".plus");

    function setVal(v) {
      var clamped = Math.min(max, Math.max(min, v));
      inp.value = step < 1 ? Number(clamped.toFixed(1)) : Math.round(clamped);
      applyProportional(targetId);
      renderAll();
    }

    minus.addEventListener("click", function () { setVal((parseFloat(inp.value) || min) - step); });
    plus.addEventListener("click", function () { setVal((parseFloat(inp.value) || min) + step); });
    inp.addEventListener("input", function () { applyProportional(targetId); renderAll(); });

    var startX = 0, startVal = 0;
    inp.addEventListener("mousedown", function (e) {
      startX = e.clientX;
      startVal = parseFloat(inp.value) || min;
      function onMove(ev) {
        var dx = ev.clientX - startX;
        if (Math.abs(dx) > 3) {
          setVal(startVal + Math.round(dx / 6) * step);
        }
      }
      function onUp() {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
      }
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    });

    inp.addEventListener("touchstart", function (e) {
      if (!e.touches[0]) return;
      startX = e.touches[0].clientX;
      startVal = parseFloat(inp.value) || min;
    }, { passive: true });
    inp.addEventListener("touchmove", function (e) {
      if (!e.touches[0]) return;
      var dx = e.touches[0].clientX - startX;
      if (Math.abs(dx) > 6) {
        setVal(startVal + Math.round(dx / 10) * step);
      }
    }, { passive: true });
  });

  // Segmented controls
  function bindSeg(id, cb) {
    var box = document.getElementById(id);
    if (!box) return;
    box.querySelectorAll(".cep-sub-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = btn.getAttribute("data-val");
        setSeg(id, val);
        cb(val);
        renderAll();
      });
    });
  }
  bindSeg("simSeg_anchorShape", function (v) { state.anchorShape = v; });
  bindSeg("simSeg_handleShape", function (v) { state.handleShape = v; });
  bindSeg("simSeg_dimMode", function (v) { state.dimMode = v; });

  el.btnLinkAH.addEventListener("click", function () {
    state.linkedAH = !state.linkedAH;
    el.btnLinkAH.classList.toggle("active", state.linkedAH);
    if (state.linkedAH) syncRatios();
  });

  el.btnLinkGC.addEventListener("click", function () {
    state.linkedGC = !state.linkedGC;
    el.btnLinkGC.classList.toggle("active", state.linkedGC);
    if (state.linkedGC) syncRatios();
  });

  el.btnGridFull.addEventListener("click", function () { state.gridFullMargin = !state.gridFullMargin; syncBoxes(); renderAll(); });
  el.btnGridDashed.addEventListener("click", function () { state.gridDashed = !state.gridDashed; syncBoxes(); renderAll(); });
  el.btnCircleDashed.addEventListener("click", function () { state.circleDashed = !state.circleDashed; syncBoxes(); renderAll(); });
  el.btnCsRatio.addEventListener("click", function () { state.csRatioEnable = !state.csRatioEnable; syncBoxes(); renderAll(); });
  el.btnCsLabel.addEventListener("click", function () { state.csShowLabel = !state.csShowLabel; syncBoxes(); renderAll(); });
  el.btnMinSize.addEventListener("click", function () { state.enMinSize = !state.enMinSize; syncBoxes(); renderAll(); });

  el.abUnitSelect.addEventListener("change", function () {
    var prev = state.abUnit;
    var next = el.abUnitSelect.value;
    var wPt = (parseFloat(el.abPadW.value) || 500) * (UNIT_TO_PT[prev] || 1);
    var hPt = (parseFloat(el.abPadH.value) || 300) * (UNIT_TO_PT[prev] || 1);
    var mult = UNIT_TO_PT[next] || 1;
    el.abPadW.value = (next === "in" || next === "cm") ? Number((wPt / mult).toFixed(1)) : Math.round(wPt / mult);
    el.abPadH.value = (next === "in" || next === "cm") ? Number((hPt / mult).toFixed(1)) : Math.round(hPt / mult);
    state.abUnit = next;
    renderAll();
  });

  el.csUnitSelect.addEventListener("change", function () {
    state.csUnit = el.csUnitSelect.value;
    renderAll();
  });

  el.btnToggleEye.addEventListener("click", function () {
    state.showOverlay = !state.showOverlay;
    el.btnToggleEye.classList.toggle("is-off", !state.showOverlay);
    renderAll();
  });

  el.miniSvg.addEventListener("click", function (e) {
    var g = e.target.closest(".interactive-part");
    if (!g) return;
    var mod = g.getAttribute("data-jump");
    if (mod === "logoStyle") switchSimTab("appearance");
    else switchSimTab("elements");
    var box = document.querySelector('.cep-mod-box[data-sim-module="' + mod + '"]');
    if (box) box.classList.add("is-open");
  });

  // Sample Marks Switcher
  document.querySelectorAll(".doc-sample-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".doc-sample-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      state.sampleKey = btn.getAttribute("data-sample");
      renderAll();
    });
  });

  // Presets Menu
  function buildThumb(cfg) {
    var bg = (cfg.enBgStyle !== false && cfg.artboardBgEnable) ? cfg.artboardBgColor : "#141618";
    var gStroke = cfg.gridStrokeColor || "#FFFFFF";
    var lOut = cfg.logoOutlineColor || "#FFFFFF";
    var aCol = cfg.anchorColor || "#00FFB0";
    return '<svg viewBox="0 0 120 56" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="120" height="56" fill="' + bg + '"/>' +
      '<line x1="0" y1="16" x2="120" y2="16" stroke="' + gStroke + '" stroke-opacity="0.4" stroke-width="0.6"/>' +
      '<line x1="0" y1="42" x2="120" y2="42" stroke="' + gStroke + '" stroke-opacity="0.4" stroke-width="0.6"/>' +
      '<path d="M 24 52 A 36 36 0 0 1 96 52" fill="none" stroke="' + lOut + '" stroke-width="1.2"/>' +
      '<rect x="57.5" y="13.5" width="5" height="5" fill="' + aCol + '"/>' +
      '</svg>';
  }

  function refreshPresets(selName) {
    state.selectedPreset = selName || "";
    el.presetLabel.textContent = state.selectedPreset || "Select Preset ...";
    el.presetGrid.innerHTML = "";
    Object.keys(presetsStore).forEach(function (name) {
      var cfg = presetsStore[name];
      var card = document.createElement("div");
      card.className = "cep-preset-card chamfer-sm" + (name === state.selectedPreset ? " active" : "");
      card.innerHTML =
        '<div class="cep-p-head"><span class="cep-p-name">' + name + '</span>' +
        (name !== "Preset 01" ? '<button type="button" class="cep-p-del" title="Delete">✕</button>' : '') +
        '</div><div class="cep-p-thumb">' + buildThumb(cfg) + '</div>';

      var del = card.querySelector(".cep-p-del");
      if (del) {
        del.addEventListener("click", function (ev) {
          ev.stopPropagation();
          delete presetsStore[name];
          refreshPresets("Preset 01");
          applyConfig(presetsStore["Preset 01"]);
        });
      }
      card.addEventListener("click", function (ev) {
        ev.stopPropagation();
        applyConfig(cfg);
        refreshPresets(name);
        el.presetMenu.classList.remove("is-open");
        el.presetChev.classList.remove("rotated");
      });
      el.presetGrid.appendChild(card);
    });
  }

  el.presetTrigger.addEventListener("click", function (e) {
    e.stopPropagation();
    var open = el.presetMenu.classList.toggle("is-open");
    el.presetChev.classList.toggle("rotated", open);
    if (open) refreshPresets(state.selectedPreset);
  });

  el.btnSavePreset.addEventListener("click", function () {
    el.presetMenu.classList.remove("is-open");
    el.presetSelectCell.classList.add("hidden");
    el.btnSavePreset.classList.add("hidden");
    el.btnClearLayer.classList.add("hidden");
    el.presetInputCell.classList.remove("hidden");
    el.presetNameInput.value = "";
    el.presetNameInput.focus();
  });

  function closePresetInput() {
    el.presetInputCell.classList.add("hidden");
    el.presetSelectCell.classList.remove("hidden");
    el.btnSavePreset.classList.remove("hidden");
    el.btnClearLayer.classList.remove("hidden");
  }

  function savePreset() {
    var nm = el.presetNameInput.value.trim();
    if (!nm) return;
    presetsStore[nm] = getConfig();
    refreshPresets(nm);
    closePresetInput();
  }

  el.btnConfirmPreset.addEventListener("click", savePreset);
  el.btnCancelPreset.addEventListener("click", closePresetInput);
  el.presetNameInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") savePreset();
    else if (e.key === "Escape") closePresetInput();
  });

  // Panel Language Sync (EN / FR / AR)
  function syncPanelI18n() {
    var dict = SIM_I18N[state.panelLang] || SIM_I18N.en;
    if (el.langBadge) el.langBadge.textContent = state.panelLang.toUpperCase();
    document.querySelectorAll("[data-sim-i18n]").forEach(function (node) {
      var k = node.getAttribute("data-sim-i18n");
      if (dict[k]) node.textContent = dict[k];
    });
    if (el.generateLabel) {
      el.generateLabel.textContent = state.hasGenerated ? dict.regenerate : dict.generate;
    }
    if (el.newBoardLabel) {
      el.newBoardLabel.textContent = dict.newBoard;
    }
  }

  window.onWebsiteLangSync = function (lang) {
    if (SIM_I18N[lang]) {
      state.panelLang = lang;
      syncPanelI18n();
    }
  };

  if (el.btnLang) {
    el.btnLang.addEventListener("click", function () {
      var order = ["en", "fr", "ar"];
      var idx = order.indexOf(state.panelLang);
      state.panelLang = order[(idx + 1) % order.length];
      syncPanelI18n();
    });
  }

  // Info Social Links (safe obfuscated email launch)
  var siteCfg = window.GRIDME_CONFIG || {};
  function openExt(url) {
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  }
  document.querySelectorAll(".sim-soc-web").forEach(function (btn) {
    btn.addEventListener("click", function () { openExt(siteCfg.WEBSITE_URL); });
  });
  document.querySelectorAll(".sim-soc-gh").forEach(function (btn) {
    btn.addEventListener("click", function () { openExt(siteCfg.REPO_URL); });
  });
  document.querySelectorAll(".sim-soc-ig").forEach(function (btn) {
    btn.addEventListener("click", function () { openExt(siteCfg.INSTAGRAM_URL); });
  });
  document.querySelectorAll(".sim-soc-em").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var u = [109, 114, 97, 122, 97, 103, 46, 106, 111, 98];
      var d = [103, 109, 97, 105, 108, 46, 99, 111, 109];
      var toStr = function (arr) { return arr.map(function (c) { return String.fromCharCode(c); }).join(""); };
      var proto = String.fromCharCode(109, 97, 105, 108, 116, 111, 58);
      window.location.href = proto + toStr(u) + String.fromCharCode(64) + toStr(d);
    });
  });

  // Info & Reset
  el.btnInfo.addEventListener("click", function () { el.infoDrawer.classList.toggle("is-open"); });
  el.btnReset.addEventListener("click", function () {
    applyConfig(PRESET_01);
    refreshPresets("Preset 01");
  });

  // 2D Multi-Board Row-Wrapped View + Pills
  function setGridMapView(open) {
    state.showGridMap = !!open;
    if (el.artboardFrame) el.artboardFrame.classList.toggle("is-hidden", state.showGridMap);
    if (el.boardGridMap) el.boardGridMap.classList.toggle("is-open", state.showGridMap);
    if (state.showGridMap) renderBoardGridMap();
  }

  function buildBoardThumbSvg(cfg) {
    var sample = SAMPLES[state.sampleKey] || SAMPLES.gmark;
    var bg = (cfg.enBgStyle && cfg.artboardBgEnable) ? cfg.artboardBgColor : "#121417";
    var gStroke = cfg.gridStrokeColor || "#FFFFFF";
    var cStroke = cfg.circleStrokeColor || "#FFFFFF";
    var lOut = cfg.enLogoStyle ? (cfg.logoOutlineColor || "#FFFFFF") : "#8a8f98";
    var aCol = cfg.anchorColor || "#00FFB0";
    var s = ['<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg">'];
    s.push('<rect width="640" height="400" fill="' + bg + '"/>');
    if (cfg.enGrids) {
      sample.hAxes.forEach(function (y) {
        s.push('<line x1="0" y1="' + y + '" x2="640" y2="' + y + '" stroke="' + gStroke + '" stroke-opacity="0.45" stroke-width="2"/>');
      });
      sample.vAxes.forEach(function (x) {
        s.push('<line x1="' + x + '" y1="0" x2="' + x + '" y2="400" stroke="' + gStroke + '" stroke-opacity="0.45" stroke-width="2"/>');
      });
    }
    if (cfg.enCircle) {
      sample.circles.forEach(function (c) {
        s.push('<circle cx="' + c.cx + '" cy="' + c.cy + '" r="' + c.r + '" fill="none" stroke="' + cStroke + '" stroke-opacity="0.7" stroke-width="2"/>');
      });
    }
    if (cfg.enLogoStyle && cfg.logoFillEnable) {
      sample.paths.forEach(function (d) {
        s.push('<path d="' + d + '" fill="' + cfg.logoFillColor + '" fill-opacity="' + ((cfg.logoFillOpacity || 20) / 100) + '"/>');
      });
    }
    sample.paths.forEach(function (d) {
      s.push('<path d="' + d + '" fill="none" stroke="' + lOut + '" stroke-width="3"/>');
    });
    if (cfg.enAnchor) {
      sample.anchors.forEach(function (p) {
        s.push('<rect x="' + (p[0] - 5) + '" y="' + (p[1] - 5) + '" width="10" height="10" fill="' + aCol + '"/>');
      });
    }
    s.push('</svg>');
    return s.join("");
  }

  function renderBoardGridMap() {
    if (!el.boardGridCells) return;
    var items = [{ id: "active", name: "Active_Board", cfg: getConfig() }].concat(
      state.archivedBoards.map(function (b) { return { id: b.id, name: b.id, cfg: b.cfg }; })
    );
    if (el.boardGridCount) {
      el.boardGridCount.textContent = "1 Active + " + state.archivedBoards.length + " Saved";
    }
    el.boardGridCells.innerHTML = items.map(function (item, idx) {
      var col = (idx % 4) + 1;
      var row = Math.floor(idx / 4) + 1;
      var isSel = state.viewingBoard === item.id;
      return '<button type="button" class="bgm-cell' + (isSel ? " active" : "") + '" data-grid-board="' + item.id + '">' +
        buildBoardThumbSvg(item.cfg) +
        '<div class="bgm-label"><span>' + item.name + '</span><span>R' + row + '·C' + col + '</span></div>' +
        '</button>';
    }).join("");

    el.boardGridCells.querySelectorAll(".bgm-cell").forEach(function (cell) {
      cell.addEventListener("click", function () {
        var id = cell.getAttribute("data-grid-board");
        state.viewingBoard = id;
        if (id !== "active") {
          var found = state.archivedBoards.find(function (b) { return b.id === id; });
          if (found) applyConfig(found.cfg);
        }
        setGridMapView(false);
        renderBoardPills();
      });
    });
  }

  function renderBoardPills() {
    var html = '<button type="button" class="board-pill' + (!state.showGridMap && state.viewingBoard === "active" ? " active" : "") + '" data-board="active">Active_Board</button>';
    state.archivedBoards.forEach(function (b) {
      html += '<button type="button" class="board-pill' + (!state.showGridMap && state.viewingBoard === b.id ? " active" : "") + '" data-board="' + b.id + '">' + b.id + '</button>';
    });
    html += '<button type="button" class="board-pill' + (state.showGridMap ? " active" : "") + '" id="simBtn2DGrid">2D Grid' + (state.archivedBoards.length ? ' (' + (state.archivedBoards.length + 1) + ')' : '') + '</button>';
    el.boardBar.innerHTML = html;

    el.boardBar.querySelectorAll(".board-pill[data-board]").forEach(function (p) {
      p.addEventListener("click", function () {
        var id = p.getAttribute("data-board");
        state.viewingBoard = id;
        setGridMapView(false);
        if (id !== "active") {
          var found = state.archivedBoards.find(function (b) { return b.id === id; });
          if (found) applyConfig(found.cfg);
        }
        renderBoardPills();
      });
    });

    var btn2D = document.getElementById("simBtn2DGrid");
    if (btn2D) {
      btn2D.addEventListener("click", function () {
        setGridMapView(!state.showGridMap);
        renderBoardPills();
      });
    }
  }

  var simWorkbench = document.getElementById("simWorkbench");
  function setMobileSimView(view) {
    if (!simWorkbench) return;
    simWorkbench.setAttribute("data-mobile-view", view);
    document.querySelectorAll(".sim-mobile-tab").forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-sim-view") === view);
    });
  }

  document.querySelectorAll(".sim-mobile-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      setMobileSimView(tab.getAttribute("data-sim-view"));
    });
  });

  el.btnGenerate.addEventListener("click", function () {
    state.hasGenerated = true;
    state.showOverlay = true;
    if (el.btnToggleEye) el.btnToggleEye.classList.remove("is-off");
    state.viewingBoard = "active";
    setGridMapView(false);
    syncPanelI18n();
    renderBoardPills();
    el.artboardFrame.style.boxShadow = "0 0 0 1px #00ff79, 0 24px 60px rgba(0,255,121,0.18)";
    setTimeout(function () { el.artboardFrame.style.boxShadow = ""; }, 420);
    renderAll();
    if (window.innerWidth <= 768) setMobileSimView("canvas");
  });

  el.btnNewBoard.addEventListener("click", function () {
    var idx = state.archivedBoards.length + 1;
    var pad = idx < 10 ? "0" + idx : String(idx);
    var id = "Board_" + pad;
    state.archivedBoards.push({ id: id, cfg: getConfig() });
    state.hasGenerated = true;
    state.viewingBoard = "active";
    syncPanelI18n();
    renderBoardPills();
    if (state.archivedBoards.length === 1 && !state.showGridMap) {
      renderBoardGridMap();
    } else if (state.showGridMap) {
      renderBoardGridMap();
    }
    el.artboardFrame.style.boxShadow = "0 0 0 1px #00d4ff, 0 24px 60px rgba(0,212,255,0.2)";
    setTimeout(function () { el.artboardFrame.style.boxShadow = ""; }, 420);
    if (window.innerWidth <= 768) setMobileSimView("canvas");
  });

  el.btnClearLayer.addEventListener("click", function () {
    state.archivedBoards = [];
    state.viewingBoard = "active";
    state.hasGenerated = false;
    state.showOverlay = false;
    setGridMapView(false);
    el.btnToggleEye.classList.add("is-off");
    syncPanelI18n();
    renderBoardPills();
    renderAll();
    setTimeout(function () {
      state.showOverlay = true;
      el.btnToggleEye.classList.remove("is-off");
      renderAll();
    }, 650);
  });

  // Color Popover
  PALETTE.forEach(function (hex) {
    var sw = document.createElement("button");
    sw.type = "button";
    sw.className = "cep-pop-sw";
    sw.style.backgroundColor = hex;
    sw.addEventListener("click", function () {
      if (!activeColorKey) return;
      state.colors[activeColorKey] = hex;
      if (!activeColorNoNone && state.fills.hasOwnProperty(activeColorKey)) state.fills[activeColorKey] = true;
      syncSwatches();
      renderAll();
      el.colorPopover.classList.remove("is-open");
    });
    el.popSwatches.appendChild(sw);
  });

  document.querySelectorAll(".sim-color-trig").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var key = btn.getAttribute("data-color-key");
      var wasSame = el.colorPopover.classList.contains("is-open") && activeColorKey === key;
      el.colorPopover.classList.remove("is-open");
      if (wasSame) return;

      activeColorKey = key;
      activeColorNoNone = btn.getAttribute("data-no-none") === "true";
      var canNone = !activeColorNoNone && state.fills.hasOwnProperty(key);
      el.popTitle.textContent = canNone ? "Fill Color" : "Color";
      el.btnToggleNone.style.display = canNone ? "inline-block" : "none";
      el.btnToggleNone.classList.toggle("active", canNone && !state.fills[key]);

      var hasOp = state.opacities.hasOwnProperty(key);
      el.popOpacityRow.style.display = hasOp ? "flex" : "none";
      if (hasOp) {
        el.popOpacityRange.value = state.opacities[key];
        el.popOpacityVal.textContent = state.opacities[key] + "%";
      }

      var cur = state.colors[key] || "#00FFB0";
      el.nativePicker.value = cur;
      el.popHex.value = cur;

      var r = btn.getBoundingClientRect();
      el.colorPopover.style.top = Math.min(window.innerHeight - 230, r.bottom + 6) + "px";
      el.colorPopover.style.left = Math.min(window.innerWidth - 220, Math.max(10, r.left - 80)) + "px";
      el.colorPopover.classList.add("is-open");
    });
  });

  el.nativePicker.addEventListener("input", function () {
    if (!activeColorKey) return;
    var hex = el.nativePicker.value.toUpperCase();
    state.colors[activeColorKey] = hex;
    el.popHex.value = hex;
    if (!activeColorNoNone && state.fills.hasOwnProperty(activeColorKey)) state.fills[activeColorKey] = true;
    syncSwatches();
    renderAll();
  });

  el.popOpacityRange.addEventListener("input", function () {
    if (!activeColorKey || !state.opacities.hasOwnProperty(activeColorKey)) return;
    var val = parseInt(el.popOpacityRange.value, 10);
    state.opacities[activeColorKey] = val;
    el.popOpacityVal.textContent = val + "%";
    if (val > 0 && state.fills.hasOwnProperty(activeColorKey)) state.fills[activeColorKey] = true;
    syncSwatches();
    renderAll();
  });

  el.btnToggleNone.addEventListener("click", function () {
    if (!activeColorKey || activeColorNoNone || !state.fills.hasOwnProperty(activeColorKey)) return;
    state.fills[activeColorKey] = !state.fills[activeColorKey];
    el.btnToggleNone.classList.toggle("active", !state.fills[activeColorKey]);
    syncSwatches();
    renderAll();
  });

  el.btnApplyHex.addEventListener("click", function () {
    var valid = normalizeHex(el.popHex.value);
    if (valid && activeColorKey) {
      state.colors[activeColorKey] = valid;
      if (!activeColorNoNone && state.fills.hasOwnProperty(activeColorKey)) state.fills[activeColorKey] = true;
      syncSwatches();
      renderAll();
    }
    el.colorPopover.classList.remove("is-open");
  });

  document.addEventListener("click", function (e) {
    if (!el.colorPopover.contains(e.target) && !e.target.closest(".sim-color-trig")) {
      el.colorPopover.classList.remove("is-open");
    }
    if (!el.presetMenu.contains(e.target) && !el.presetTrigger.contains(e.target)) {
      el.presetMenu.classList.remove("is-open");
      el.presetChev.classList.remove("rotated");
    }
  });

  applyConfig(PRESET_01);
  refreshPresets("Preset 01");
  renderBoardPills();
  syncPanelI18n();
})();
