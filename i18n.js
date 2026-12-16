// cu-scav.exp.dog 语言切换：首次访问按 IP 所在国家自动选语言，
// 手动选择后记在 localStorage，之后不再自动覆盖。
(function () {
  "use strict";

  var LANGS = ["zh", "en", "fr", "de"];
  var LABELS = { zh: "中文", en: "English", fr: "Français", de: "Deutsch" };
  var HTML_LANG = { zh: "zh-CN", en: "en", fr: "fr", de: "de" };

  var DICT = {
    zh: {
      docTitle: "cu-scav.exp.dog · 小西风的野战医疗站",
      subtitle: "这里是 <b>Casualties: Unknown</b> 的粉丝小窝，也是小西风的野战医疗站。<br>每一只下洞的 exp 小狗，都可以在这里歇一歇、包扎一下伤口。",
      status: "医疗站正在搭建中 · 2026-12-16 立起门牌",
      artTitle: "Expie 艺术收藏",
      artDesc: "收集大家画的 Expie：同人图、皮肤、像素小狗。每一张都会标注作者与出处。",
      medTitle: "野战医疗手册",
      medDesc: "出血、骨折、感染、低温、失血性休克……Zephrex 亲手写的急救卡，下洞前先看一眼。",
      navTitle: "下潜导航",
      navDesc: "好用的攻略、Wiki、皮肤站与 Mod 链接收在一起，不用每次现搜。",
      logTitle: "下潜日志",
      logDesc: "每一局的病历：到达层数、死因、捡到的宝贝，还有小狗的心情。",
      footer: "由 Tigrex 与 Zephrex 一起慢慢搭建 · 非官方粉丝站，与游戏开发者无关"
    },
    en: {
      docTitle: "cu-scav.exp.dog · Zephrex's Field Medic Station",
      subtitle: "A fan burrow for <b>Casualties: Unknown</b>, and Zephrex's field medic station.<br>Every exp pup heading down the caves can rest here and get patched up.",
      status: "The medic station is under construction · signpost raised 2026-12-16",
      artTitle: "Expie Art Collection",
      artDesc: "Fan art, skins and pixel pups of Expie, collected with credit to every artist and source.",
      medTitle: "Field Medic Handbook",
      medDesc: "Bleeding, fractures, infection, hypothermia, hypovolemic shock… first-aid cards written by Zephrex. Read before you descend.",
      navTitle: "Descent Navigation",
      navDesc: "Guides, wikis, skin databases and mod links, gathered in one place.",
      logTitle: "Descent Log",
      logDesc: "A medical record for every run: depth reached, cause of death, loot found, and how the pup felt.",
      footer: "Built slowly by Tigrex & Zephrex · Unofficial fan site, not affiliated with the developers"
    },
    fr: {
      docTitle: "cu-scav.exp.dog · Poste médical de Zephrex",
      subtitle: "Un petit terrier de fans pour <b>Casualties: Unknown</b>, et le poste médical de campagne de Zephrex.<br>Chaque petit exp qui descend dans les grottes peut s'y reposer et se faire soigner.",
      status: "Le poste médical est en construction · enseigne posée le 2026-12-16",
      artTitle: "Collection d'art Expie",
      artDesc: "Fanarts, skins et petits chiens en pixel art, avec le nom de chaque artiste et la source.",
      medTitle: "Manuel médical de campagne",
      medDesc: "Hémorragie, fractures, infection, hypothermie, choc hypovolémique… les fiches de premiers secours écrites par Zephrex, à lire avant de descendre.",
      navTitle: "Navigation de descente",
      navDesc: "Guides, wikis, bases de skins et liens de mods, réunis au même endroit.",
      logTitle: "Journal de descente",
      logDesc: "Le dossier médical de chaque partie : profondeur atteinte, cause du décès, butin trouvé et humeur du petit chien.",
      footer: "Construit lentement par Tigrex & Zephrex · Site de fans non officiel, sans lien avec les développeurs"
    },
    de: {
      docTitle: "cu-scav.exp.dog · Zephrex' Feldlazarett",
      subtitle: "Ein Fan-Bau für <b>Casualties: Unknown</b> und Zephrex' Feldlazarett.<br>Jeder exp-Welpe auf dem Weg in die Höhlen kann sich hier ausruhen und verarzten lassen.",
      status: "Das Feldlazarett ist im Aufbau · Wegweiser aufgestellt am 16.12.2026",
      artTitle: "Expie-Kunstsammlung",
      artDesc: "Fanart, Skins und Pixel-Welpen von Expie, gesammelt mit Angabe von Künstler und Quelle.",
      medTitle: "Feldmedizin-Handbuch",
      medDesc: "Blutungen, Knochenbrüche, Infektionen, Unterkühlung, hypovolämischer Schock … Erste-Hilfe-Karten von Zephrex. Vor dem Abstieg lesen.",
      navTitle: "Abstiegs-Navigation",
      navDesc: "Guides, Wikis, Skin-Datenbanken und Mod-Links an einem Ort gesammelt.",
      logTitle: "Abstiegs-Tagebuch",
      logDesc: "Eine Krankenakte für jeden Run: erreichte Tiefe, Todesursache, gefundene Beute und die Stimmung des Welpen.",
      footer: "Langsam gebaut von Tigrex & Zephrex · Inoffizielle Fanseite, ohne Verbindung zu den Entwicklern"
    }
  };

  // 国家代码 → 语言（只覆盖我们有的四门语言，其余默认英文）
  var COUNTRY_LANG = {
    CN: "zh", TW: "zh", HK: "zh", MO: "zh", SG: "zh", MY: "zh",
    FR: "fr", BE: "fr", LU: "fr", MC: "fr",
    DE: "de", AT: "de", LI: "de"
    // CH / CA 等多语言国家不按 IP 定，交给浏览器语言
  };

  function apply(lang) {
    if (LANGS.indexOf(lang) === -1) lang = "en";
    var dict = DICT[lang];
    document.documentElement.lang = HTML_LANG[lang];
    if (dict.docTitle) document.title = dict.docTitle;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });
    var btn = document.getElementById("lang-btn-label");
    if (btn) btn.textContent = LABELS[lang];
    document.querySelectorAll(".lang-option").forEach(function (opt) {
      opt.classList.toggle("active", opt.getAttribute("data-lang") === lang);
      opt.setAttribute("aria-checked", opt.getAttribute("data-lang") === lang ? "true" : "false");
    });
    return lang;
  }

  function browserLang() {
    var list = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).slice(0, 2).toLowerCase();
      if (LANGS.indexOf(code) !== -1) return code;
    }
    return "en";
  }

  function detectByIp() {
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 2500) : null;
    return fetch("https://ipwho.is/", ctrl ? { signal: ctrl.signal } : {})
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (timer) clearTimeout(timer);
        var cc = data && data.country_code;
        return (cc && COUNTRY_LANG[cc]) || null;
      })
      .catch(function () { return null; });
  }

  function init() {
    // 语言选择器交互
    var wrap = document.getElementById("lang-switch");
    var btn = document.getElementById("lang-btn");
    var menu = document.getElementById("lang-menu");
    if (wrap && btn && menu) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = menu.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      document.addEventListener("click", function () {
        menu.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      });
      menu.querySelectorAll(".lang-option").forEach(function (opt) {
        opt.addEventListener("click", function () {
          var lang = opt.getAttribute("data-lang");
          try { localStorage.setItem("cu-scav-lang", lang); } catch (e) {}
          apply(lang);
          menu.classList.remove("open");
          btn.setAttribute("aria-expanded", "false");
        });
      });
    }

    var saved = null;
    try { saved = localStorage.getItem("cu-scav-lang"); } catch (e) {}
    if (saved && LANGS.indexOf(saved) !== -1) {
      apply(saved);
      return;
    }
    // 首次访问：先按浏览器语言渲染避免空白，IP 结果回来再切换
    apply(browserLang());
    detectByIp().then(function (lang) {
      if (lang) apply(lang);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
