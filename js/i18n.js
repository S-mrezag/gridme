/* ==========================================================================
   GridMe Bilingual Dictionary (EN / AR with RTL Support)
   ========================================================================== */

(function () {
  var TRANSLATIONS = {
    en: {
      "nav.features": "Features",
      "nav.liveDemo": "Live Demo",
      "nav.workflow": "Workflow",
      "nav.install": "Install",
      "nav.faq": "FAQ",
      "nav.download": "Download GridMe",

      "hero.kicker": "Adobe Illustrator CEP Extension · com.salahaid.gridme",
      "hero.title": 'Precision <span class="accent">Logo Construction</span> Inside Illustrator.',
      "hero.sub": "Select any vector mark in Adobe Illustrator and generate clean construction grids, circumcircle-verified arc geometry, Bezier anchors & handles, clearspace rules, and dimension specs on a non-destructive artboard.",
      "hero.ctaPrimary": "Download GridMe Free",
      "hero.ctaSecondary": "Installation Guide",

      "sim.sampleMark": "Sample Mark:",

      "spot.eyebrow": "Architecture Deep Dive",
      "spot.title": "Engineered for Vector Logo Geometry",
      "spot.sub": "Click any module below to inspect how GridMe's ExtendScript geometry engine analyzes paths, isolates layers, and enforces brand guidelines.",
      "spot.t1Title": "Structural Grid & True Circle Engine",
      "spot.t1Desc": "Clusters straight H/V/diagonal alignments and verifies circular Bezier arcs via circumcircle fitting.",
      "spot.t2Title": "Proportional Ratio Links & Scrubbing",
      "spot.t2Desc": "Lock Anchor size with Handle size & line stroke, or lock Grid & Circle strokes together.",
      "spot.t3Title": "Separate Logo_Fill & Logo_Stroke",
      "spot.t3Desc": "Split into independent Illustrator subgroups so Fill opacity never dims your Logo Stroke.",
      "spot.t4Title": "Clearspace & Dimensions Specs",
      "spot.t4Desc": "Generate 1X/2X/3X or physical safe zones, equal-offset W × H or Ratio callouts, and Min Size notes.",

      "cmp.eyebrow": "Visual Output Comparison",
      "cmp.title": "From Raw Vector Paths to Client-Ready Specs",
      "cmp.sub": "Drag the divider across the artboard to compare an unannotated Illustrator path with GridMe's complete non-destructive construction board.",
      "cmp.beforeLabel": "Before: Raw Path Selection",
      "cmp.afterLabel": "After: GridMe_Layer Output",
      "cmp.tagBefore": "Raw Illustrator Artboard",
      "cmp.tagAfter": "GridMe_Active_Artboard",

      "bento.eyebrow": "Real Capabilities",
      "bento.title": "Every Module Extracted From GridMe's Codebase",
      "bento.sub": "Eight color-coded architectural modules across three folder tabs—Elements, Appearance, and Rules—working in both RGB and CMYK Illustrator documents.",
      "bento.c1Title": "Structural Anchors & Bezier Handles",
      "bento.c1Desc": "Detects path extrema, open endpoints, corners, and curve transitions. Renders solid Circle or Square markers with proportional Anchor ↔ Handle size and line-stroke scaling.",
      "bento.c2Title": "Construction Grid & True Circle Arcs",
      "bento.c2Desc": "Clusters straight horizontal, vertical, and diagonal segments into Full-artboard or Custom Margin lines, while circumcircle math detects true circular arcs—each with optional Dash & Gap.",
      "bento.c3Title": "Split Logo & Background",
      "bento.c3Desc": "Separates Logo_Fill (0–100% opacity or None) from Logo_Stroke, and converts artboard padding across px, pt, mm, cm, and in automatically.",
      "bento.c4Title": "Clearspace & Dimensions",
      "bento.c4Desc": "Generates proportional X-unit or fixed-unit safe zones, W × H or Ratio callouts at equal top/side offsets, plus Min Size specification text.",
      "bento.c5Title": "Visual Presets & New Board",
      "bento.c5Desc": "2-column draggable preset cards with SVG thumbnails, inline rename, HSV + recent colors popover, and New Board archival without overwriting drafts.",

      "wf.eyebrow": "Illustrator Workflow",
      "wf.title": "Four Steps Inside Adobe Illustrator",
      "wf.sub": "GridMe keeps your original logo artwork untouched and builds every construction group inside a dedicated GridMe_Layer.",
      "wf.s1Title": "Select Your Vector Mark",
      "wf.s1Desc": "Select paths, groups, or compound paths—or let GridMe automatically collect visible unlocked paths outside GridMe_Layer.",
      "wf.s2Title": "Tune Modules & Presets",
      "wf.s2Desc": "Toggle Anchor, Handle, Grid, Circle, Logo, Background, Clearspace, and Dimensions—or pick a saved preset card.",
      "wf.s3Title": "Click Generate",
      "wf.s3Desc": "GridMe creates GridMe_Active_Artboard offset safely to the right, builds all grouped sublayers, and fits the artboard to view.",
      "wf.s4Title": "Iterate With New Board",
      "wf.s4Desc": "Re-click Generate to update in place, use New Board to archive and compare variations side-by-side, or Trash to clear.",

      "inst.eyebrow": "Installation & Compatibility",
      "inst.title": "Install the GridMe CEP Extension",
      "inst.sub": "Drop the GridMe bundle folder into your Adobe CEP extensions directory, enable unsigned debug mode if needed, and launch from Window > Extensions.",
      "inst.win1Head": "1. Copy the GridMe folder to Adobe CEP Extensions",
      "inst.win1Text": "Place the entire GridMe directory (containing CSXS/manifest.xml) into the system or user CEP folder:",
      "inst.win2Head": "2. Enable PlayerDebugMode (for unsigned local installs)",
      "inst.win2Text": "If the panel does not appear or fails to load, enable CEP debug mode in Windows Registry for CSXS.9 through CSXS.12:",
      "inst.win3Head": "3. Restart Illustrator & Open GridMe",
      "inst.win3Text": "Launch Adobe Illustrator and open the panel via:",
      "inst.mac1Head": "1. Copy the GridMe folder to Adobe CEP Extensions",
      "inst.mac1Text": "Place the GridMe folder inside your system-wide or user Library CEP directory:",
      "inst.mac2Head": "2. Enable PlayerDebugMode in Terminal",
      "inst.mac2Text": "Authorize unsigned CEP extensions for CSXS 9–12, then log out/back in or restart cfprefsd:",
      "inst.mac3Head": "3. Restart Illustrator & Open GridMe",
      "inst.mac3Text": "On Apple Silicon Macs, ensure Illustrator or CEP menu matches; open via:",
      "inst.treeTitle": "Extension Bundle Structure",
      "inst.treeSub": "Verified directory layout from the GridMe CEP folder:",

      "faq.eyebrow": "Documentation & FAQ",
      "faq.title": "Frequently Asked Questions",
      "faq.q1": "Which Adobe Illustrator versions are supported?",
      "faq.a1": "Per CSXS/manifest.xml, GridMe targets Adobe Illustrator host range [19.0, 99.9] (Illustrator CC 2015 through modern Illustrator CC 2024–2026+) running on CSXS 9.0+.",
      "faq.q2": "Does GridMe modify or overwrite my original logo artwork?",
      "faq.a2": "No. hostscript.jsx duplicates your selected paths onto a new artboard (GridMe_Active_Artboard) offset past existing artboards and places all construction layers inside GridMe_Layer. Clicking Trash clears only GridMe_Layer and GridMe artboards.",
      "faq.q3": "How do Generate and New Board differ?",
      "faq.a3": "Generate updates GridMe_Active_Draft and GridMe_Active_Artboard in place so you can rapidly refine strokes and colors. New Board archives the current draft as GridMe_Board_<timestamp> and appends a fresh board beside it.",
      "faq.q4": "Does GridMe work in both RGB and CMYK Illustrator documents?",
      "faq.a4": "Yes. makeDocColor() automatically checks doc.documentColorSpace and converts your picked hex/RGB colors to CMYK percentages when working in print CMYK documents.",
      "faq.q5": "Why isn't GridMe appearing under Window > Extensions?",
      "faq.a5": "Ensure the folder inside extensions/ contains CSXS/manifest.xml directly at GridMe/CSXS/manifest.xml (not nested twice), and enable PlayerDebugMode = 1 for your Illustrator CSXS version (CSXS.9–CSXS.12) before restarting Illustrator.",

      "modal.title": "GridMe Free CEP Extension Package",
      "modal.desc": "Package the sibling GridMe/ directory directly into your Adobe CEP extensions folder. No external installer or cloud sign-in required.",
      "modal.close": "Close",
      "modal.goInstall": "Open Install Instructions"
    },
    ar: {
      "nav.features": "المميزات",
      "nav.liveDemo": "التجربة الحية",
      "nav.workflow": "آلية العمل",
      "nav.install": "التثبيت",
      "nav.faq": "الأسئلة الشائعة",
      "nav.download": "تحميل GridMe",

      "hero.kicker": "إضافة Adobe Illustrator CEP · com.salahaid.gridme",
      "hero.title": 'محرك <span class="accent">بناء الشعارات الهندسية</span> بدقة داخل إليستريتور.',
      "hero.sub": "حدّد أي شعار متجهي في Adobe Illustrator وأنشئ فوراً خطوط الشبكة البنائية، والدوائر الهندسية الحقيقية، ونقاط الارتكاز ومقابض بيزييه، ومساحات الأمان والأبعاد على لوحة عمل غير مدمرة.",
      "hero.ctaPrimary": "تحميل GridMe مجاناً",
      "hero.ctaSecondary": "دليل التثبيت",

      "sim.sampleMark": "نموذج الشعار:",

      "spot.eyebrow": "تحليل البنية البرمجية",
      "spot.title": "مصمم خصيصاً لهندسة الشعارات المتجهية",
      "spot.sub": "انقر على أي ميزة لاستعراض كيفية تحليل محرك ExtendScript للمسارات، وفصل الطبقات، وتوليد إرشادات الهوية البصرية.",
      "spot.t1Title": "محرك الشبكة البنائية والدوائر الحقيقية",
      "spot.t1Desc": "يجمع المحاور الأفقية والرأسية والمائلة ويتحقق من الأقواس الدائرية عبر حسابات الدائرة المحيطة.",
      "spot.t2Title": "الربط النسبي والسحب الرقمي المباشر",
      "spot.t2Desc": "اربط حجم نقاط الارتكاز بحجم المقابض وسُمك الخط، أو اربط سُمك الشبكة والدوائر معاً.",
      "spot.t3Title": "فصل طبقات Logo_Fill و Logo_Stroke",
      "spot.t3Desc": "فصل التعبئة عن الحدود في مجموعتين مستقلتين حتى لا تؤثر شفافية التعبئة على وضوح الحد الخارجي.",
      "spot.t4Title": "قواعد مساحة الأمان والأبعاد القياسية",
      "spot.t4Desc": "إنشاء مناطق أمان بوحدات 1X/2X أو وحدات قياس حقيقية، مع خطوط W × H أو النسبة والحد الأدنى للحجم.",

      "cmp.eyebrow": "مقارنة النتائج بصرياً",
      "cmp.title": "من مسارات خام إلى لوحة عرض هندسية متكاملة",
      "cmp.sub": "اسحب الفاصل عبر لوحة الرسم لمقارنة مسار الشعار العادي مع لوحة البناء الهندسية الكاملة التي يولدها GridMe.",
      "cmp.beforeLabel": "قبل: مسار خام بدون شبكة",
      "cmp.afterLabel": "بعد: مخرجات GridMe_Layer",
      "cmp.tagBefore": "لوحة إليستريتور الأصلية",
      "cmp.tagAfter": "GridMe_Active_Artboard",

      "bento.eyebrow": "القدرات الفعلية",
      "bento.title": "جميع الوحدات المستخرجة من الكود المصدري لـ GridMe",
      "bento.sub": "ثماني وحدات مرمزة بالألوان موزعة على ثلاثة تبويبات — Elements و Appearance و Rules — وتعمل في مستندات RGB و CMYK.",
      "bento.c1Title": "نقاط الارتكاز ومقابض بيزييه",
      "bento.c1Desc": "يرصد الحدود القصوى، والزوايا، ونقاط التحول المنحنية مع خيارات الدائرة أو المربع وربط الحجم النسبي مع المقابض.",
      "bento.c2Title": "خطوط الشبكة والأقواس الدائرية الحقيقية",
      "bento.c2Desc": "يمدد الخطوط المستقيمة والمائلة على كامل اللوحة أو بهامش مخصص، ويكتشف الدوائر الحقيقية مع خيار الخطوط المتقطعة.",
      "bento.c3Title": "فصل الشعار وخلفية اللوحة",
      "bento.c3Desc": "يفصل Logo_Fill (بشفافية 0–100% أو بدون تعبئة) عن Logo_Stroke، ويحوّل هوامش اللوحة تلقائياً بين px و pt و mm و cm و in.",
      "bento.c4Title": "مساحة الأمان والأبعاد",
      "bento.c4Desc": "يولد إطار Clearspace بنظام 1X أو وحدات قياس دقيقة، مع خطوط أبعاد متساوية المسافة ومؤشر Min Size.",
      "bento.c5Title": "القوالب المرئية وتعدد اللوحات",
      "bento.c5Desc": "قائمة قوالب من عمودين قابلة للسحب وإعادة الترتيب وإعادة التسمية، مع زر New Board لحفظ النسخ دون استبدالها.",

      "wf.eyebrow": "خطوات العمل داخل إليستريتور",
      "wf.title": "أربع خطوات سريعة داخل Adobe Illustrator",
      "wf.sub": "يحافظ GridMe على شعارك الأصلي سليماً دون تعديل، ويبني جميع عناصر الشبكة داخل طبقة مستقلة باسم GridMe_Layer.",
      "wf.s1Title": "1. حدد الشعار المتجهي",
      "wf.s1Desc": "اختر المسارات أو المجموعات، أو اترك الإضافة تجمع المسارات المرئية غير المقفلة تلقائياً خارج GridMe_Layer.",
      "wf.s2Title": "2. اضبط الوحدات والقوالب",
      "wf.s2Desc": "فعّل أو عطّل Anchor و Handle و Grid و Circle و Logo و Background و Clearspace و Dimensions أو اختر قالباً جاهزاً.",
      "wf.s3Title": "3. انقر Generate",
      "wf.s3Desc": "تُنشأ لوحة GridMe_Active_Artboard في مساحة فارغة مع تنظيم كل المجموعات وتوسيط العرض تلقائياً.",
      "wf.s4Title": "4. طوّر عبر New Board",
      "wf.s4Desc": "أعد الضغط على Generate للتحديث الفوري، أو استخدم New Board لأرشفة اللوحة الحالية وإنشاء نسخة جديدة بجانبها.",

      "inst.eyebrow": "التثبيت والتوافق",
      "inst.title": "تثبيت إضافة GridMe CEP",
      "inst.sub": "انسخ مجلد الإضافة GridMe إلى مسار إضافات Adobe CEP، وفعّل وضع التصحيح للإضافات المحلية عند الحاجة، ثم افتحها من قائمة Window > Extensions.",
      "inst.win1Head": "1. انسخ مجلد GridMe إلى مسار إضافات CEP",
      "inst.win1Text": "ضع مجلد GridMe بالكامل (الذي يحتوي على CSXS/manifest.xml) في أحد المسارين التاليين:",
      "inst.win2Head": "2. تفعيل PlayerDebugMode (للتثبيت المحلي غير الموقّع)",
      "inst.win2Text": "إذا لم تظهر اللوحة، فعّل وضع المطور في سجل ويندوز لإصدارات CSXS.9 حتى CSXS.12:",
      "inst.win3Head": "3. أعد تشغيل إليستريتور وافتح GridMe",
      "inst.win3Text": "افتح Adobe Illustrator ثم انتقل إلى القائمة:",
      "inst.mac1Head": "1. انسخ مجلد GridMe إلى مسار إضافات CEP",
      "inst.mac1Text": "ضع مجلد GridMe داخل مجلد Library الخاص بالنظام أو بالمستخدم:",
      "inst.mac2Head": "2. تفعيل PlayerDebugMode عبر Terminal",
      "inst.mac2Text": "اسمح بتشغيل إضافات CEP المحلية لإصدارات CSXS 9–12 ثم أعد تشغيل النظام أو الجلسة:",
      "inst.mac3Head": "3. أعد تشغيل إليستريتور وافتح GridMe",
      "inst.mac3Text": "بعد إعادة التشغيل، افتح الإضافة من القائمة التالية:",
      "inst.treeTitle": "بنية حزمة الإضافة",
      "inst.treeSub": "الهيكلة الفعلية للملفات داخل مجلد GridMe:",

      "faq.eyebrow": "التوثيق والأسئلة الشائعة",
      "faq.title": "الأسئلة المتكررة",
      "faq.q1": "ما هي إصدارات Adobe Illustrator المدعومة؟",
      "faq.a1": "وفق ملف CSXS/manifest.xml، تدعم الإضافة إصدارات Adobe Illustrator من [19.0, 99.9] (من CC 2015 حتى CC 2024–2026+) على بيئة CSXS 9.0 فأحدث.",
      "faq.q2": "هل يقوم GridMe بتعديل أو حذف ملف الشعار الأصلي؟",
      "faq.a2": "لا. يقوم hostscript.jsx بنسخ المسارات المحددة إلى لوحة جديدة (GridMe_Active_Artboard) ووضع جميع الطبقات البنائية داخل GridMe_Layer فقط.",
      "faq.q3": "ما الفرق بين Generate و New Board؟",
      "faq.a3": "زر Generate يحدّث المسودة النشطة في مكانها لتعديل الألوان والسُمك بسرعة، بينما يقوم New Board بأرشفة اللوحة الحالية باسم GridMe_Board_<timestamp> وإنشاء لوحة جديدة مستقلة.",
      "faq.q4": "هل يدعم GridMe مستندات RGB و CMYK؟",
      "faq.a4": "نعم. تتحقق الدالة makeDocColor() تلقائياً من نظام ألوان المستند وتحول قيم الألوان إلى CMYK عند العمل على ملفات الطباعة.",
      "faq.q5": "لماذا لا تظهر الإضافة في قائمة Window > Extensions؟",
      "faq.a5": "تأكد من وجود ملف CSXS/manifest.xml مباشرة داخل GridMe/CSXS/manifest.xml (بدون مجلد مكرر)، وتأكد من تفعيل PlayerDebugMode = 1 لإصدار CSXS الخاص بنسختك.",

      "modal.title": "حزمة إضافة GridMe المجانية (CEP)",
      "modal.desc": "انسخ مجلد GridMe/ الموجود بجانب هذا الموقع مباشرة إلى مجلد إضافات Adobe CEP دون الحاجة لأي برنامج تثبيت خارجي.",
      "modal.close": "إغلاق",
      "modal.goInstall": "عرض خطوات التثبيت"
    }
  };

  function applyLang(lang) {
    var dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  applyLang("en");
})();
