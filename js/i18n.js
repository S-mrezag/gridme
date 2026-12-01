/* ==========================================================================
   GridMe Website Bilingual Dictionary (EN / FR / AR with RTL Support)
   ========================================================================== */

(function () {
  var TRANSLATIONS = {
    en: {
      "nav.badge": "Free · Open Source",
      "nav.liveDemo": "Live Demo",
      "nav.features": "Features",
      "nav.install": "Install",
      "nav.support": "Open Source",
      "nav.faq": "FAQ",
      "nav.download": "Download ZIP",

      "hero.kicker": "Adobe Illustrator CEP · EN / FR / AR",
      "hero.ossBadge": "100% Free · Open Source",
      "hero.title": 'Precision <span class="accent">Logo Construction</span> Inside Illustrator.',
      "hero.sub": "Generate non-destructive construction grids, true circles, anchors, handles, clearspace, and dimensions in one click.",
      "hero.ctaPrimary": "Download ZIP (with Install Guide)",
      "hero.ctaSecondary": "Package Info",

      "sim.mobilePanel": "Panel Controls",
      "sim.mobileCanvas": "Live Artboard",
      "sim.sampleMark": "Sample Mark:",

      "spot.eyebrow": "Core Engine",
      "spot.title": "Built for Vector Precision",
      "spot.sub": "Select a module to test how GridMe builds construction geometry.",
      "spot.t1Title": "Structural Grid & True Circles",
      "spot.t1Desc": "Detects H/V/diagonal alignments and true circular arcs.",
      "spot.t2Title": "Proportional Ratio Links",
      "spot.t2Desc": "Scale Anchor, Handle, Grid, and Circle strokes together.",
      "spot.t3Title": "Split Logo_Fill & Logo_Stroke",
      "spot.t3Desc": "Fill opacity never dims your logo outline.",
      "spot.t4Title": "Clearspace & Dimensions",
      "spot.t4Desc": "1X safe zones, W × H / Ratio ticks, and Min Size.",

      "cmp.eyebrow": "Before / After",
      "cmp.title": "Raw Paths to Construction Specs",
      "cmp.beforeLabel": "Raw Path",
      "cmp.afterLabel": "GridMe_Layer",
      "cmp.tagBefore": "Raw Artboard",
      "cmp.tagAfter": "GridMe_Active_Artboard",

      "bento.eyebrow": "Key Highlights",
      "bento.title": "What GridMe Does Best",
      "bento.c1Title": "Generate → Regenerate & Source Lock",
      "bento.c1Desc": "Keeps your original source logo linked and selected after every run, preserving CompoundPath holes across RGB & CMYK.",
      "bento.c2Title": "2D Multi-Row Board Packing",
      "bento.c2Desc": "Wraps multiple New Board variations into clean rows within Illustrator's pasteboard limits so generation never stalls.",
      "bento.c3Title": "Geometry & True Arcs",
      "bento.c3Desc": "Extracts H/V/diagonal grid lines, circumcircle arcs, Bezier handles, and structural anchors.",
      "bento.c4Title": "Rules & Split Layers",
      "bento.c4Desc": "1X clearspace, W × H / Ratio dimensions, and separate Logo_Fill & Logo_Stroke groups.",
      "bento.c5Title": "Auto Locale (EN / FR / AR)",
      "bento.c5Desc": "Syncs automatically with Adobe Illustrator's UI language with instant manual switching.",

      "inst.eyebrow": "Installation",
      "inst.title": "Quick Setup (Windows & macOS)",
      "inst.zipTitle": "GridMe-Illustrator-CEP.zip",
      "inst.zipOss": "Free & Open Source",
      "inst.zipSub": "Includes the full GridMe extension folder and INSTALL.md. Refresh anytime via scripts/build-zip.py.",
      "inst.zipBtn": "Download ZIP Package",
      "inst.win1Head": "1. Copy GridMe/ into CEP Extensions",
      "inst.win2Head": "2. Enable PlayerDebugMode (if hidden)",
      "inst.win3Head": "3. Open in Illustrator",
      "inst.mac1Head": "1. Copy GridMe/ into CEP Extensions",
      "inst.mac2Head": "2. Enable PlayerDebugMode",
      "inst.mac3Head": "3. Open in Illustrator",
      "inst.treeTitle": "Extension Specs",

      "oss.cardBadge": "100% Free & Open Source",
      "oss.cardTitle": "Open Code for Designers",
      "oss.cardDesc": "Zero paywalls, zero tracking, and readable ExtendScript & CEP source included in every download.",
      "oss.repoBtn": "GitHub Repository",
      "oss.zipBtn": "Download ZIP",

      "comm.kicker": "Community Support",
      "comm.title": "Star, Share & Suggest Ideas",
      "comm.desc": "Help grow GridMe by starring the GitHub repo, sharing it with designers, or reporting bugs and feature ideas.",
      "comm.starBtn": "Star on GitHub",
      "comm.feedbackBtn": "Feedback & Ideas",

      "faq.eyebrow": "FAQ",
      "faq.title": "Key Questions",
      "faq.q1": "Which Illustrator versions are supported?",
      "faq.a1": "Adobe Illustrator CC 2015 through 2026+ ([19.0, 99.9]) on Windows and macOS, in RGB or CMYK documents.",
      "faq.q2": "Does it affect my original artwork?",
      "faq.a2": "No—GridMe builds inside GridMe_Layer and keeps your processed source logo selected for quick Regenerate tweaks.",
      "faq.q3": "What happens when I create many boards?",
      "faq.a3": "New Board wraps boards into clean 2D rows inside Illustrator's pasteboard limits so generation never stalls at the right edge.",
      "faq.q4": "Is GridMe free and open source?",
      "faq.a4": "Yes, 100% free and open source with all modules unlocked and English, French, and Arabic support.",

      "modal.title": "GridMe CEP Package",
      "modal.desc": "Includes GridMe/ extension files and INSTALL.md for Windows & macOS.",
      "modal.close": "Close",
      "modal.goInstall": "Install Guide"
    },
    fr: {
      "nav.badge": "Gratuit · Open Source",
      "nav.liveDemo": "Démo",
      "nav.features": "Fonctions",
      "nav.install": "Installer",
      "nav.support": "Open Source",
      "nav.faq": "FAQ",
      "nav.download": "Télécharger ZIP",

      "hero.kicker": "Extension Adobe Illustrator CEP · EN / FR / AR",
      "hero.ossBadge": "100% Gratuit · Open Source",
      "hero.title": 'Construction de <span class="accent">Logos de Précision</span> dans Illustrator.',
      "hero.sub": "Générez en un clic grilles de construction, cercles géométriques, ancrages, poignées, zones sûres et dimensions.",
      "hero.ctaPrimary": "Télécharger ZIP (avec Guide)",
      "hero.ctaSecondary": "Détails du pack",

      "sim.mobilePanel": "Panneau",
      "sim.mobileCanvas": "Plan de travail",
      "sim.sampleMark": "Logo test :",

      "spot.eyebrow": "Moteur Vectoriel",
      "spot.title": "Conçu pour la Précision",
      "spot.sub": "Cliquez sur un module pour tester la génération géométrique.",
      "spot.t1Title": "Grille Structurelle & Cercles",
      "spot.t1Desc": "Détecte axes H/V/diagonaux et vrais arcs circulaires.",
      "spot.t2Title": "Liens Proportionnels",
      "spot.t2Desc": "Liez la taille des ancrages, poignées, grilles et cercles.",
      "spot.t3Title": "Logo_Fill & Logo_Stroke séparés",
      "spot.t3Desc": "L'opacité du fond n'altère jamais le contour du logo.",
      "spot.t4Title": "Zone sûre & Dimensions",
      "spot.t4Desc": "Marges 1X, cotes L × H / Ratio et taille minimale.",

      "cmp.eyebrow": "Avant / Après",
      "cmp.title": "Du Tracé Brut aux Spécifications",
      "cmp.beforeLabel": "Tracé Brut",
      "cmp.afterLabel": "GridMe_Layer",
      "cmp.tagBefore": "Plan brut",
      "cmp.tagAfter": "GridMe_Active_Artboard",

      "bento.eyebrow": "Points Clés",
      "bento.title": "L'Essentiel de GridMe",
      "bento.c1Title": "Générer → Regénérer & Sélection liée",
      "bento.c1Desc": "Conserve votre logo source sélectionné après chaque génération, en préservant les tracés transparents (CompoundPath).",
      "bento.c2Title": "Disposition 2D Multi-Lignes",
      "bento.c2Desc": "Organise les nouveaux plans en grille 2D dans les limites du canevas Illustrator sans jamais bloquer.",
      "bento.c3Title": "Géométrie & Cercles Réels",
      "bento.c3Desc": "Extrait axes H/V/diagonaux, cercles par arc, poignées de Bézier et points d'ancrage.",
      "bento.c4Title": "Règles & Calques Séparés",
      "bento.c4Desc": "Zones sûres 1X, dimensions L × H / Ratio, et groupes Logo_Fill / Logo_Stroke.",
      "bento.c5Title": "Synchro Langue (EN / FR / AR)",
      "bento.c5Desc": "S'adapte automatiquement à la langue d'Illustrator avec choix manuel instantané.",

      "inst.eyebrow": "Installation",
      "inst.title": "Installation Rapide (Windows & macOS)",
      "inst.zipTitle": "GridMe-Illustrator-CEP.zip",
      "inst.zipOss": "Gratuit & Open Source",
      "inst.zipSub": "Contient le dossier GridMe complet et INSTALL.md. Actualisable via scripts/build-zip.py.",
      "inst.zipBtn": "Télécharger le ZIP",
      "inst.win1Head": "1. Copier GridMe/ dans Extensions CEP",
      "inst.win2Head": "2. Activer PlayerDebugMode (si masqué)",
      "inst.win3Head": "3. Ouvrir dans Illustrator",
      "inst.mac1Head": "1. Copier GridMe/ dans Extensions CEP",
      "inst.mac2Head": "2. Activer PlayerDebugMode",
      "inst.mac3Head": "3. Ouvrir dans Illustrator",
      "inst.treeTitle": "Spécifications",

      "oss.cardBadge": "100% Gratuit & Open Source",
      "oss.cardTitle": "Code Ouvert pour Designers",
      "oss.cardDesc": "Aucun abonnement, aucune télémétrie, et code ExtendScript/CEP lisible inclus dans l'archive.",
      "oss.repoBtn": "Dépôt GitHub",
      "oss.zipBtn": "Télécharger ZIP",

      "comm.kicker": "Soutien Communautaire",
      "comm.title": "Étoile, Partage & Idées",
      "comm.desc": "Soutenez GridMe en mettant une étoile sur GitHub, en le partageant ou en proposant des améliorations.",
      "comm.starBtn": "Étoile sur GitHub",
      "comm.feedbackBtn": "Idées & Retours",

      "faq.eyebrow": "FAQ",
      "faq.title": "Questions Fréquentes",
      "faq.q1": "Quelles versions d'Illustrator sont compatibles ?",
      "faq.a1": "Adobe Illustrator CC 2015 à 2026+ ([19.0, 99.9]) sur Windows et macOS, en RVB ou CMJN.",
      "faq.q2": "Est-ce que cela modifie mon logo original ?",
      "faq.a2": "Non — GridMe travaille dans GridMe_Layer et garde votre logo source sélectionné pour regénérer instantanément.",
      "faq.q3": "Que se passe-t-il avec beaucoup de plans ?",
      "faq.a3": "Nouveau Plan répartit les plans en lignes 2D dans les limites du canevas Illustrator sans atteindre le bord droit.",
      "faq.q4": "GridMe est-il vraiment gratuit et open source ?",
      "faq.a4": "Oui, 100% gratuit et open source, avec tous les modules débloqués en anglais, français et arabe.",

      "modal.title": "Archive GridMe CEP",
      "modal.desc": "Inclut le dossier GridMe/ et le guide INSTALL.md pour Windows & macOS.",
      "modal.close": "Fermer",
      "modal.goInstall": "Guide d'installation"
    },
    ar: {
      "nav.badge": "مجاني · مفتوح المصدر",
      "nav.liveDemo": "التجربة",
      "nav.features": "المميزات",
      "nav.install": "التثبيت",
      "nav.support": "المصدر المفتوح",
      "nav.faq": "الأسئلة",
      "nav.download": "تحميل ZIP",

      "hero.kicker": "إضافة Adobe Illustrator CEP · EN / FR / AR",
      "hero.ossBadge": "مجاني 100% · مفتوح المصدر",
      "hero.title": 'محرك <span class="accent">بناء الشعارات الهندسية</span> داخل إليستريتور.',
      "hero.sub": "أنشئ بضغطة واحدة خطوط الشبكة، الدوائر الحقيقية، نقاط الارتكاز، المقابض، مساحات الأمان والأبعاد بشكل غير مدمر.",
      "hero.ctaPrimary": "تحميل ZIP (مع دليل التثبيت)",
      "hero.ctaSecondary": "معلومات الحزمة",

      "sim.mobilePanel": "لوحة التحكم",
      "sim.mobileCanvas": "لوحة الرسم",
      "sim.sampleMark": "شعار تجريبي:",

      "spot.eyebrow": "جوهر المحرك",
      "spot.title": "مصمم لدقة المتجهات",
      "spot.sub": "اختر أي وحدة لاختبار طريقة توليد البناء الهندسي.",
      "spot.t1Title": "الشبكة البنائية والدوائر",
      "spot.t1Desc": "يرصد المحاور الأفقية والرأسية والمائلة والأقواس الدائرية.",
      "spot.t2Title": "الربط النسبي للقياسات",
      "spot.t2Desc": "ربط حجم نقاط الارتكاز والمقابض وسُمك الشبكة والدوائر معاً.",
      "spot.t3Title": "فصل Logo_Fill و Logo_Stroke",
      "spot.t3Desc": "شفافية التعبئة لا تؤثر أبداً على وضوح حدود الشعار.",
      "spot.t4Title": "مساحة الأمان والأبعاد",
      "spot.t4Desc": "إطار 1X وخطوط W × H أو النسبة والحد الأدنى للحجم.",

      "cmp.eyebrow": "قبل / بعد",
      "cmp.title": "من مسار خام إلى لوحة هندسية",
      "cmp.beforeLabel": "مسار خام",
      "cmp.afterLabel": "GridMe_Layer",
      "cmp.tagBefore": "لوحة أصلية",
      "cmp.tagAfter": "GridMe_Active_Artboard",

      "bento.eyebrow": "أهم المزايا",
      "bento.title": "ما يميز GridMe",
      "bento.c1Title": "Generate → Regenerate وتثبيت التحديد",
      "bento.c1Desc": "يحافظ على ارتباط التحديد بالشعار الأصلي بعد كل توليد، مع حماية مسارات CompoundPath في RGB وCMYK.",
      "bento.c2Title": "ترتيب شبكي 2D للوحات المتعددة",
      "bento.c2Desc": "يرتب اللوحات المولدة في صفوف منظمة داخل حدود مساحة عمل إليستريتور حتى لا يتوقف التوليد.",
      "bento.c3Title": "الهندسة والأقواس الحقيقية",
      "bento.c3Desc": "استخراج الخطوط المستقيمة والمائلة، الدوائر الهندسية، مقابض بيزييه ونقاط الارتكاز.",
      "bento.c4Title": "القواعد والطبقات المفصولة",
      "bento.c4Desc": "منطقة أمان 1X وأبعاد W × H أو Ratio وفصل Logo_Fill عن Logo_Stroke.",
      "bento.c5Title": "تناسق اللغة (EN / FR / AR)",
      "bento.c5Desc": "يتزامن تلقائياً مع لغة واجهة Adobe Illustrator مع إمكانية التبديل اليدوي.",

      "inst.eyebrow": "التثبيت",
      "inst.title": "تثبيت سريع (Windows و macOS)",
      "inst.zipTitle": "GridMe-Illustrator-CEP.zip",
      "inst.zipOss": "مجاني ومفتوح المصدر",
      "inst.zipSub": "يتضمن مجلد GridMe الكامل وملف INSTALL.md. يمكن تحديثه عبر scripts/build-zip.py.",
      "inst.zipBtn": "تحميل حزمة ZIP",
      "inst.win1Head": "1. انسخ GridMe/ إلى مجلد إضافات CEP",
      "inst.win2Head": "2. تفعيل PlayerDebugMode (عند الحاجة)",
      "inst.win3Head": "3. افتح الإضافة في إليستريتور",
      "inst.mac1Head": "1. انسخ GridMe/ إلى مجلد إضافات CEP",
      "inst.mac2Head": "2. تفعيل PlayerDebugMode",
      "inst.mac3Head": "3. افتح الإضافة في إليستريتور",
      "inst.treeTitle": "مواصفات الإضافة",

      "oss.cardBadge": "مجاني ومفتوح المصدر 100%",
      "oss.cardTitle": "كود مفتوح للمصممين",
      "oss.cardDesc": "بدون أي اشتراكات أو تتبع، مع كود ExtendScript وCEP مقروء بالكامل داخل الحزمة.",
      "oss.repoBtn": "مستودع GitHub",
      "oss.zipBtn": "تحميل ZIP",

      "comm.kicker": "دعم المجتمع",
      "comm.title": "شاركنا الدعم والأفكار",
      "comm.desc": "ادعم GridMe بوضع نجمة على GitHub أو مشاركتها مع المصممين أو إرسال اقتراحاتك وملاحظاتك.",
      "comm.starBtn": "نجمة على GitHub",
      "comm.feedbackBtn": "أفكار وملاحظات",

      "faq.eyebrow": "الأسئلة الشائعة",
      "faq.title": "أهم الأسئلة",
      "faq.q1": "ما هي إصدارات إليستريتور المدعومة؟",
      "faq.a1": "Adobe Illustrator CC 2015 حتى 2026+ ([19.0, 99.9]) على ويندوز وماك، في مستندات RGB وCMYK.",
      "faq.q2": "هل يؤثر على الشعار الأصلي؟",
      "faq.a2": "لا — يبني كل العناصر داخل GridMe_Layer ويحافظ على تحديد الشعار الأصلي لإعادة التوليد بسهولة.",
      "faq.q3": "ماذا يحدث عند إنشاء لوحات كثيرة؟",
      "faq.a3": "يرتب New Board اللوحات في صفوف 2D منظمة داخل حدود مساحة عمل إليستريتور دون توقف عند الحافة اليمنى.",
      "faq.q4": "هل GridMe مجاني ومفتوح المصدر؟",
      "faq.a4": "نعم، مجاني ومفتوح المصدر 100% بكامل وحداته وبدعم العربية والإنجليزية والفرنسية.",

      "modal.title": "حزمة GridMe CEP",
      "modal.desc": "تحتوي على مجلد GridMe/ ودليل التثبيت INSTALL.md لويندوز وماك.",
      "modal.close": "إغلاق",
      "modal.goInstall": "دليل التثبيت"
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

    if (typeof window.onWebsiteLangSync === "function") {
      window.onWebsiteLangSync(lang);
    }
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  window.GridMeSiteLang = {
    apply: applyLang,
    getCurrent: function () { return document.documentElement.lang || "en"; }
  };

  applyLang("en");
})();
