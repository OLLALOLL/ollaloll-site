(function () {
  "use strict";

  const SITE = {
    name: "OLLALOLL",
    siteUrl: "https://ollaloll.com",
    tagline: "Texture packs, addons and scripts for Minecraft Bedrock Edition.",
    intro: "OLLALOLL is a Minecraft Bedrock developer. Browse my public projects, read the install guide, or send me a message.",
    what: [
      { type: "texturepack", title: "Texture packs", text: "Custom textures and looks for Bedrock resource packs." },
      { type: "addon", title: "Addons", text: "Behavior and resource packs that change how the game plays." },
      { type: "script", title: "Scripts", text: "Gameplay logic written with the Script API in JavaScript." },
    ],
    avatar: "assets/avatar.webp",
    about: {
      developer: {
        title: "Building for Bedrock",
        text: [
          "I'm OLLALOLL, a Minecraft Bedrock developer. I make texture packs, addons and scripts, and most of my time goes into the Script API, where a bit of JavaScript can change how an entire server plays.",
          "My OLLA series covers what servers actually need and other small quality-of-life packs. I care about commands that feel native, menus that are quick to use, and code that is easy to fix when Bedrock changes under it.",
          "Everything I've released publicly lives on the Projects page.",
        ],
      },
      obsessions: {
        title: "What I'm into",
        text: ["Minecraft isn't only what I build for, it's what I play. If there's a fight to win, a machine to figure out or a clever trick to pull off, I'm in."],
        items: [
          { title: "PvP", text: "Fast fights, tight combos, kits and arenas. I love the mechanics people argue about, which is why I ended up building a tier list around them." },
          { title: "Redstone", text: "Farms, hidden doors, clocks and contraptions. Redstone is programming with blocks, and I never get tired of a clean, compact build." },
          { title: "Trapping", text: "Trap design is a craft: hiding it, baiting it and getting the timing exactly right. I enjoy building traps almost as much as watching them work." },
          { title: "Commands", text: "Command blocks, selectors and long execute chains. Commands are where a lot of my addon ideas begin, and custom commands are my favorite part of the Script API." },
        ],
      },
      web: {
        title: "Also a web developer",
        text: [
          "Outside Minecraft I build websites and web apps. I work in plain HTML, CSS and JavaScript, use Supabase for accounts, databases and storage, and like shipping things people can actually use. I build Discord bots too.",
          "I'm the founder of Genghis Tiers, a Minecraft PvP tier list and leaderboard.",
        ],
        items: [
          { title: "Genghis Tiers", text: "A PvP tier list and leaderboard with per-gamemode ratings.", url: "https://ollaloll.com/genghistiers" },
          { title: "Beaver Transceiver", text: "A mobile-first, Discord-like group chat app with accounts, friends and realtime DMs.", url: "https://ollaloll.com/beaver" },
        ],
      },
    },
    supabase: {
      url: "https://zrslvneipbgtivhlygfd.supabase.co",
      key: "sb_publishable_3M5msWhxHlC7cOfY5X4NeQ_Lbc1bR3f",
      anonJwt:
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpyc2x2bmVpcGJndGl2aGx5Z2ZkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk3MjUyOTAsImV4cCI6MjEwNTMwMTI5MH0.SaJ4yOFo5-p7iTP-aGT_r75bwaC-spe2JSyfnPHle7Q",
    },
    email: "ollaloll@outlook.com",
    discord: { handle: "itzgerog", server: "https://discord.gg/KRNhhbacwz", clientId: "1553429538547957801" },
    links: [
      { id: "youtube", label: "YouTube", handle: "", url: "" },
      { id: "github", label: "GitHub", handle: "", url: "" },
      { id: "x", label: "X (Twitter)", handle: "@gerog12345", url: "https://x.com/gerog12345" },
      { id: "tiktok", label: "TikTok", handle: "@ollaloll", url: "https://www.tiktok.com/@ollaloll" },
    ],
    donate: { url: "" },
  };
  const S = SITE;
  const SB = S.supabase || {};
  const I = window.I18N || { languages: [], ui: {} };
  const packs = (window.I18N_PACKS = window.I18N_PACKS || {});
  const self = document.currentScript;
  const JS_BASE = self ? new URL(".", self.src).href : "js/";
  const ASSET_BASE = self ? new URL("../assets/", self.src).href : "assets/";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const SLIDE_MS = 700;
  const SLIDE_HOLD_MS = 5000;
  const MESSAGE_COOLDOWN_MS = 30000;
  const DOWNLOAD_DEDUPE_MS = 24 * 60 * 60 * 1000;
  const LOCALES = { en: "en-GB", pt: "pt-BR" };
  const TYPES = ["texturepack", "addon", "script"];
  const BINGO_COLORS = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f43f5e"];

  const ICONS = {
    discord: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>',
    youtube: '<rect x="3" y="5" width="18" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
    github: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12"/>',
    x: '<path d="M5 5l14 14M19 5L5 19"/>',
    tiktok: '<path d="M15 3v11a4 4 0 1 1-3-3.87"/><path d="M15 7a5 5 0 0 0 5 5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    prev: '<path d="m15 6-6 6 6 6"/>',
    next: '<path d="m9 6 6 6-6 6"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    texturepack: '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
    addon: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    script: '<path d="M9 4H8a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h1M15 4h1a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2h-1"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h5v18H6a2 2 0 0 1-2-2z"/><path d="M20 5a2 2 0 0 0-2-2h-5v18h5a2 2 0 0 0 2-2z"/>',
    library: '<rect x="4" y="4" width="16" height="4" rx="1"/><rect x="4" y="10" width="16" height="4" rx="1"/><rect x="4" y="16" width="16" height="4" rx="1"/>',
    quote: '<path d="M6 7c-2 1-3 3-3 5h3v5H3v-5c0-2 1-4 3-5z"/><path d="M15 7c-2 1-3 3-3 5h3v5h-3v-5c0-2 1-4 3-5z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    bell: '<path d="M6 10a6 6 0 0 1 12 0v4l2 3H4l2-3z"/><path d="M9.5 20a2.5 2.5 0 0 0 5 0"/>',
    rss: '<path d="M5 5a14 14 0 0 1 14 14"/><path d="M5 11a8 8 0 0 1 8 8"/><circle cx="6" cy="18" r="1.5"/>',
    offline: '<path d="M8 16a4 4 0 0 1 .5-7.95A5.5 5.5 0 0 1 18.9 10 3.5 3.5 0 0 1 18.5 16"/><path d="M4 4l16 16"/>',
  };

  const icon = (name) =>
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    (ICONS[name] || ICONS.link) +
    "</svg>";

  const isWebUrl = (value) => /^https?:\/\//i.test(value || "");
  const get = (obj, path) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);

  function readStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, String(value));
    } catch (error) {}
  }

  function debounce(fn, wait) {
    let timer = null;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), wait);
    };
  }

  // Shares text via the native share sheet when available (mobile, and
  // modern desktop browsers); otherwise copies it to the clipboard. Only
  // flashes the "copied" feedback for the clipboard path — the OS share
  // sheet appearing is its own confirmation, so nothing is copied there.
  function shareOrCopy(text, { button, copiedLabel, resetDelay = 1500 } = {}) {
    const flashCopied = () => {
      if (!button) return;
      const original = button.dataset.shareOriginal ?? button.textContent;
      button.dataset.shareOriginal = original;
      button.classList.add("is-copied");
      if (copiedLabel) button.textContent = copiedLabel;
      setTimeout(() => {
        button.classList.remove("is-copied");
        if (copiedLabel) button.textContent = button.dataset.shareOriginal;
      }, resetDelay);
    };
    if (navigator.share) {
      navigator.share({ text }).catch(() => {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(flashCopied).catch(() => {});
      return;
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      flashCopied();
    } catch (error) {}
  }

  // Saves a form's own typed-in values to localStorage as the person types
  // (debounced) and restores them on load, so an accidental reload or
  // back-swipe mid-message doesn't lose a half-written contact message or
  // bug report. Skips the honeypot and any hidden field — those back
  // custom dropdowns (project/platform) or auth tokens (discordProof)
  // whose visible UI wouldn't be kept in sync by a raw value restore, and
  // a hidden field is never something the person actually typed anyway.
  function initFormDraft(form, keySuffix) {
    if (!form) return { clear: () => {} };
    const key = "draft:" + keySuffix;
    const fieldList = () =>
      Array.from(form.elements).filter(
        (field) => field.name && field.name !== "_gotcha" && !["hidden", "submit", "button", "file"].includes(field.type)
      );

    function save() {
      const data = {};
      fieldList().forEach((field) => {
        if (field.type === "checkbox") data[field.name] = field.checked;
        else if (field.type === "radio") {
          if (field.checked) data[field.name] = field.value;
        } else data[field.name] = field.value;
      });
      writeStorage(key, JSON.stringify(data));
    }

    function restore() {
      const raw = readStorage(key);
      if (!raw) return;
      let data;
      try {
        data = JSON.parse(raw);
      } catch (error) {
        return;
      }
      fieldList().forEach((field) => {
        if (!(field.name in data)) return;
        if (field.type === "checkbox") field.checked = Boolean(data[field.name]);
        else if (field.type === "radio") field.checked = field.value === data[field.name];
        else field.value = data[field.name];
      });
    }

    function clear() {
      try {
        localStorage.removeItem(key);
      } catch (error) {}
    }

    restore();
    form.addEventListener("input", debounce(save, 400));
    return { clear };
  }

  function el(tag, attrs = {}, kids = []) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value === false || value == null) continue;
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else if (key === "html") node.innerHTML = value;
      else node.setAttribute(key, value === true ? "" : value);
    }
    (Array.isArray(kids) ? kids : [kids]).forEach((kid) => {
      if (kid != null) node.append(kid);
    });
    return node;
  }

  let toastStack = null;

  function ensureToastStack() {
    if (!toastStack || !toastStack.isConnected) {
      toastStack = el("div", { class: "toast-stack", role: "status", "aria-live": "polite", "aria-atomic": "false" });
      document.body.append(toastStack);
    }
    return toastStack;
  }

  function showToast(message, isError) {
    if (!message) return;
    const stack = ensureToastStack();
    const toast = el("div", { class: "toast" + (isError ? " is-error" : ""), tabindex: "0" }, el("span", { text: message }));
    const remove = () => {
      toast.classList.remove("is-visible");
      setTimeout(() => toast.remove(), 220);
    };
    toast.addEventListener("click", remove);
    stack.append(toast);
    requestAnimationFrame(() => toast.classList.add("is-visible"));
    setTimeout(remove, 4200);
  }

  function skeletonBlock(count) {
    return el(
      "div",
      { class: "skeleton-group", "aria-hidden": "true" },
      Array.from({ length: count || 3 }, () =>
        el("div", { class: "skeleton-card" }, [
          el("div", { class: "skeleton-line skeleton-thumb" }),
          el("div", { class: "skeleton-line skeleton-line-tag" }),
          el("div", { class: "skeleton-line skeleton-line-title" }),
          el("div", { class: "skeleton-line" }),
          el("div", { class: "skeleton-line skeleton-line-short" }),
          el("div", { class: "skeleton-btns" }, [
            el("div", { class: "skeleton-line skeleton-btn" }),
            el("div", { class: "skeleton-line skeleton-btn" }),
          ]),
        ])
      )
    );
  }

  let lang = "en";

  function t(key, vars) {
    const pack = packs[lang];
    let text = pack && pack.ui && pack.ui[key] !== undefined ? pack.ui[key] : I.ui[key];
    if (text === undefined) return key;
    return vars ? text.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? vars[name] : m)) : text;
  }

  function pick(path) {
    const pack = packs[lang];
    const translated = pack && pack.content ? get(pack.content, path) : undefined;
    return translated !== undefined ? translated : get(S, path);
  }

  function merged(path) {
    const base = get(S, path) || [];
    const pack = packs[lang];
    const translated = (pack && pack.content && get(pack.content, path)) || [];
    return base.map((item, i) => Object.assign({}, item, translated[i]));
  }

  const brand = (text) => (S.name && S.name !== "OLLALOLL" ? text.replace(/OLLALOLL/g, S.name) : text);


  function loadPack(code) {
    if (code === "en" || packs[code]) return Promise.resolve();
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = JS_BASE + "lang/" + code + ".js";
      script.onload = script.onerror = () => resolve();
      document.head.append(script);
    });
  }

  function formatDate(value) {
    return new Intl.DateTimeFormat(LOCALES[lang] || lang, {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }).format(new Date(value));
  }

  function formatSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  const nav = $(".nav");
  const toggle = $(".nav-toggle");
  const discord = S.discord || {};
  const donate = S.donate || {};

  function hideOrLink(nodes, url) {
    nodes.forEach((node) => {
      if (!url) {
        node.hidden = true;
        return;
      }
      if (node.tagName === "A") {
        node.href = url;
        node.target = "_blank";
        node.rel = "noopener";
      }
    });
  }

  function applyStatic() {
    document.documentElement.lang = lang;

    $$("[data-i18n]").forEach((node) => (node.textContent = t(node.dataset.i18n)));
    $$("[data-i18n-html]").forEach((node) => (node.innerHTML = t(node.dataset.i18nHtml)));
    $$("[data-i18n-attr]").forEach((node) =>
      node.dataset.i18nAttr.split(";").forEach((pair) => {
        const at = pair.indexOf(":");
        node.setAttribute(pair.slice(0, at), t(pair.slice(at + 1)));
      })
    );
    $$("[data-site]").forEach((node) => {
      const key = node.dataset.site;
      const value = key === "name" ? S.name : pick(key);
      if (typeof value === "string" && value) node.textContent = value;
    });

    const page = document.documentElement.dataset.page;
    if (page) {
      const title = brand(t("meta." + page + ".title"));
      const description = brand(t("meta." + page + ".desc"));
      document.title = title;
      [["meta[name=description]", description], ["meta[property='og:title']", title], ["meta[property='og:description']", description]].forEach(
        ([selector, content]) => {
          const meta = $(selector);
          if (meta) meta.setAttribute("content", content);
        }
      );
    }

    $$("[data-year]").forEach((node) => (node.textContent = new Date().getFullYear()));
  }

  const renderers = [];

  function setLanguage(code) {
    return loadPack(code).then(() => {
      lang = packs[code] || code === "en" ? code : "en";
      writeStorage("lang", lang);
      applyStatic();
      renderers.forEach((render) => render());
    });
  }

  function initNav() {
    if (!nav || !toggle) return;
    let closeTimer = null;
    toggle.addEventListener("click", () => {
      clearTimeout(closeTimer);
      const wasOpen = nav.classList.contains("is-open") && !nav.classList.contains("is-closing");
      const open = !wasOpen;
      if (open) {
        nav.classList.remove("is-closing");
        nav.classList.add("is-open");
      } else {
        nav.classList.add("is-closing");
        closeTimer = setTimeout(() => nav.classList.remove("is-open", "is-closing"), 220);
      }
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", t(open ? "close" : "menu"));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open") && !nav.classList.contains("is-closing")) {
        toggle.click();
        toggle.focus();
      }
    });
  }

  function initSwitchers() {
    const flagSrc = (flag) => ASSET_BASE + "flags/" + flag + ".svg";
    const views = $$("[data-lang]").map((root) => {
      const flag = el("img", { class: "flag", alt: "", width: "30", height: "30" });
      const button = el("button", { class: "lang-btn", type: "button", "aria-haspopup": "true", "aria-expanded": "false" }, flag);
      const list = el("ul", { class: "lang-list", hidden: true });
      const items = I.languages.map((language) => {
        const item = el("button", { class: "lang-item", type: "button", lang: language.code }, [
          el("img", { class: "flag", src: flagSrc(language.flag), alt: "", width: "24", height: "24" }),
          el("span", { text: language.name }),
        ]);
        item.addEventListener("click", () => {
          setLanguage(language.code);
          close();
          button.focus();
        });
        list.append(el("li", {}, item));
        return item;
      });
      root.append(button, list);

      function open() {
        list.hidden = false;
        button.setAttribute("aria-expanded", "true");
      }

      function close() {
        list.hidden = true;
        button.setAttribute("aria-expanded", "false");
      }

      button.addEventListener("click", () => (list.hidden ? open() : close()));
      root.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !list.hidden) {
          close();
          button.focus();
          return;
        }
        if (list.hidden || !["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const at = items.indexOf(document.activeElement);
        let next = at;
        if (event.key === "ArrowDown") next = at < 0 ? 0 : (at + 1) % items.length;
        if (event.key === "ArrowUp") next = at <= 0 ? items.length - 1 : at - 1;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = items.length - 1;
        items[next].focus();
      });
      document.addEventListener("click", (event) => {
        if (!root.contains(event.target)) close();
      });

      return { flag, button, items, flagSrc };
    });

    renderers.push(() =>
      views.forEach((view) => {
        const current = I.languages.find((language) => language.code === lang) || I.languages[0];
        view.flag.src = view.flagSrc(current.flag);
        view.button.setAttribute("aria-label", t("lang") + ": " + current.name);
        view.items.forEach((item, i) => {
          if (I.languages[i].code === current.code) item.setAttribute("aria-current", "true");
          else item.removeAttribute("aria-current");
        });
      })
    );
  }

  function allLinks() {
    const list = [
      { id: "discord", label: t("links.discord"), handle: discord.handle || "", url: "" },
      {
        id: "discord",
        label: t("links.server"),
        handle: discord.server ? t("links.join") : "",
        url: discord.server || "",
      },
    ].concat(S.links || []);
    list.push({ id: "mail", label: t("links.email"), handle: S.email || "", url: S.email ? "mailto:" + S.email : "" });
    return list.filter((link) => link.url || link.handle);
  }

  function linkRow(link) {
    const has = Boolean(link.url);
    const external = has && !link.url.startsWith("mailto:");
    const row = el(has ? "a" : "div", {
      class: "link-row",
      href: has ? link.url : false,
      target: external ? "_blank" : false,
      rel: external ? "noopener" : false,
    });
    row.append(el("span", { class: "link-icon", html: icon(link.id) }));
    row.append(
      el("span", { class: "link-text" }, [
        el("strong", { text: link.label }),
        el("span", { text: link.handle || link.url.replace(/^(https?:\/\/|mailto:)/, "") }),
      ])
    );
    return row;
  }

  function renderLinks() {
    $$("[data-contact-links]").forEach((box) => box.replaceChildren(...allLinks().map((link) => el("li", {}, linkRow(link)))));

    $$("[data-footer-links]").forEach((box) => {
      const links = allLinks();
      box.hidden = !links.length;
      box.replaceChildren(
        ...links.map((link) => {
          const external = link.url && !link.url.startsWith("mailto:");
          return el(
            "li",
            {},
            link.url
              ? el("a", {
                  href: link.url,
                  text: link.label,
                  target: external ? "_blank" : false,
                  rel: external ? "noopener" : false,
                })
              : el("span", { text: link.label + ": " + link.handle })
          );
        })
      );
    });
  }

  function renderMakes() {
    $$("[data-makes]").forEach((box) =>
      box.replaceChildren(
        ...merged("what").map((item) => {
          const type = TYPES.includes(item.type) ? item.type : "addon";
          return el("a", { class: "make", href: "/projects?type=" + type }, [
            el("span", { class: "make-title" }, [el("span", { class: "make-icon", html: icon(type) }), el("span", { text: item.title || t("types." + type) })]),
            el("p", { text: item.text || "" }),
            el("span", { class: "make-foot" }, [
              el("span", { class: "make-count", "data-make-count": type }),
              el("span", { class: "make-cta", text: t("see." + type) }),
            ]),
          ]);
        })
      )
    );
  }

  // numbers that count up from 0 the first time they show
  function countUp(node, target) {
    if (node.dataset.counted === String(target)) return;
    node.dataset.counted = String(target);
    const start = performance.now(), dur = 900;
    const tick = (now) => {
      const k = Math.min(1, (now - start) / dur);
      node.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // live project numbers on the home page (hero stats + "What I make" cards)
  function initHomeStats() {
    const stats = $("[data-home-stats]");
    const counts = $$("[data-make-count]");
    if (!stats && !counts.length) return;
    loadProjects()
      .then((rows) => {
        rows = (rows || []).filter((p) => !p.is_draft);
        if (!rows.length) return;
        const by = { all: rows.length };
        rows.forEach((p) => { by[p.type] = (by[p.type] || 0) + 1; });
        if (stats) {
          $$("[data-stat]", stats).forEach((n) => {
            const v = by[n.dataset.stat] || 0;
            countUp(n, v);
            if (!v && n.dataset.stat !== "all") n.closest("li").hidden = true;
          });
          stats.hidden = false;
        }
        $$("[data-make-count]").forEach((n) => {
          const v = by[n.dataset.makeCount] || 0;
          n.textContent = v + (v === 1 ? " project" : " projects");
        });
      })
      .catch(() => {});
  }

  function initStage() {
    const stages = $$("[data-stage]").map((stage) => ({ stage, tilt: $(".tilt", stage), x: 0, y: 0 })).filter((s) => s.tilt);
    let ex = -9999, ey = -9999, running = false;
    function step() {
      let busy = false;
      stages.forEach((s) => {
        const box = s.stage.getBoundingClientRect();
        if (!box.width) return;
        const cx = box.left + box.width / 2, cy = box.top + box.height / 2;
        const ox = Math.max(0, Math.abs(ex - cx) - box.width / 2), oy = Math.max(0, Math.abs(ey - cy) - box.height / 2);
        const d = Math.hypot(ox, oy);
        const reach = 320;
        const f = Math.pow(Math.max(0, 1 - d / reach), 2);
        const tx = Math.max(-0.5, Math.min(0.5, (ex - cx) / box.width)) * f;
        const ty = Math.max(-0.5, Math.min(0.5, (ey - cy) / box.height)) * f;
        s.x += (tx - s.x) * 0.14;
        s.y += (ty - s.y) * 0.14;
        if (Math.abs(tx - s.x) > 0.0005 || Math.abs(ty - s.y) > 0.0005) busy = true;
        s.tilt.style.setProperty("--rx", (-s.y * 16).toFixed(2) + "deg");
        s.tilt.style.setProperty("--ry", (s.x * 22).toFixed(2) + "deg");
      });
      if (busy) requestAnimationFrame(step); else running = false;
    }
    function kick() { if (!running) { running = true; requestAnimationFrame(step); } }
    stages.forEach((s) => { s.tilt.style.transition = "none"; });
    window.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      ex = event.clientX; ey = event.clientY; kick();
    }, { passive: true });
    document.addEventListener("pointerleave", () => { ex = ey = -9999; kick(); });
  }

  let projectsRequest = null;
  // ---- safety net: timeouts + last good copy of the projects ----
  function fetchWithTimeout(url, opts, ms) {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), ms || 9000) : null;
    return fetch(url, Object.assign({}, opts, ctrl ? { signal: ctrl.signal } : {})).finally(() => timer && clearTimeout(timer));
  }
  function saveProjectsCache(rows) {
    try { localStorage.setItem("projectsCache", JSON.stringify({ at: Date.now(), rows })); } catch (e) {}
  }
  function readProjectsCache() {
    try {
      const c = JSON.parse(localStorage.getItem("projectsCache") || "null");
      return c && Array.isArray(c.rows) && c.rows.length ? c : null;
    } catch (e) { return null; }
  }
  function showStaleNotice(at) {
    if (document.querySelector(".stale-notice")) return;
    const when = at ? new Date(at).toLocaleDateString(undefined, { day: "numeric", month: "long" }) : "";
    const box = el("div", { class: "stale-notice", role: "status" }, [
      el("span", { text: "Couldn't reach the server, so you're seeing a saved copy" + (when ? " from " + when : "") + "." }),
      el("button", { type: "button", class: "btn btn-ghost btn-small", text: "Try again" }),
    ]);
    box.querySelector("button").addEventListener("click", () => location.reload());
    const main = document.getElementById("main");
    (main || document.body).prepend(box);
  }
  function loadProjects() {
    if (!projectsRequest) {
      projectsRequest =
        SB.url && SB.key
          ? fetchWithTimeout(SB.url + "/rest/v1/projects?select=*,project_updates(id,version,released_on,notes)&order=featured.desc,sort_order.asc,release_date.desc.nullslast,created_at.desc&project_updates.order=released_on.desc", {
              headers: { apikey: SB.key },
            }, 9000)
              .then((response) => {
                if (!response.ok) throw new Error("Request failed");
                return response.json();
              })
              .then((rows) => {
                if (Array.isArray(rows) && rows.length) saveProjectsCache(rows);
                return rows;
              })
              .catch((error) => {
                const cache = readProjectsCache();
                if (!cache) throw error;
                showStaleNotice(cache.at);
                return cache.rows;
              })
          : Promise.resolve([]);
    }
    return projectsRequest;
  }


  function trackDownload(project) {
    if (!SB.url || !SB.key) return;
    const key = "download-" + project.id;
    const last = Number(readStorage(key));
    if (last && Date.now() - last < DOWNLOAD_DEDUPE_MS) return;
    writeStorage(key, Date.now());
    fetch(SB.url + "/rest/v1/download_events", {
      method: "POST",
      keepalive: true,
      headers: { apikey: SB.key, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ project_id: project.id }),
    }).catch(() => {});
  }

  function fileUrl(project) {
    const path = project.file_path.split("/").map(encodeURIComponent).join("/");
    return SB.url + "/storage/v1/object/public/project-files/" + path + "?download=" + encodeURIComponent(project.file_name || "download");
  }

  const cleanups = [];

  // Builds a background (blurred, cropped) + foreground (uncropped,
  // contain-fitted) image pair so letterboxed space around a photo shows a
  // blurred copy of that same photo instead of a flat gradient.
  function imgPair(src, alt, extra) {
    return [
      el("img", Object.assign({ src, alt: "", "aria-hidden": "true", class: "img-blur-bg", decoding: "async" }, extra && extra.bg)),
      el("img", Object.assign({ src, alt, class: "img-contain-fg" }, extra && extra.fg)),
    ];
  }

  function slider(images, name, type) {
    const total = images.length;
    const track = el("div", { class: "track" });
    images.forEach((src, n) =>
      track.append(
        el(
          "div",
          { class: "track-slide" },
          imgPair(src, t("project.imageAlt", { name, n: n + 1, total }), {
            fg: { loading: "lazy", decoding: "async" },
            bg: { loading: "lazy" },
          })
        )
      )
    );
    track.append(el("div", { class: "track-slide", "aria-hidden": "true" }, imgPair(images[0], "", { fg: { loading: "lazy" }, bg: { loading: "lazy" } })));

    const dots = images.map((_, n) => el("button", { type: "button", class: "dot", "aria-label": t("project.showImage", { n: n + 1, total }) }));
    const thumb = el(
      "div",
      {
        class: "thumb slider thumb--" + type,
        role: "group",
        "aria-roledescription": "carousel",
        "aria-label": t("project.imagesLabel", { name }),
      },
      [track, el("div", { class: "dots" }, dots)]
    );

    let index = 0;
    let held = false;
    let visible = true;
    let timer = null;
    let observer = null;

    function show(next, animate) {
      index = next;
      track.style.transition = animate ? "" : "none";
      track.style.transform = "translateX(-" + index * 100 + "%)";
      dots.forEach((dot, n) => {
        if (n === index % total) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    }

    function advance() {
      show(index + 1, true);
      if (index === total) {
        setTimeout(() => {
          if (index === total) {
            show(0, false);
            void track.offsetWidth;
          }
        }, SLIDE_MS + 50);
      }
    }

    function start() {
      clearInterval(timer);
      if (reduceMotion) return;
      timer = setInterval(() => {
        if (!held && visible && !document.hidden) advance();
      }, SLIDE_HOLD_MS);
    }

    dots.forEach((dot, n) =>
      dot.addEventListener("click", () => {
        show(n, true);
        start();
      })
    );
    thumb.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") held = true;
    });
    thumb.addEventListener("pointerleave", () => (held = false));
    thumb.addEventListener("focusin", () => (held = true));
    thumb.addEventListener("focusout", () => (held = false));

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      observer.observe(thumb);
    }

    show(0, false);
    start();
    cleanups.push(() => {
      clearInterval(timer);
      if (observer) observer.disconnect();
    });
    return thumb;
  }

  function latestUpdate(project) {
    const dates = (project.project_updates || []).map((update) => update.released_on).sort();
    return dates.length ? dates[dates.length - 1] : null;
  }


  function actionButtons(project) {
    const buttons = [];
    const isFile = Boolean(project.file_path && SB.url);
    if (isFile || isWebUrl(project.download_url)) {
      const button = el(
        "a",
        {
          class: "btn btn-primary btn-small",
          href: isFile ? fileUrl(project) : project.download_url,
          target: isFile ? false : "_blank",
          download: isFile ? project.file_name || true : false,
          rel: "noopener",
        },
        [el("span", { html: icon("download") }), el("span", { text: t("project.download") })]
      );
      button.addEventListener("click", () => trackDownload(project));
      buttons.push(button);
    }
    if (isWebUrl(project.page_url)) {
      buttons.push(
        el("a", { class: "btn btn-ghost btn-small", href: project.page_url, target: "_blank", rel: "noopener" }, [
          el("span", { html: icon("external") }),
          el("span", { text: project.page_label || t("project.page") }),
        ])
      );
    }
    buttons.push(
      el("a", { class: "btn btn-ghost btn-small", href: "/report-bug?project=" + encodeURIComponent(project.name) }, [
        el("span", { text: t("project.reportBug") }),
      ])
    );
    return buttons;
  }

  // released (or added) in the last 14 days
  function isNewProject(project) {
    const d = Date.parse(project.release_date || project.created_at || "");
    if (!Number.isFinite(d)) return false;
    const age = Date.now() - d;
    return age >= -86400000 && age < 14 * 86400000;
  }

  function metaLine(project, type) {
    const latest = latestUpdate(project);
    return el("div", { class: "meta" }, [
      el("span", { class: "badge", text: t("type." + type) }),
      project.featured ? el("span", { class: "badge badge-featured", text: t("project.featured") }) : null,
      isNewProject(project) ? el("span", { class: "badge badge-new", text: "New" }) : null,
      project.release_date
        ? el("time", { class: "meta-text", datetime: project.release_date, text: t("project.released", { date: formatDate(project.release_date) }) })
        : null,
      project.version ? el("span", { class: "meta-text", text: project.version }) : null,
      project.file_path && project.file_size ? el("span", { class: "meta-text", text: formatSize(project.file_size) }) : null,
      latest ? el("time", { class: "meta-text", datetime: latest, text: t("project.updated", { date: formatDate(latest) }) }) : null,
    ]);
  }

  function projectCard(project) {
    const type = TYPES.includes(project.type) ? project.type : "addon";
    const images = (project.images || []).filter(Boolean);

    let thumb;
    if (images.length > 1) {
      thumb = slider(images, project.name, type);
    } else {
      thumb = el("div", { class: "thumb thumb--" + type });
      if (images.length) {
        thumb.append(
          ...imgPair(images[0], t("project.singleImage", { name: project.name }), { fg: { loading: "lazy", decoding: "async" }, bg: { loading: "lazy" } })
        );
      } else {
        thumb.append(el("span", { class: "thumb-icon", html: icon(type) }));
      }
    }

    const link = "/p/" + encodeURIComponent(project.slug);
    const buttons = actionButtons(project);

    return el("article", { class: "card card-clickable" }, [
      thumb,
      el("div", { class: "card-body" }, [
        metaLine(project, type),
        el("h3", {}, el("a", { class: "card-title-link", href: link, text: project.name })),
        el("p", { class: "card-desc", text: project.description || "" }),
        project.tags && project.tags.length ? el("ul", { class: "tags" }, project.tags.map((tag) => el("li", {}, el("a", { class: "tag-link", href: "/projects?tag=" + encodeURIComponent(tag), "data-tag": tag, text: tag })))) : null,
        el("div", { class: "card-actions" }, buttons),
      ]),
    ]);
  }

  // Fullscreen image viewer: arrows / swipe / Esc, pinch or double-tap to zoom.
  function openLightbox(images, start, onChange) {
    let i = start, zoom = 1, tx = 0, ty = 0;
    const img = el("img", { class: "lb-img", alt: "", draggable: "false" });
    const count = el("div", { class: "lb-count" });
    const close = el("button", { class: "lb-btn lb-close", type: "button", "aria-label": "Close", html: icon("close") });
    const prev = el("button", { class: "lb-btn lb-prev", type: "button", "aria-label": "Previous image", html: icon("prev") });
    const next = el("button", { class: "lb-btn lb-next", type: "button", "aria-label": "Next image", html: icon("next") });
    const box = el("div", { class: "lb", role: "dialog", "aria-modal": "true", "aria-label": "Image viewer" }, [img, count, close]);
    const many = images.length > 1;
    if (many) box.append(prev, next);
    function apply() {
      img.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + zoom + ")";
      img.style.cursor = zoom > 1 ? "grab" : "zoom-in";
    }
    function go(n) {
      i = (n + images.length) % images.length;
      zoom = 1; tx = 0; ty = 0; apply();
      img.src = images[i];
      count.textContent = many ? (i + 1) + " / " + images.length : "";
      onChange(i);
    }
    function end() {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("lb-open");
      box.classList.remove("in");
      setTimeout(() => box.remove(), 180);
    }
    function onKey(e) {
      if (e.key === "Escape") end();
      else if (many && e.key === "ArrowLeft") go(i - 1);
      else if (many && e.key === "ArrowRight") go(i + 1);
    }
    close.addEventListener("click", end);
    prev.addEventListener("click", () => go(i - 1));
    next.addEventListener("click", () => go(i + 1));
    box.addEventListener("click", (e) => { if (e.target === box) end(); });
    img.addEventListener("dblclick", () => { zoom = zoom > 1 ? 1 : 2.5; tx = 0; ty = 0; apply(); });
    img.addEventListener("wheel", (e) => {
      e.preventDefault();
      zoom = Math.min(5, Math.max(1, zoom * (e.deltaY < 0 ? 1.15 : 0.87)));
      if (zoom === 1) { tx = 0; ty = 0; }
      apply();
    }, { passive: false });
    // touch: one finger swipes (or pans when zoomed), two fingers pinch
    let t0 = null, pinch = null;
    img.addEventListener("touchstart", (e) => {
      if (e.touches.length === 2) {
        pinch = { d: Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY), z: zoom };
        t0 = null;
      } else if (e.touches.length === 1) {
        t0 = { x: e.touches[0].clientX, y: e.touches[0].clientY, tx, ty };
      }
    }, { passive: true });
    img.addEventListener("touchmove", (e) => {
      if (pinch && e.touches.length === 2) {
        const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        zoom = Math.min(5, Math.max(1, pinch.z * d / pinch.d));
        if (zoom === 1) { tx = 0; ty = 0; }
        apply();
      } else if (t0 && zoom > 1 && e.touches.length === 1) {
        tx = t0.tx + e.touches[0].clientX - t0.x;
        ty = t0.ty + e.touches[0].clientY - t0.y;
        apply();
      }
    }, { passive: true });
    img.addEventListener("touchend", (e) => {
      if (pinch) { if (e.touches.length < 2) pinch = null; return; }
      if (!t0) return;
      const dx = e.changedTouches[0].clientX - t0.x;
      const dy = e.changedTouches[0].clientY - t0.y;
      t0 = null;
      if (zoom > 1) return;
      if (many && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(i + (dx < 0 ? 1 : -1));
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) end();
    }, { passive: true });
    document.addEventListener("keydown", onKey);
    document.body.classList.add("lb-open");
    document.body.append(box);
    go(start);
    requestAnimationFrame(() => box.classList.add("in"));
    close.focus();
  }

  function gallery(images, name) {
    let index = 0;
    const mainBg = el("img", { alt: "", "aria-hidden": "true", class: "img-blur-bg" });
    const main = el("img", { alt: "", class: "img-contain-fg" });
    const stage = el("div", { class: "gallery-stage" }, [mainBg, main]);
    const many = images.length > 1;
    const thumbs = images.map((src, n) =>
      el("button", { class: "gallery-thumb", type: "button", "aria-label": t("project.thumb", { n: n + 1 }) }, el("img", { src, alt: "", loading: "lazy" }))
    );

    function show(next) {
      index = (next + images.length) % images.length;
      if (main.src !== images[index]) main.classList.remove("loaded");
      mainBg.src = images[index];
      main.src = images[index];
      main.alt = t("project.imageAlt", { name, n: index + 1, total: images.length });
      thumbs.forEach((button, n) => {
        if (n === index) button.setAttribute("aria-current", "true");
        else button.removeAttribute("aria-current");
      });
    }

    if (many) {
      const prev = el("button", { class: "gallery-btn prev", type: "button", "aria-label": t("project.prev"), html: icon("prev") });
      const next = el("button", { class: "gallery-btn next", type: "button", "aria-label": t("project.next"), html: icon("next") });
      prev.addEventListener("click", () => show(index - 1));
      next.addEventListener("click", () => show(index + 1));
      stage.append(prev, next);
      let sx = null;
      stage.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
      stage.addEventListener("touchend", (e) => {
        if (sx === null) return;
        const dx = e.changedTouches[0].clientX - sx;
        sx = null;
        if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
      }, { passive: true });
    }
    thumbs.forEach((button, n) => button.addEventListener("click", () => show(n)));
    main.addEventListener("click", () => openLightbox(images, index, (i) => show(i)));
    main.style.cursor = "zoom-in";

    const root = el(
      "div",
      {
        class: "gallery",
        role: "group",
        "aria-roledescription": "carousel",
        "aria-label": t("project.gallery"),
        tabindex: many ? "0" : false,
      },
      [stage, many ? el("div", { class: "gallery-thumbs" }, thumbs) : null]
    );
    root.addEventListener("keydown", (event) => {
      if (!many || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
      event.preventDefault();
      show(index + (event.key === "ArrowRight" ? 1 : -1));
    });
    show(0);
    return root;
  }

  function initProjects() {
    const boxes = $$("[data-projects]");
    if (!boxes.length) return;
    const filterBox = $("[data-filters]");
    let projects = null;
    let failed = false;

    // grid / list switch on the Projects page (remembered per browser, grid by default)
    if (filterBox && !$(".view-switch")) {
      let view = "grid";
      try { if (localStorage.getItem("projectsView") === "list") view = "list"; } catch (e) {}
      const svgGrid = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>';
      const svgList = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4" width="5" height="5" rx="1.2"/><rect x="3.5" y="15" width="5" height="5" rx="1.2"/><path d="M12 6.5h8.5M12 17.5h8.5"/></svg>';
      const bGrid = el("button", { type: "button", class: "view-btn", "aria-label": "Grid view", title: "Grid view", html: svgGrid });
      const bList = el("button", { type: "button", class: "view-btn", "aria-label": "List view", title: "List view", html: svgList });
      const sw = el("div", { class: "view-switch", role: "group", "aria-label": "Project layout" }, [bGrid, bList]);
      const apply = () => {
        boxes.forEach((box) => box.classList.toggle("grid--list", view === "list"));
        bGrid.setAttribute("aria-pressed", String(view === "grid"));
        bList.setAttribute("aria-pressed", String(view === "list"));
      };
      const set = (v) => { view = v; try { localStorage.setItem("projectsView", v); } catch (e) {} apply(); };
      bGrid.addEventListener("click", () => set("grid"));
      bList.addEventListener("click", () => set("list"));
      const bar = el("div", { class: "projects-toolbar" });
      filterBox.parentNode.insertBefore(bar, filterBox);
      bar.append(filterBox, sw);
      apply();
    }
    let current = new URLSearchParams(location.search).get("type") || "all";
    let tagFilter = new URLSearchParams(location.search).get("tag") || "";
    const syncUrl = () => {
      const q = new URLSearchParams();
      if (current !== "all") q.set("type", current);
      if (tagFilter) q.set("tag", tagFilter);
      const qs = q.toString();
      history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
    };
    if (filterBox) {
      // on the Projects page, clicking a tag filters in place instead of reloading
      document.addEventListener("click", (event) => {
        const link = event.target.closest && event.target.closest(".tag-link");
        if (!link || event.metaKey || event.ctrlKey) return;
        event.preventDefault();
        tagFilter = tagFilter === link.dataset.tag ? "" : link.dataset.tag;
        render();
        syncUrl();
        const bar = $(".projects-toolbar") || filterBox;
        if (bar.getBoundingClientRect().top < 0) bar.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    function message(box, text) {
      box.replaceChildren(el("p", { class: "empty", text }));
    }

    function drawFilters() {
      if (!filterBox || !projects) return;
      const present = TYPES.filter((key) => projects.some((p) => p.type === key));
      if (current !== "all" && !present.includes(current)) current = "all";
      const options = [["all", t("projects.all", { n: projects.length })]].concat(
        present.map((key) => [key, t("types." + key) + " (" + projects.filter((p) => p.type === key).length + ")"])
      );
      const tagChip = tagFilter
        ? (() => {
            const b = el("button", { class: "chip chip-tag", type: "button", "aria-pressed": "true", title: "Remove tag filter" }, [
              el("span", { text: "Tag: " + tagFilter }),
              el("span", { class: "chip-x", "aria-hidden": "true", text: "×" }),
            ]);
            b.addEventListener("click", () => { tagFilter = ""; render(); syncUrl(); });
            return b;
          })()
        : null;
      filterBox.replaceChildren(
        ...(tagChip ? [tagChip] : []),
        ...options.map(([key, text]) => {
          const button = el("button", { class: "chip", type: "button", "aria-pressed": String(key === current), text });
          button.addEventListener("click", () => {
            current = key;
            render();
            syncUrl();
          });
          return button;
        })
      );
    }

    function render() {
      cleanups.splice(0).forEach((fn) => fn());
      drawFilters();
      boxes.forEach((box) => {
        if (failed) return message(box, t("projects.error"));
        if (!projects) return box.replaceChildren(skeletonBlock(parseInt(box.dataset.limit || "0", 10) || 3));
        const limit = parseInt(box.dataset.limit || "0", 10);
        let list = filterBox && current !== "all" ? projects.filter((p) => p.type === current) : projects;
        if (filterBox && tagFilter) {
          const want = tagFilter.toLowerCase();
          list = list.filter((p) => (p.tags || []).some((tg) => String(tg).toLowerCase() === want));
        }
        if (box.dataset.sort === "newest") {
          const when = (p) => Date.parse(p.release_date || p.created_at || "") || 0;
          list = list.slice().sort((a, b) => when(b) - when(a));
        }
        if (limit) list = list.slice(0, limit);
        if (!list.length) return message(box, projects.length ? t("projects.noneCategory") : t("projects.none"));
        box.replaceChildren(...list.map(projectCard));
      });
    }

    renderers.push(render);
    loadProjects().then(
      (list) => {
        projects = list;
        render();
      },
      () => {
        failed = true;
        render();
      }
    );
  }

  // "Did you mean...?" — finds the projects/pages closest to a mistyped name.
  function normName(v) {
    return String(v || "").toLowerCase().replace(/^olla'?s?[\s-]*/, "").replace(/[^a-z0-9]+/g, " ").trim();
  }
  function editDistance(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function closeness(q, name) {
    if (!q || !name) return 0;
    if (name.includes(q) || q.includes(name)) return 0.9;
    const qw = q.split(" "), nw = name.split(" ");
    const near = (w, x) => x.includes(w) || w.includes(x) || 1 - editDistance(w, x) / Math.max(w.length, x.length) >= 0.75;
    const shared = qw.filter((w) => w.length > 2 && nw.some((x) => x.length > 2 && near(w, x))).length;
    const words = shared / Math.max(qw.length, 1);
    const edit = 1 - editDistance(q, name) / Math.max(q.length, name.length);
    return Math.max(words * 0.85, edit);
  }
  function suggestMatches(query) {
    const q = normName(decodeURIComponent(query || ""));
    const pages = [
      { name: "Home", href: "/" }, { name: "Projects", href: "/projects" }, { name: "About", href: "/about" },
      { name: "Contact", href: "/contact" }, { name: "Report a bug", href: "/report-bug" },
    ];
    return loadProjects()
      .catch(() => [])
      .then((projects) => {
        const items = pages.concat((projects || []).map((p) => ({ name: p.name, href: "/p/" + encodeURIComponent(p.slug), key: normName(p.slug) })));
        return items
          .map((it) => ({ it, score: Math.max(closeness(q, normName(it.name)), it.key ? closeness(q, it.key) : 0) }))
          .filter((x) => x.score >= 0.6)
          .sort((a, b) => b.score - a.score)
          .slice(0, 3)
          .map((x) => x.it);
      });
  }
  function suggestBox(query) {
    const box = el("div", { class: "suggest", hidden: true });
    suggestMatches(query).then((items) => {
      if (!items.length) return;
      box.append(
        el("p", { class: "suggest-label", text: "Did you mean" }),
        el("div", { class: "suggest-list" }, items.map((it) => el("a", { class: "btn btn-ghost btn-small", href: it.href, text: it.name })))
      );
      box.hidden = false;
    });
    return box;
  }
  function init404Suggest() {
    if (document.documentElement.dataset.page !== "notfound" && !document.querySelector("[data-404]")) return;
    const copy = document.querySelector(".hero-copy");
    if (!copy) return;
    const seg = location.pathname.replace(/\.html$/, "").split("/").filter(Boolean).pop() || "";
    if (!seg) return;
    copy.append(suggestBox(seg));
  }

  function initDictionary() {
    const listRoot = $("[data-dictionary-list]");
    if (!listRoot) return;
    const searchInput = $("#dict-search-input");
    const suggestBox = $("#dict-suggestions");
    let terms = null;
    let failed = false;
    let activeIndex = -1;
    let currentMatches = [];

    function letterOf(term) {
      const first = (term.term || "").trim().charAt(0).toUpperCase();
      return /[A-Z]/.test(first) ? first : "#";
    }

    function accuracyBadge(term) {
      return el("span", {
        class: "dict-accuracy",
        "data-accurate": String(Boolean(term.date_accurate)),
        text: term.date_accurate ? t("dictionary.dateAccurate") : t("dictionary.dateApprox"),
        title: term.date_accurate ? t("dictionary.dateAccurateHint") : t("dictionary.dateApproxHint"),
      });
    }

    const termHref = (term) => "/term?t=" + encodeURIComponent(term.slug);

    function termCard(term) {
      return el("li", { class: "dict-term", id: "dict-term-" + term.id }, [
        el("div", { class: "dict-term-head" }, [el("h3", {}, el("a", { href: termHref(term), text: term.term }))]),
        el("p", { text: term.definition }),
        el("div", { class: "dict-term-meta" }, [
          el("span", { text: t("dictionary.added") + " " + formatDate(term.added_on) }),
          accuracyBadge(term),
        ]),
        el("a", { class: "lib-more", href: termHref(term), text: "Click to see more" }),
      ]);
    }

    function renderList() {
      if (failed) return listRoot.replaceChildren(el("p", { class: "empty", text: t("dictionary.error") }));
      if (!terms) return listRoot.replaceChildren(skeletonBlock(5));
      if (!terms.length) return listRoot.replaceChildren(el("p", { class: "empty", text: t("dictionary.empty") }));

      const groups = [];
      const byLetter = new Map();
      terms.forEach((term) => {
        const letter = letterOf(term);
        if (!byLetter.has(letter)) {
          const group = { letter, items: [] };
          byLetter.set(letter, group);
          groups.push(group);
        }
        byLetter.get(letter).items.push(term);
      });

      listRoot.replaceChildren(
        ...groups.map((group) =>
          el("section", { class: "dict-group" }, [
            el("h2", { class: "dict-group-letter", text: group.letter }),
            el("ul", { class: "dict-terms" }, group.items.map(termCard)),
          ])
        )
      );
    }

    function closeSuggestions() {
      suggestBox.hidden = true;
      suggestBox.replaceChildren();
      searchInput.setAttribute("aria-expanded", "false");
      searchInput.removeAttribute("aria-activedescendant");
      activeIndex = -1;
      currentMatches = [];
    }

    function setActive(index) {
      const options = $$(".suggestion", suggestBox);
      options.forEach((node, i) => node.classList.toggle("is-active", i === index));
      activeIndex = index;
      if (index >= 0 && options[index]) searchInput.setAttribute("aria-activedescendant", options[index].id);
      else searchInput.removeAttribute("aria-activedescendant");
    }

    function renderSuggestions(query) {
      if (!query) {
        closeSuggestions();
        return;
      }
      const q = query.toLowerCase();
      const matches = (terms || []).filter(
        (term) => term.term.toLowerCase().includes(q) || term.definition.toLowerCase().includes(q)
      );
      currentMatches = matches;
      activeIndex = -1;
      suggestBox.hidden = false;
      searchInput.setAttribute("aria-expanded", "true");

      if (!matches.length) {
        suggestBox.replaceChildren(el("li", { class: "no-results", role: "presentation", text: t("dictionary.noResults") }));
        searchInput.removeAttribute("aria-activedescendant");
        return;
      }

      suggestBox.replaceChildren(
        ...matches.slice(0, 30).map((term, index) =>
          el("li", { role: "presentation" }, [
            el("a", { class: "suggestion", id: "dict-suggestion-" + index, role: "option", href: termHref(term) }, [
              el("strong", { text: term.term }),
              el("span", { text: term.definition }),
            ]),
          ])
        )
      );
    }

    if (searchInput) {
      const debouncedSuggestions = debounce((value) => renderSuggestions(value), 180);
      searchInput.addEventListener("input", () => debouncedSuggestions(searchInput.value.trim()));
      searchInput.addEventListener("focus", () => {
        if (searchInput.value.trim()) renderSuggestions(searchInput.value.trim());
      });
      searchInput.addEventListener("keydown", (event) => {
        if (suggestBox.hidden || !currentMatches.length) return;
        if (event.key === "ArrowDown") {
          event.preventDefault();
          setActive(Math.min(activeIndex + 1, currentMatches.length - 1));
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          setActive(Math.max(activeIndex - 1, 0));
        } else if (event.key === "Enter") {
          if (activeIndex >= 0) {
            event.preventDefault();
            location.href = termHref(currentMatches[activeIndex]);
          }
        } else if (event.key === "Escape") {
          closeSuggestions();
        }
      });
      document.addEventListener("click", (event) => {
        if (!suggestBox.hidden && !event.target.closest(".dict-search-box")) closeSuggestions();
      });
    }

    renderers.push(renderList);
    if (!SB.url) {
      failed = true;
      renderList();
      return;
    }
    fetch(SB.url + "/rest/v1/dictionary_terms?select=id,term,slug,definition,added_on,date_accurate&order=sort_key.asc", {
      headers: { apikey: SB.key },
    })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("Request failed"))))
      .then(
        (rows) => {
          terms = rows;
          renderList();
        },
        () => {
          failed = true;
          renderList();
        }
      );
  }

  function initDictTermPage() {
    const root = $("[data-term-view]");
    if (!root) return;
    const slug = new URLSearchParams(location.search).get("t");
    let term = null;
    let state = "loading";

    function setMeta(name, description) {
      const url = (S.siteUrl || location.origin) + "/term?t=" + encodeURIComponent(slug);
      setPageMeta(brand(name + " | OLLALOLL"), description, url);
    }

    function accuracyBadge(row) {
      return el("span", {
        class: "dict-accuracy",
        "data-accurate": String(Boolean(row.date_accurate)),
        text: row.date_accurate ? t("dictionary.dateAccurate") : t("dictionary.dateApprox"),
        title: row.date_accurate ? t("dictionary.dateAccurateHint") : t("dictionary.dateApproxHint"),
      });
    }

    function render() {
      if (state === "loading") return root.replaceChildren(skeletonBlock(1));
      if (state === "missing") {
        return root.replaceChildren(
          el("div", { class: "empty" }, [
            el("h2", { text: t("dictionary.termNotFound") }),
            el("p", { text: t("dictionary.termNotFoundText") }),
            el("a", { class: "btn btn-primary btn-small", href: "/dictionary", text: t("dictionary.back") }),
          ])
        );
      }

      setMeta(term.term, term.definition || "");
      const shortText = term.definition || "";
      const longText = (term.long_definition || "").trim();

      root.replaceChildren(
        el("article", {}, [
          el("header", { class: "project-head" }, [
            el("h1", { text: term.term }),
            el("div", { class: "dict-term-meta" }, [
              el("span", { class: "meta-text", text: t("dictionary.added") + " " + formatDate(term.added_on) }),
              accuracyBadge(term),
              term.updated_at ? el("span", { class: "meta-text", text: t("library.updated") + " " + formatDate(term.updated_at) }) : null,
            ]),
          ]),
          el("div", { class: "project-body" }, [
            shortText ? el("p", { class: "lead-text", text: shortText }) : null,
            longText ? el("section", { class: "rich" }, richText(longText)) : null,
          ]),
        ])
      );
    }

    renderers.push(render);
    if (!slug || !SB.url) {
      state = "missing";
      return;
    }
    fetch(SB.url + "/rest/v1/dictionary_terms?slug=eq." + encodeURIComponent(slug) + "&select=*", {
      headers: { apikey: SB.key },
    })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("Request failed"))))
      .then(
        (rows) => {
          term = rows[0] || null;
          state = term ? "ready" : "missing";
          render();
        },
        () => {
          state = "missing";
          render();
        }
      );
  }

  function initQuotes() {
    const listRoot = $("[data-quotes-list]");
    if (!listRoot) return;
    const searchInput = $("#quotes-search-input");
    const suggestBox = $("#quotes-suggestions");
    let quotes = null;
    let failed = false;
    let activeIndex = -1;
    let currentMatches = [];

    function yearOf(quote) {
      return (quote.quote_date || "").slice(0, 4) || "?";
    }

    function quoteId(quote) {
      return "quote-" + quote.id;
    }

    function quoteCard(quote) {
      return el("li", { class: "quote-card", id: quoteId(quote) }, [
        quote.pre_context ? el("p", { class: "quote-context", text: quote.pre_context }) : null,
        el("blockquote", { class: "quote-text", text: quote.quote }),
        quote.post_context ? el("p", { class: "quote-context", text: quote.post_context }) : null,
        el("div", { class: "quote-meta-row" }, [
          el("p", { class: "quote-meta", text: "— " + quote.author + ", " + formatDate(quote.quote_date) }),
          el("a", {
            class: "quote-permalink",
            href: "/quote?q=" + encodeURIComponent(quote.slug),
            "aria-label": t("quotes.permalink"),
            title: t("quotes.permalink"),
            html: icon("link"),
          }),
        ]),
        el("a", { class: "lib-more", href: "/quote?q=" + encodeURIComponent(quote.slug), text: "Click to see more" }),
      ]);
    }

    function renderList() {
      if (failed) return listRoot.replaceChildren(el("p", { class: "empty", text: t("quotes.error") }));
      if (!quotes) return listRoot.replaceChildren(skeletonBlock(4));
      if (!quotes.length) return listRoot.replaceChildren(el("p", { class: "empty", text: t("quotes.empty") }));

      const groups = [];
      const byYear = new Map();
      quotes.forEach((quote) => {
        const year = yearOf(quote);
        if (!byYear.has(year)) {
          const group = { year, items: [] };
          byYear.set(year, group);
          groups.push(group);
        }
        byYear.get(year).items.push(quote);
      });

      listRoot.replaceChildren(
        ...groups.map((group) =>
          el("section", { class: "quote-group" }, [
            el("h2", { class: "quote-group-year", text: group.year }),
            el("ul", { class: "quote-list" }, group.items.map(quoteCard)),
          ])
        )
      );
    }

    function closeSuggestions() {
      suggestBox.hidden = true;
      suggestBox.replaceChildren();
      searchInput.setAttribute("aria-expanded", "false");
      searchInput.removeAttribute("aria-activedescendant");
      activeIndex = -1;
      currentMatches = [];
    }

    function setActive(index) {
      const options = $$(".suggestion", suggestBox);
      options.forEach((node, i) => node.classList.toggle("is-active", i === index));
      activeIndex = index;
      if (index >= 0 && options[index]) searchInput.setAttribute("aria-activedescendant", options[index].id);
      else searchInput.removeAttribute("aria-activedescendant");
    }

    function highlightCard(quote) {
      const card = document.getElementById(quoteId(quote));
      if (!card) return;
      card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      card.classList.add("is-highlighted");
      clearTimeout(card._highlightTimer);
      card._highlightTimer = setTimeout(() => card.classList.remove("is-highlighted"), 2000);
    }

    function quoteMatches(quote, q) {
      return (
        quote.quote.toLowerCase().includes(q) ||
        quote.author.toLowerCase().includes(q) ||
        formatDate(quote.quote_date).toLowerCase().includes(q) ||
        String(quote.quote_date).toLowerCase().includes(q)
      );
    }

    function renderSuggestions(query) {
      if (!query) {
        closeSuggestions();
        return;
      }
      const q = query.toLowerCase();
      const matches = (quotes || []).filter((quote) => quoteMatches(quote, q));
      currentMatches = matches;
      activeIndex = -1;
      suggestBox.hidden = false;
      searchInput.setAttribute("aria-expanded", "true");

      if (!matches.length) {
        suggestBox.replaceChildren(el("li", { class: "no-results", role: "presentation", text: t("quotes.noResults") }));
        searchInput.removeAttribute("aria-activedescendant");
        return;
      }

      suggestBox.replaceChildren(
        ...matches.slice(0, 30).map((quote, index) =>
          el("li", { role: "presentation" }, [
            el(
              "button",
              { class: "suggestion", type: "button", id: "quotes-suggestion-" + index, role: "option" },
              [
                el("strong", { text: quote.quote.length > 70 ? quote.quote.slice(0, 70) + "…" : quote.quote }),
                el("span", { text: quote.author + " · " + formatDate(quote.quote_date) }),
              ]
            ),
          ])
        )
      );
      $$(".suggestion", suggestBox).forEach((button, index) => {
        button.addEventListener("click", () => {
          highlightCard(matches[index]);
          closeSuggestions();
          searchInput.value = "";
        });
      });
    }

    if (searchInput) {
      const debouncedSuggestions = debounce((value) => renderSuggestions(value), 180);
      searchInput.addEventListener("input", () => debouncedSuggestions(searchInput.value.trim()));
      searchInput.addEventListener("focus", () => {
        if (searchInput.value.trim()) renderSuggestions(searchInput.value.trim());
      });
      searchInput.addEventListener("keydown", (event) => {
        if (suggestBox.hidden || !currentMatches.length) return;
        if (event.key === "ArrowDown") {
          event.preventDefault();
          setActive(Math.min(activeIndex + 1, currentMatches.length - 1));
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          setActive(Math.max(activeIndex - 1, 0));
        } else if (event.key === "Enter") {
          if (activeIndex >= 0) {
            event.preventDefault();
            highlightCard(currentMatches[activeIndex]);
            closeSuggestions();
            searchInput.value = "";
          }
        } else if (event.key === "Escape") {
          closeSuggestions();
        }
      });
      document.addEventListener("click", (event) => {
        if (!suggestBox.hidden && !event.target.closest(".quotes-search-box")) closeSuggestions();
      });
    }

    renderers.push(renderList);
    if (!SB.url) {
      failed = true;
      renderList();
      return;
    }
    fetch(SB.url + "/rest/v1/quotes?select=id,quote,author,quote_date,pre_context,post_context,slug&order=quote_date.desc,created_at.desc", {
      headers: { apikey: SB.key },
    })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("Request failed"))))
      .then(
        (rows) => {
          quotes = rows;
          renderList();
        },
        () => {
          failed = true;
          renderList();
        }
      );
  }

  function initQuotePage() {
    const root = $("[data-quote-view]");
    if (!root) return;
    const slug = new URLSearchParams(location.search).get("q");
    let quote = null;
    let state = "loading";

    function setMeta(text, description) {
      const title = text.length > 60 ? text.slice(0, 60) + "…" : text;
      const url = (S.siteUrl || location.origin) + "/quote?q=" + encodeURIComponent(slug);
      setPageMeta(brand(title + " | OLLALOLL"), description, url);
    }

    function render() {
      if (state === "loading") return root.replaceChildren(skeletonBlock(1));
      if (state === "missing") {
        return root.replaceChildren(
          el("div", { class: "empty" }, [
            el("h2", { text: t("quotes.notFound") }),
            el("p", { text: t("quotes.notFoundText") }),
            el("a", { class: "btn btn-primary btn-small", href: "/quotes", text: t("quotes.back") }),
          ])
        );
      }

      setMeta(quote.quote, "— " + quote.author + ", " + formatDate(quote.quote_date));

      root.replaceChildren(
        el("article", { class: "quote-card quote-page" }, [
          quote.pre_context ? el("p", { class: "quote-context", text: quote.pre_context }) : null,
          el("blockquote", { class: "quote-text quote-text-large", text: quote.quote }),
          quote.post_context ? el("p", { class: "quote-context", text: quote.post_context }) : null,
          el("p", { class: "quote-meta", text: "— " + quote.author + ", " + formatDate(quote.quote_date) }),
        ])
      );
    }

    renderers.push(render);
    if (!slug || !SB.url) {
      state = "missing";
      return;
    }
    fetch(SB.url + "/rest/v1/quotes?slug=eq." + encodeURIComponent(slug) + "&select=*", {
      headers: { apikey: SB.key },
    })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("Request failed"))))
      .then(
        (rows) => {
          quote = rows[0] || null;
          state = quote ? "ready" : "missing";
          render();
        },
        () => {
          state = "missing";
          render();
        }
      );
  }

  function richText(text) {
    return String(text || "")
      .split(/\n\s*\n/)
      .map((block) => block.trim())
      .filter(Boolean)
      .map((block) => {
        const lines = block.split("\n");
        if (lines.every((line) => /^\s*[-*]\s+/.test(line))) {
          return el("ul", {}, lines.map((line) => el("li", { text: line.replace(/^\s*[-*]\s+/, "") })));
        }
        if (lines.every((line) => /^\s*\d+[.)]\s+/.test(line))) {
          return el("ol", {}, lines.map((line) => el("li", { text: line.replace(/^\s*\d+[.)]\s+/, "") })));
        }
        return el("p", { text: block });
      });
  }

  const LIB_FIXED_CATEGORIES = ["Techniques"];

  function setPageMeta(title, description, url) {
    document.title = title;
    const meta = $("meta[name=description]");
    if (meta) meta.setAttribute("content", description);
    [["meta[property='og:title']", title], ["meta[property='og:description']", description], ["meta[property='og:url']", url]].forEach(
      ([selector, content]) => {
        const node = $(selector);
        if (node) node.setAttribute("content", content);
      }
    );
    let canonical = $("link[rel=canonical]");
    if (!canonical) {
      canonical = el("link", { rel: "canonical" });
      document.head.append(canonical);
    }
    canonical.setAttribute("href", url);
  }

  function initLibrary() {
    const listRoot = $("[data-library-list]");
    if (!listRoot) return;
    const searchInput = $("#library-search-input");
    const sortButton = $("#library-sort-btn");
    const SORT_MODES = ["newest", "oldest", "name"];
    let sortMode = "newest";
    let entries = null;
    let failed = false;
    const pathCategoryMatch = location.pathname.match(/\/library\/([^/]+)\/?$/i);
    let activeCategory = (pathCategoryMatch ? decodeURIComponent(pathCategoryMatch[1]) : null) ||
      new URLSearchParams(location.search).get("c") ||
      null;
    if (activeCategory) activeCategory = activeCategory.toLowerCase();

    function categoryKeyOf(entry) {
      return (entry.category || "").toLowerCase();
    }

    function sortItems(items) {
      const sorted = items.slice();
      if (sortMode === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
      else if (sortMode === "oldest") sorted.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
      else sorted.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      return sorted;
    }

    function matchesQuery(entry, q) {
      if (!q) return true;
      if (entry.name.toLowerCase().includes(q)) return true;
      if ((entry.category || "").toLowerCase().includes(q)) return true;
      return (entry.fields || []).some(
        (field) => (field.title || "").toLowerCase().includes(q) || (field.description || "").toLowerCase().includes(q)
      );
    }

    const entryHref = (entry) => {
      const key = categoryKeyOf(entry);
      return key
        ? "/library/" + encodeURIComponent(key) + "/entry?e=" + encodeURIComponent(entry.slug)
        : "/library-entry?e=" + encodeURIComponent(entry.slug);
    };

    function entryCard(entry) {
      const firstField = (entry.fields || [])[0];
      const preview = entry.summary || (firstField ? firstField.description || "" : "");
      return el("li", { class: "dict-term" }, [
        el("div", { class: "dict-term-head" }, [el("h3", {}, el("a", { href: entryHref(entry), text: entry.name }))]),
        preview ? el("p", { text: preview.length > 160 ? preview.slice(0, 160) + "…" : preview }) : null,
        el("a", { class: "lib-more", href: entryHref(entry), text: "Click to see more" }),
      ]);
    }

    function countLabel(count) {
      return count === 1 ? t("library.entryCount", { count }) : t("library.entryCountPlural", { count });
    }

    function groupByCategory(items) {
      const groups = [];
      const byCategory = new Map();
      items.forEach((entry) => {
        const key = categoryKeyOf(entry);
        if (!byCategory.has(key)) {
          const group = { key, category: entry.category, items: [] };
          byCategory.set(key, group);
          groups.push(group);
        }
        byCategory.get(key).items.push(entry);
      });
      // categories that always show, even before they have entries
      LIB_FIXED_CATEGORIES.forEach((name) => {
        const key = name.toLowerCase();
        if (!byCategory.has(key)) {
          const group = { key, category: name, items: [] };
          byCategory.set(key, group);
          groups.push(group);
        }
      });
      groups.sort((a, b) => a.category.localeCompare(b.category));
      return { groups, byCategory };
    }

    function islandCard(group) {
      return el("a", { class: "lib-island", href: "library/" + encodeURIComponent(group.key) + "/" }, [
        el("h2", { class: "lib-island-name", text: group.category }),
        el("span", { class: "lib-island-count", text: countLabel(group.items.length) }),
        el("span", { class: "lib-more", text: "Click to see more" }),
      ]);
    }

    function backLink() {
      return el("a", { class: "lib-back-link", href: "/library", text: t("library.backToCategories") });
    }

    function renderList() {
      if (failed) return listRoot.replaceChildren(el("p", { class: "empty", text: t("library.error") }));
      if (!entries) return listRoot.replaceChildren(skeletonBlock(5));
      if (!entries.length) return listRoot.replaceChildren(el("p", { class: "empty", text: t("library.empty") }));

      const q = (searchInput && searchInput.value.trim().toLowerCase()) || "";
      const { groups: allGroups, byCategory: allByCategory } = groupByCategory(entries);

      if (sortButton) sortButton.hidden = !q && !activeCategory;

      if (!q && !activeCategory) {
        return listRoot.replaceChildren(el("div", { class: "lib-islands" }, allGroups.map(islandCard)));
      }

      const filtered = entries.filter(
        (entry) => (!activeCategory || categoryKeyOf(entry) === activeCategory) && matchesQuery(entry, q)
      );

      if (!filtered.length) {
        return listRoot.replaceChildren(
          ...[activeCategory ? backLink() : null, el("p", { class: "empty", text: t("library.noResults") })].filter(Boolean)
        );
      }

      if (activeCategory) {
        const activeGroup = allByCategory.get(activeCategory);
        const activeLabel = activeGroup ? activeGroup.category : activeCategory;
        return listRoot.replaceChildren(
          el("section", { class: "dict-group" }, [
            backLink(),
            el("h2", { class: "dict-group-letter" }, [
              el("span", { text: activeLabel }),
              el("span", { class: "lib-count", text: countLabel(filtered.length) }),
            ]),
            el("ul", { class: "dict-terms" }, sortItems(filtered).map(entryCard)),
          ])
        );
      }

      const { groups } = groupByCategory(filtered);
      listRoot.replaceChildren(
        ...groups.map((group) =>
          el("section", { class: "dict-group" }, [
            el("h2", { class: "dict-group-letter" }, [
              el("span", { text: group.category }),
              el("span", { class: "lib-count", text: countLabel(group.items.length) }),
            ]),
            el("ul", { class: "dict-terms" }, sortItems(group.items).map(entryCard)),
          ])
        )
      );
    }

    function updateSortButton() {
      if (!sortButton) return;
      const key = sortMode === "name" ? "library.sortName" : sortMode === "oldest" ? "library.sortOldest" : "library.sortNewest";
      sortButton.textContent = t("library.sortLabel") + ": " + t(key);
    }

    if (sortButton) {
      sortButton.addEventListener("click", () => {
        sortMode = SORT_MODES[(SORT_MODES.indexOf(sortMode) + 1) % SORT_MODES.length];
        updateSortButton();
        renderList();
      });
    }
    if (searchInput) searchInput.addEventListener("input", debounce(renderList, 180));

    renderers.push(updateSortButton, renderList);
    if (!SB.url) {
      failed = true;
      renderList();
      return;
    }
    fetch(SB.url + "/rest/v1/library_entries?select=id,category,name,slug,summary,fields,image_url,created_at&order=category_key.asc,sort_key.asc", {
      headers: { apikey: SB.key },
    })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("Request failed"))))
      .then(
        (rows) => {
          entries = rows;
          renderList();
        },
        () => {
          failed = true;
          renderList();
        }
      );
  }

  function initLibraryEntryPage() {
    const root = $("[data-library-entry-view]");
    if (!root) return;
    const slug = new URLSearchParams(location.search).get("e");
    let entry = null;
    let related = [];
    let state = "loading";

    function setMeta(name, description) {
      const url = (S.siteUrl || location.origin) + "/library-entry?e=" + encodeURIComponent(slug);
      setPageMeta(brand(name + " | OLLALOLL"), description, url);
    }

    function render() {
      if (state === "loading") return root.replaceChildren(skeletonBlock(1));
      if (state === "missing") {
        return root.replaceChildren(
          el("div", { class: "empty" }, [
            el("h2", { text: t("library.entryNotFound") }),
            el("p", { text: t("library.entryNotFoundText") }),
            el("a", { class: "btn btn-primary btn-small", href: "/library", text: t("library.back") }),
          ])
        );
      }

      setMeta(entry.name, entry.summary || ((entry.fields || [])[0] ? (entry.fields || [])[0].description || "" : ""));

      root.replaceChildren(
        el("article", {}, [
          el("header", { class: "project-head" }, [
            el("span", { class: "badge" }, entry.category),
            el("h1", { text: entry.name }),
            el("div", { class: "dict-term-meta" }, [el("span", { class: "meta-text", text: t("library.updated") + " " + formatDate(entry.updated_at) })]),
          ]),
          entry.summary ? el("p", { class: "lib-entry-summary" }, entry.summary) : null,
          entry.image_url ? el("img", { class: "lib-entry-image", src: entry.image_url, alt: "" }) : null,
          el(
            "div",
            { class: "project-body" },
            (entry.fields || []).map((field) =>
              el("section", { class: "lib-field" }, [el("h2", { text: field.title }), el("div", { class: "rich" }, richTextLite(field.description))])
            )
          ),
          related.length
            ? el("section", { class: "lib-related" }, [
                el("h2", { text: t("library.related") }),
                el(
                  "ul",
                  { class: "lib-related-links" },
                  related.map((other) =>
                    el(
                      "li",
                      {},
                      el("a", {
                        href: "/library/" + encodeURIComponent((other.category || "").toLowerCase()) + "/entry?e=" + encodeURIComponent(other.slug),
                        text: other.name,
                      })
                    )
                  )
                ),
              ])
            : null,
        ])
      );
    }

    renderers.push(render);
    if (!slug || !SB.url) {
      state = "missing";
      return;
    }
    fetch(SB.url + "/rest/v1/library_entries?slug=eq." + encodeURIComponent(slug) + "&select=*", {
      headers: { apikey: SB.key },
    })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("Request failed"))))
      .then((rows) => {
        entry = rows[0] || null;
        if (!entry) {
          state = "missing";
          render();
          return Promise.reject(new Error("missing"));
        }
        state = "ready";
        render();
        return fetch(
          SB.url + "/rest/v1/library_relations?select=entry_a,entry_b&or=(entry_a.eq." + entry.id + ",entry_b.eq." + entry.id + ")",
          { headers: { apikey: SB.key } }
        );
      })
      .then((response) => (response && response.ok ? response.json() : []))
      .then((rows) => {
        const otherIds = (rows || []).map((row) => (row.entry_a === entry.id ? row.entry_b : row.entry_a));
        if (!otherIds.length) return [];
        const filter = "(" + otherIds.join(",") + ")";
        return fetch(SB.url + "/rest/v1/library_entries?id=in." + filter + "&select=id,name,slug,category", { headers: { apikey: SB.key } }).then(
          (response) => (response.ok ? response.json() : [])
        );
      })
      .then(
        (rows) => {
          related = rows || [];
          render();
        },
        () => {
          state = state === "loading" ? "missing" : state;
          render();
        }
      );
  }

  function initProjectPage() {
    const root = $("[data-project-view]");
    if (!root) return;
    const pathSlug = (location.pathname.match(/^\/p\/([^\/]+)/) || [])[1];
    const slug = new URLSearchParams(location.search).get("p") || (pathSlug ? decodeURIComponent(pathSlug) : null);
    let project = null;
    let state = "loading";

    function setMeta(name, description) {
      document.title = brand(name + " | OLLALOLL");
      const meta = $("meta[name=description]");
      if (meta) meta.setAttribute("content", description);
      const url = (S.siteUrl || location.origin) + "/p/" + encodeURIComponent(slug);
      let canonical = $("link[rel=canonical]");
      if (!canonical) {
        canonical = el("link", { rel: "canonical" });
        document.head.append(canonical);
      }
      canonical.setAttribute("href", url);
    }

    function render() {
      if (state === "loading") return root.replaceChildren(skeletonBlock(1));
      if (state === "offline") {
        const retry = el("button", { type: "button", class: "btn btn-primary btn-small", text: "Try again" });
        retry.addEventListener("click", () => location.reload());
        return root.replaceChildren(
          el("div", { class: "empty" }, [
            el("h2", { text: "Couldn't load this project" }),
            el("p", { text: "The server isn't answering right now. Check your connection or try again in a minute." }),
            el("div", { class: "card-actions" }, [retry, el("a", { class: "btn btn-ghost btn-small", href: "/projects", text: t("project.back") })]),
          ])
        );
      }
      if (state === "missing") {
        return root.replaceChildren(
          el("div", { class: "empty" }, [
            el("h2", { text: t("project.notFound") }),
            el("p", { text: t("project.notFoundText") }),
            slug ? suggestBox(slug) : null,
            el("a", { class: "btn btn-primary btn-small", href: "/projects", text: t("project.back") }),
          ])
        );
      }

      const type = TYPES.includes(project.type) ? project.type : "addon";
      const images = (project.images || []).filter(Boolean);
      const buttons = actionButtons(project);
      const copyBtn = el("button", { class: "btn btn-ghost btn-small", type: "button", text: "Copy link" });
      copyBtn.addEventListener("click", () => {
        const url = "https://ollaloll.com/p/" + encodeURIComponent(project.slug);
        const done = () => {
          copyBtn.textContent = "Link copied";
          setTimeout(() => { copyBtn.textContent = "Copy link"; }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done).catch(() => {});
        } else {
          try {
            const ta = document.createElement("textarea");
            ta.value = url; ta.style.position = "fixed"; ta.style.opacity = "0";
            document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
            done();
          } catch (e) {}
        }
      });
      buttons.push(copyBtn);
      const updates = project.project_updates || [];
      setMeta(project.name, project.description || "");

      const visual = images.length
        ? gallery(images, project.name)
        : el("div", { class: "thumb thumb--" + type }, el("span", { class: "thumb-icon", html: icon(type) }));

      const body = [];
      if (project.details) body.push(el("section", { class: "rich" }, richTextLite(project.details)));
      if (project.install_note) {
        body.push(
          el("section", { class: "callout" }, [
            el("h2", { text: t("project.install") }),
            ...richTextLite(project.install_note),
            el("a", { class: "text-link", href: "/projects#install", text: t("project.guide") }),
          ])
        );
      }
      if (updates.length) {
        body.push(
          el("section", {}, [
            el("h2", { text: t("project.changelog") }),
            el(
              "ul",
              { class: "changelog" },
              updates.map((update) =>
                el("li", { class: "update" }, [
                  el("div", { class: "update-head" }, [
                    update.version ? el("span", { class: "badge", text: update.version }) : null,
                    el("time", { class: "meta-text", datetime: update.released_on, text: formatDate(update.released_on) }),
                  ]),
                  el("p", { text: update.notes }),
                ])
              )
            ),
          ])
        );
      }

      root.replaceChildren(
        el("article", {}, [
          el("header", { class: "project-head" }, [
            el("h1", { text: project.name }),
            metaLine(project, type),
            project.tags && project.tags.length ? el("ul", { class: "tags" }, project.tags.map((tag) => el("li", {}, el("a", { class: "tag-link", href: "/projects?tag=" + encodeURIComponent(tag), "data-tag": tag, text: tag })))) : null,
          ]),
          el("div", { class: "project-layout" }, [
            visual,
            el("div", { class: "project-summary" }, [
              el("p", { class: "lead-text", text: project.description || "" }),
              buttons.length ? el("div", { class: "card-actions" }, buttons) : null,
            ]),
          ]),
          body.length ? el("div", { class: "project-body" }, body) : null,
        ])
      );
    }

    renderers.push(render);
    if (!slug || !SB.url) {
      state = "missing";
      return;
    }
    fetchWithTimeout(
      SB.url +
        "/rest/v1/projects?slug=eq." +
        encodeURIComponent(slug) +
        "&select=*,project_updates(id,version,released_on,notes)&project_updates.order=released_on.desc",
      { headers: { apikey: SB.key } },
      9000
    )
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("Request failed"))))
      .then(
        (rows) => {
          project = rows[0] || null;
          state = project ? "ready" : "missing";
          render();
        },
        () => {
          // server down or slow: fall back to the saved copy if we have this project
          const cache = readProjectsCache();
          project = cache ? cache.rows.find((p) => p.slug === slug) || null : null;
          if (project) showStaleNotice(cache.at);
          state = project ? "ready" : "offline";
          render();
        }
      );
  }













  function parseInlineMd(line) {
    const nodes = [];
    const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
    let last = 0;
    let match;
    while ((match = re.exec(line))) {
      if (match.index > last) nodes.push(document.createTextNode(line.slice(last, match.index)));
      if (match[1] !== undefined) nodes.push(el("strong", { text: match[1] }));
      else nodes.push(el("a", { href: match[3], target: "_blank", rel: "noopener", text: match[2] }));
      last = match.index + match[0].length;
    }
    if (last < line.length) nodes.push(document.createTextNode(line.slice(last)));
    return nodes;
  }

  function richTextLite(text) {
    return String(text || "")
      .split(/\n\s*\n/)
      .map((block) => block.trim())
      .filter(Boolean)
      .map((block) => {
        const lines = block.split("\n");
        if (lines.every((line) => /^\s*[-*]\s+/.test(line))) {
          return el("ul", {}, lines.map((line) => el("li", {}, parseInlineMd(line.replace(/^\s*[-*]\s+/, "")))));
        }
        if (lines.every((line) => /^\s*\d+[.)]\s+/.test(line))) {
          return el("ol", {}, lines.map((line) => el("li", {}, parseInlineMd(line.replace(/^\s*\d+[.)]\s+/, "")))));
        }
        const paragraph = el("p", {});
        lines.forEach((line, index) => {
          if (index > 0) paragraph.append(el("br"));
          parseInlineMd(line).forEach((node) => paragraph.append(node));
        });
        return paragraph;
      });
  }



  function initIslandIcons() {
    $$("[data-icon]").forEach((node) => {
      if (node.querySelector(".island-icon")) return;
      node.prepend(el("span", { class: "island-icon", html: icon(node.dataset.icon) }));
    });
  }

  function timeAgo(dateStr) {
    const days = Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000);
    if (days <= 0) return t("recent.today");
    if (days === 1) return t("recent.yesterday");
    return t("recent.daysAgo", { n: days });
  }

  function initRecentFeed() {
    const root = $("[data-recent-list]");
    if (!root) return;
    const LIMIT = 8;
    let items = null;
    let expanded = false;

    function render() {
      if (!items) return root.replaceChildren(skeletonBlock(3));
      if (!items.length) return root.replaceChildren(el("p", { class: "empty", text: t("recent.empty") }));
      const shown = expanded ? items : items.slice(0, LIMIT);
      const extra = items.length - shown.length;
      const kids = [
        el(
          "ul",
          { class: "recent-list" },
          shown.map((item) =>
            el("li", { class: "recent-item" }, [
              el("a", { href: item.href }, [
                el("div", { class: "recent-item-head" }, [
                  el("span", { class: "recent-item-type", text: t("content.type." + item.type) }),
                  el("span", { class: "recent-item-time", text: timeAgo(item.created_at) }),
                ]),
                el("span", { class: "recent-item-title", text: item.title }),
              ]),
            ])
          )
        ),
      ];
      if (extra > 0 || expanded) {
        const toggle = el("button", {
          type: "button",
          class: "btn btn-ghost btn-small recent-toggle",
          text: expanded ? t("recent.showLess") : t("recent.showMore", { n: extra }),
        });
        toggle.addEventListener("click", () => {
          expanded = !expanded;
          render();
        });
        kids.push(toggle);
      }
      root.replaceChildren(...kids);
    }

    renderers.push(render);
    if (!SB.url) {
      items = [];
      render();
      return;
    }
    const since = new Date(Date.now() - 7 * 86400000).toISOString();
    const sinceParam = "created_at=gte." + encodeURIComponent(since);
    Promise.all([
      fetch(SB.url + "/rest/v1/projects?" + sinceParam + "&select=name,slug,created_at&order=created_at.desc", { headers: { apikey: SB.key } }).then((r) => (r.ok ? r.json() : [])),
      fetch(SB.url + "/rest/v1/dictionary_terms?" + sinceParam + "&select=term,slug,created_at&order=created_at.desc", { headers: { apikey: SB.key } }).then((r) => (r.ok ? r.json() : [])),
      fetch(SB.url + "/rest/v1/quotes?" + sinceParam + "&select=quote,slug,created_at&order=created_at.desc", { headers: { apikey: SB.key } }).then((r) => (r.ok ? r.json() : [])),
      fetch(SB.url + "/rest/v1/library_entries?" + sinceParam + "&select=name,slug,created_at&order=created_at.desc", { headers: { apikey: SB.key } }).then((r) => (r.ok ? r.json() : [])),
    ])
      .then(([projects, terms, quotes, libraryItems]) => {
        items = []
          .concat(
            (projects || []).map((p) => ({ type: "project", title: p.name, href: "/p/" + encodeURIComponent(p.slug), created_at: p.created_at })),
            (terms || []).map((term) => ({ type: "term", title: term.term, href: "/term?t=" + encodeURIComponent(term.slug), created_at: term.created_at })),
            (quotes || []).map((quote) => ({
              type: "quote",
              title: quote.quote.length > 60 ? quote.quote.slice(0, 60) + "…" : quote.quote,
              href: "/quote?q=" + encodeURIComponent(quote.slug),
              created_at: quote.created_at,
            })),
            (libraryItems || []).map((entry) => ({
              type: "library",
              title: entry.name,
              href: "/library/" + encodeURIComponent((entry.category || "").toLowerCase()) + "/entry?e=" + encodeURIComponent(entry.slug),
              created_at: entry.created_at,
            }))
          )
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        render();
      })
      .catch(() => {
        items = [];
        render();
      });
  }



  function initHeroRealmCopy() {
    const btn = $("[data-realm-copy]");
    const code = $("[data-realm-code]");
    if (!btn || !code) return;
    btn.addEventListener("click", () => {
      shareOrCopy(code.textContent.trim(), { button: btn });
    });
  }





  function renderAbout() {
    $$("[data-about-title]").forEach((node) => {
      const value = pick("about." + node.dataset.aboutTitle + ".title");
      if (value) node.textContent = value;
    });
    $$("[data-about-text]").forEach((box) =>
      box.replaceChildren(...(pick("about." + box.dataset.aboutText + ".text") || []).map((paragraph) => el("p", { text: paragraph })))
    );
    $$("[data-about-items]").forEach((list) =>
      list.replaceChildren(
        ...merged("about." + list.dataset.aboutItems + ".items").map((item) =>
          el("li", { class: "item" }, [
            el("h3", { text: item.title }),
            el("p", { text: item.text }),
            isWebUrl(item.url)
              ? el("a", { class: "btn btn-ghost btn-small item-link", href: item.url, target: "_blank", rel: "noopener", text: t("about.visit") })
              : null,
          ])
        )
      )
    );
    $$("[data-avatar]").forEach((box) => {
      if (S.avatar) box.replaceChildren(el("img", { src: S.avatar, alt: (S.name || "") + "" }));
    });
  }

  function initTabs() {
    $$("[data-tabs]").forEach((group) => {
      const tabs = $$('[role="tab"]', group);
      const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

      function select(index, focus) {
        tabs.forEach((tab, i) => {
          const active = i === index;
          tab.setAttribute("aria-selected", String(active));
          tab.tabIndex = active ? 0 : -1;
          panels[i].hidden = !active;
        });
        if (focus) tabs[index].focus();
      }

      tabs.forEach((tab, index) => {
        tab.addEventListener("click", () => select(index, false));
        tab.addEventListener("keydown", (event) => {
          let next = null;
          if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
          if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
          if (event.key === "Home") next = 0;
          if (event.key === "End") next = tabs.length - 1;
          if (next !== null) {
            event.preventDefault();
            select(next, true);
          }
        });
      });

      select(0, false);
    });
  }

  function initSelects() {
    $$("[data-select]").forEach((root) => {
      const button = $(".select-btn", root);
      const list = $(".select-list", root);
      const label = $(".select-value", root);
      const input = $("input[type=hidden]", root);
      const options = $$('[role="option"]', list);
      const selected = () => Math.max(0, options.findIndex((o) => o.getAttribute("aria-selected") === "true"));
      let active = selected();
      // .panel has a backdrop-filter, which makes it its own stacking
      // context — so when this list pops open and overflows past the
      // panel's edge, a later sibling .panel (also its own stacking
      // context) paints over it regardless of the list's own z-index.
      // Lifting the whole panel above its siblings while open fixes that.
      const elevateHost = root.closest(".panel");

      function highlight(index) {
        active = Math.min(options.length - 1, Math.max(0, index));
        options.forEach((option, n) => option.classList.toggle("is-active", n === active));
        button.setAttribute("aria-activedescendant", options[active].id);
        options[active].scrollIntoView({ block: "nearest" });
      }

      function choose(index) {
        options.forEach((option, n) => option.setAttribute("aria-selected", String(n === index)));
        label.textContent = options[index].textContent;
        input.value = options[index].dataset.value || options[index].textContent;
      }

      function open() {
        list.hidden = false;
        root.classList.add("is-open");
        if (elevateHost) elevateHost.classList.add("has-open-select");
        button.setAttribute("aria-expanded", "true");
        highlight(selected());
      }

      function close() {
        list.hidden = true;
        root.classList.remove("is-open");
        if (elevateHost) elevateHost.classList.remove("has-open-select");
        button.setAttribute("aria-expanded", "false");
        button.removeAttribute("aria-activedescendant");
      }

      button.addEventListener("click", () => (list.hidden ? open() : close()));

      button.addEventListener("keydown", (event) => {
        if (list.hidden) {
          if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
            event.preventDefault();
            open();
          }
          return;
        }
        if (event.key === "ArrowDown") highlight(active + 1);
        else if (event.key === "ArrowUp") highlight(active - 1);
        else if (event.key === "Home") highlight(0);
        else if (event.key === "End") highlight(options.length - 1);
        else if (event.key === "Enter" || event.key === " ") {
          choose(active);
          close();
        } else if (event.key === "Escape") close();
        else if (event.key === "Tab") {
          choose(active);
          close();
          return;
        } else return;
        event.preventDefault();
      });

      list.addEventListener("mousedown", (event) => event.preventDefault());
      list.addEventListener("click", (event) => {
        const option = event.target.closest('[role="option"]');
        if (!option) return;
        choose(options.indexOf(option));
        close();
        button.focus();
      });

      button.addEventListener("blur", close);

      const form = root.closest("form");
      if (form) form.addEventListener("reset", () => setTimeout(() => choose(0), 0));

      renderers.push(() => (label.textContent = options[selected()].textContent));
    });
  }

  function initForm() {
    const form = $("#contact-form");
    if (!form) return;
    const draft = initFormDraft(form, "contact");
    const status = $("#form-status", form);
    const submit = $("button[type=submit]", form);
    const captcha = $("[data-captcha]", form);
    const check = $("[data-captcha-check]", form);
    const stateText = $("[data-captcha-state]", form);
    const emailField = $("#field-email", form);
    const discordField = $("#field-discord", form);
    const discordVerifyWrap = $("#discord-verify", form);
    const discordVerifyBtn = $("#discord-verify-btn", form);
    const discordVerifyLabel = $("span", discordVerifyBtn);
    const discordState = $("#discord-state", form);
    const endpoint = SB.url + "/functions/v1/contact";
    const STORE_KEY = "discord-oauth-draft";
    const STATE_KEY = "discord-oauth-state";
    const RULES = {
      name: (v) => v.trim().length > 0,
      email: (v) => currentMethod() !== "email" || /^\S+@\S+\.\S+$/.test(v.trim()),
      discord: () => currentMethod() !== "discord" || Boolean(form.elements.discordProof.value),
      message: (v) => v.trim().length >= 10,
    };

    let captchaState = "idle";
    let proof = null;
    let proofAt = 0;
    let solving = null;
    const currentMethod = () => $('input[name="method"]:checked', form).value;

    function setStatus(text, isError) {
      status.textContent = text;
      status.hidden = true;
      if (text) showToast(text, isError);
    }

    function renderCaptcha() {
      captcha.dataset.state = captchaState;
      check.checked = captchaState === "done";
      check.disabled = captchaState === "working" || captchaState === "done";
      const texts = { working: t("captcha.working"), done: t("captcha.done"), failed: t("captcha.failed") };
      stateText.textContent = texts[captchaState] || "";
    }

    function setCaptcha(next) {
      captchaState = next;
      renderCaptcha();
    }

    function renderMethod() {
      const method = currentMethod();
      emailField.hidden = method !== "email";
      discordField.hidden = method !== "discord";
      $("#error-" + (method === "email" ? "discord" : "email")).textContent = "";
      form.elements[method === "email" ? "discord" : "email"].removeAttribute("aria-invalid");
    }

    function setDiscordState(next, label) {
      discordVerifyWrap.dataset.discordState = next;
      discordState.textContent = label || "";
    }

    function clearDiscordVerification() {
      form.elements.discord.value = "";
      form.elements.discordProof.value = "";
      setDiscordState("idle", "");
      discordVerifyLabel.textContent = t("form.discord.verify");
    }

    async function callContact(payload) {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: SB.anonJwt, Authorization: "Bearer " + SB.anonJwt },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const error = new Error(data.error || "failed");
        error.code = data.error;
        throw error;
      }
      return data;
    }

    async function solve(challenge) {
      const encoder = new TextEncoder();
      const batch = 500;
      for (let start = 0; start <= challenge.maxnumber; start += batch) {
        const jobs = [];
        for (let n = start; n < Math.min(start + batch, challenge.maxnumber + 1); n++) {
          jobs.push(
            crypto.subtle.digest("SHA-256", encoder.encode(challenge.salt + n)).then((buffer) => ({
              n,
              hex: Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, "0")).join(""),
            }))
          );
        }
        const hit = (await Promise.all(jobs)).find((result) => result.hex === challenge.challenge);
        if (hit) return hit.n;
      }
      throw new Error("unsolved");
    }

    function verify() {
      if (proof && Date.now() - proofAt < 9 * 60 * 1000) return Promise.resolve(proof);
      if (solving) return solving;
      proof = null;
      setCaptcha("working");
      solving = callContact({ action: "challenge" })
        .then(async (challenge) => {
          const number = await solve(challenge);
          proof = { salt: challenge.salt, challenge: challenge.challenge, signature: challenge.signature, number };
          proofAt = Date.now();
          setCaptcha("done");
          return proof;
        })
        .catch((error) => {
          setCaptcha("failed");
          throw error;
        })
        .finally(() => {
          solving = null;
        });
      return solving;
    }

    function saveDraft() {
      try {
        sessionStorage.setItem(
          STORE_KEY,
          JSON.stringify({
            name: form.elements.name.value,
            topic: $("input[name=topic]", form).value,
            message: form.elements.message.value,
          })
        );
      } catch (error) {}
    }

    function restoreDraft() {
      let draft = null;
      try {
        draft = JSON.parse(sessionStorage.getItem(STORE_KEY) || "null");
        sessionStorage.removeItem(STORE_KEY);
      } catch (error) {}
      if (!draft) return;
      if (draft.name) form.elements.name.value = draft.name;
      if (draft.message) form.elements.message.value = draft.message;
      if (draft.topic) {
        const topicInput = $("input[name=topic]", form);
        const option = $('[data-value="' + draft.topic + '"]', form);
        if (topicInput && option) {
          topicInput.value = draft.topic;
          const button = $("#topic", form);
          if (button) $(".select-value", button).textContent = option.textContent;
        }
      }
    }

    function startDiscordAuth() {
      const clientId = discord.clientId;
      if (!clientId) {
        setDiscordState("failed", t("discord.unavailable"));
        return;
      }
      const state = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
      const redirectUri = location.origin + location.pathname;
      try {
        sessionStorage.setItem(STATE_KEY, state);
      } catch (error) {}
      saveDraft();
      const authorizeUrl = new URL("https://discord.com/api/oauth2/authorize");
      authorizeUrl.searchParams.set("client_id", clientId);
      authorizeUrl.searchParams.set("redirect_uri", redirectUri);
      authorizeUrl.searchParams.set("response_type", "code");
      authorizeUrl.searchParams.set("scope", "identify");
      authorizeUrl.searchParams.set("state", state);
      location.href = authorizeUrl.toString();
    }

    async function finishDiscordAuth() {
      const params = new URLSearchParams(location.search);
      const code = params.get("code");
      const state = params.get("state");
      const authError = params.get("error");
      if (!code && !authError) return;

      history.replaceState(null, "", location.pathname);
      const methodRadio = $('input[name="method"][value="discord"]', form);
      if (methodRadio) methodRadio.checked = true;
      restoreDraft();
      renderMethod();

      let savedState = null;
      try {
        savedState = sessionStorage.getItem(STATE_KEY);
        sessionStorage.removeItem(STATE_KEY);
      } catch (error) {}

      if (authError) {
        setDiscordState("failed", t("discord.denied"));
        return;
      }
      if (!state || !savedState || state !== savedState) {
        setDiscordState("failed", t("discord.failed"));
        return;
      }

      setDiscordState("checking", t("discord.checking"));
      try {
        const data = await callContact({
          action: "discord-verify",
          code,
          redirect_uri: location.origin + location.pathname,
        });
        form.elements.discord.value = data.username;
        form.elements.discordProof.value = data.proof;
        setDiscordState("verified", t("discord.verified", { name: data.username }));
        discordVerifyLabel.textContent = t("form.discord.reverify");
        const box = $("#error-discord");
        if (box) box.textContent = "";
        form.elements.discord.removeAttribute("aria-invalid");
      } catch (error) {
        clearDiscordVerification();
        setDiscordState("failed", t("discord.failed"));
      }
    }

    $$('input[name="method"]', form).forEach((radio) => radio.addEventListener("change", renderMethod));
    discordVerifyBtn.addEventListener("click", startDiscordAuth);

    function validate() {
      let firstBad = null;
      Object.keys(RULES).forEach((name) => {
        const field = form.elements[name];
        const valid = RULES[name](field.value);
        const box = $("#error-" + name);
        if (box) box.textContent = valid ? "" : t("form.err." + name);
        if (valid) {
          field.removeAttribute("aria-invalid");
        } else {
          field.setAttribute("aria-invalid", "true");
          if (!firstBad) firstBad = field;
        }
      });
      if (firstBad) firstBad.focus();
      return !firstBad;
    }

    check.addEventListener("change", () => {
      if (check.checked) verify().catch(() => {});
    });
    form.addEventListener(
      "focusin",
      () => {
        if (SB.url && SB.anonJwt && captchaState === "idle") verify().catch(() => {});
      },
      { once: true }
    );

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      setStatus("");
      if (form.elements._gotcha.value) return;
      if (!validate()) return;

      if (!SB.url || !SB.anonJwt) {
        setStatus(t("form.notConnected"), true);
        return;
      }
      const last = Number(readStorage("message-sent"));
      if (last && Date.now() - last < MESSAGE_COOLDOWN_MS) {
        setStatus(t("form.wait"), true);
        return;
      }

      const method = currentMethod();
      submit.disabled = true;
      submit.textContent = t("form.sending");
      try {
        const activeProof = await verify();
        await callContact({
          action: "send",
          method,
          name: form.elements.name.value.trim(),
          email: method === "email" ? form.elements.email.value.trim() : undefined,
          discordProof: method === "discord" ? form.elements.discordProof.value : undefined,
          topic: $("input[name=topic]", form).value,
          message: form.elements.message.value.trim(),
          lang,
          proof: activeProof,
        });
        writeStorage("message-sent", Date.now());
        proof = null;
        setCaptcha("idle");
        form.reset();
        draft.clear();
        clearDiscordVerification();
        renderMethod();
        setStatus(t(method === "discord" ? "form.sent.discord" : "form.sent"));
      } catch (error) {
        if (error.code === "rate") {
          setStatus(t("form.rate"), true);
        } else if (error.code === "captcha") {
          proof = null;
          setCaptcha("failed");
          setStatus(t("captcha.failed"), true);
        } else if (error.code === "discord_unverified") {
          clearDiscordVerification();
          setStatus(t("form.err.discordExpired"), true);
        } else {
          setStatus(t("form.failed"), true);
        }
      } finally {
        submit.disabled = false;
        submit.textContent = t("form.send");
      }
    });

    form.addEventListener("input", (event) => {
      const field = event.target;
      if (field.getAttribute("aria-invalid") && RULES[field.name] && RULES[field.name](field.value)) {
        field.removeAttribute("aria-invalid");
        const error = $("#error-" + field.name, form);
        if (error) error.textContent = "";
      }
    });

    renderMethod();
    renderers.push(renderCaptcha);
    finishDiscordAuth();
  }

  function initBugReportForm() {
    const form = $("#bug-report-form");
    if (!form) return;
    const draft = initFormDraft(form, "bug-report");
    const status = $("#bug-form-status", form);
    const submit = $("button[type=submit]", form);
    const captcha = $("[data-captcha]", form);
    const check = $("[data-captcha-check]", form);
    const stateText = $("[data-captcha-state]", form);
    const endpoint = SB.url + "/functions/v1/contact";
    const COOLDOWN_KEY = "bug-report-sent";

    let captchaState = "idle";
    let proof = null;
    let proofAt = 0;
    let solving = null;

    function setStatus(text, isError) {
      status.textContent = text;
      status.hidden = true;
      if (text) showToast(text, isError);
    }

    function renderCaptcha() {
      captcha.dataset.state = captchaState;
      check.checked = captchaState === "done";
      check.disabled = captchaState === "working" || captchaState === "done";
      const texts = { working: t("captcha.working"), done: t("captcha.done"), failed: t("captcha.failed") };
      stateText.textContent = texts[captchaState] || "";
    }

    function setCaptcha(next) {
      captchaState = next;
      renderCaptcha();
    }

    async function callContact(payload) {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: SB.anonJwt, Authorization: "Bearer " + SB.anonJwt },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const error = new Error(data.error || "failed");
        error.code = data.error;
        throw error;
      }
      return data;
    }

    async function solve(challenge) {
      const solveEncoder = new TextEncoder();
      const batch = 500;
      for (let start = 0; start <= challenge.maxnumber; start += batch) {
        const jobs = [];
        for (let n = start; n < Math.min(start + batch, challenge.maxnumber + 1); n++) {
          jobs.push(
            crypto.subtle.digest("SHA-256", solveEncoder.encode(challenge.salt + n)).then((buffer) => ({
              n,
              hex: Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, "0")).join(""),
            }))
          );
        }
        const hit = (await Promise.all(jobs)).find((result) => result.hex === challenge.challenge);
        if (hit) return hit.n;
      }
      throw new Error("unsolved");
    }

    function verify() {
      if (proof && Date.now() - proofAt < 9 * 60 * 1000) return Promise.resolve(proof);
      if (solving) return solving;
      proof = null;
      setCaptcha("working");
      solving = callContact({ action: "challenge" })
        .then(async (challenge) => {
          const number = await solve(challenge);
          proof = { salt: challenge.salt, challenge: challenge.challenge, signature: challenge.signature, number };
          proofAt = Date.now();
          setCaptcha("done");
          return proof;
        })
        .catch((error) => {
          setCaptcha("failed");
          throw error;
        })
        .finally(() => {
          solving = null;
        });
      return solving;
    }

    check.addEventListener("change", () => {
      if (check.checked) verify().catch(() => {});
    });
    form.addEventListener(
      "focusin",
      () => {
        if (SB.url && SB.anonJwt && captchaState === "idle") verify().catch(() => {});
      },
      { once: true }
    );

    // Custom project dropdown, populated once the live project list loads (kept separate
    // from the generic initSelects wiring since its options don't exist at page-init time).
    const projectRoot = $("[data-bug-project-select]", form);
    const projectButton = $(".select-btn", projectRoot);
    const projectList = $(".select-list", projectRoot);
    const projectLabel = $(".select-value", projectRoot);
    const projectInput = $("input[type=hidden]", projectRoot);
    let projectOptions = [];
    let projectActive = 0;

    function projectHighlight(index) {
      projectActive = Math.min(projectOptions.length - 1, Math.max(0, index));
      projectOptions.forEach((option, n) => option.classList.toggle("is-active", n === projectActive));
      projectButton.setAttribute("aria-activedescendant", projectOptions[projectActive].id);
      projectOptions[projectActive].scrollIntoView({ block: "nearest" });
    }

    function projectChoose(index) {
      projectOptions.forEach((option, n) => option.setAttribute("aria-selected", String(n === index)));
      projectLabel.textContent = projectOptions[index].textContent;
      projectInput.value = projectOptions[index].dataset.value || "";
    }

    function projectOpen() {
      projectList.hidden = false;
      projectRoot.classList.add("is-open");
      projectButton.setAttribute("aria-expanded", "true");
      projectHighlight(projectOptions.findIndex((o) => o.getAttribute("aria-selected") === "true"));
    }

    function projectClose() {
      projectList.hidden = true;
      projectRoot.classList.remove("is-open");
      projectButton.setAttribute("aria-expanded", "false");
      projectButton.removeAttribute("aria-activedescendant");
    }

    function wireProjectOptions() {
      projectOptions = $$('[role="option"]', projectList);
      projectOptions.forEach((option, index) => {
        option.addEventListener("click", () => {
          projectChoose(index);
          projectClose();
          projectButton.focus();
        });
      });
    }

    projectButton.addEventListener("click", () => (projectList.hidden ? projectOpen() : projectClose()));
    projectButton.addEventListener("keydown", (event) => {
      if (projectList.hidden) {
        if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
          event.preventDefault();
          projectOpen();
        }
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        projectHighlight(projectActive + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        projectHighlight(projectActive - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        projectHighlight(0);
      } else if (event.key === "End") {
        event.preventDefault();
        projectHighlight(projectOptions.length - 1);
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        projectChoose(projectActive);
        projectClose();
      } else if (event.key === "Escape") {
        projectClose();
      }
    });
    document.addEventListener("click", (event) => {
      if (!projectList.hidden && !projectRoot.contains(event.target)) projectClose();
    });

    wireProjectOptions();

    const preselect = new URLSearchParams(location.search).get("project");

    function populateProjects(rows) {
      const otherOption = projectList.firstElementChild;
      projectList.replaceChildren(
        ...rows.map((project, index) =>
          el("li", {
            id: "bug-project-option-" + (index + 1),
            role: "option",
            "aria-selected": "false",
            "data-value": project.name,
            text: project.name,
          })
        ),
        otherOption
      );
      otherOption.id = "bug-project-option-other";
      wireProjectOptions();
      const matchIndex = preselect ? projectOptions.findIndex((option) => option.dataset.value === preselect) : -1;
      projectChoose(matchIndex >= 0 ? matchIndex : projectOptions.length - 1);
    }

    if (SB.url) {
      fetch(SB.url + "/rest/v1/projects?select=name&is_draft=eq.false&order=sort_order.asc,name.asc", { headers: { apikey: SB.key } })
        .then((response) => (response.ok ? response.json() : []))
        .then((rows) => populateProjects(rows || []))
        .catch(() => populateProjects([]));
    } else {
      populateProjects([]);
    }

    function validate() {
      let firstBad = null;
      const platformOk = Boolean($("input[name=platform]", form).value);
      $("#error-bug-platform").textContent = platformOk ? "" : t("bugreport.err.platform");
      if (!platformOk) firstBad = projectButton;

      const stepsOk = form.elements.steps.value.trim().length >= 10;
      $("#error-bug-steps").textContent = stepsOk ? "" : t("bugreport.err.steps");
      if (stepsOk) form.elements.steps.removeAttribute("aria-invalid");
      else {
        form.elements.steps.setAttribute("aria-invalid", "true");
        firstBad = firstBad || form.elements.steps;
      }

      const contactOk = Boolean(form.elements.contact.value.trim());
      $("#error-bug-contact").textContent = contactOk ? "" : t("bugreport.err.contact");
      if (contactOk) form.elements.contact.removeAttribute("aria-invalid");
      else {
        form.elements.contact.setAttribute("aria-invalid", "true");
        firstBad = firstBad || form.elements.contact;
      }

      if (firstBad) firstBad.focus();
      return !firstBad;
    }

    form.addEventListener("input", (event) => {
      if (event.target === form.elements.steps && form.elements.steps.value.trim().length >= 10) {
        form.elements.steps.removeAttribute("aria-invalid");
        $("#error-bug-steps").textContent = "";
      }
      if (event.target === form.elements.contact && form.elements.contact.value.trim()) {
        form.elements.contact.removeAttribute("aria-invalid");
        $("#error-bug-contact").textContent = "";
      }
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      setStatus("");
      if (form.elements._gotcha.value) return;
      if (!validate()) return;

      if (!SB.url || !SB.anonJwt) {
        setStatus(t("bugreport.notConnected"), true);
        return;
      }
      const last = Number(readStorage(COOLDOWN_KEY));
      if (last && Date.now() - last < MESSAGE_COOLDOWN_MS) {
        setStatus(t("bugreport.wait"), true);
        return;
      }

      submit.disabled = true;
      submit.textContent = t("bugreport.sending");
      try {
        const activeProof = await verify();
        await callContact({
          action: "send-bug-report",
          projectName: projectInput.value || projectLabel.textContent,
          projectVersion: form.elements.version.value.trim(),
          platform: $("input[name=platform]", form).value,
          steps: form.elements.steps.value.trim(),
          expected: form.elements.expected.value.trim(),
          actual: form.elements.actual.value.trim(),
          contact: form.elements.contact.value.trim(),
          lang,
          proof: activeProof,
        });
        writeStorage(COOLDOWN_KEY, Date.now());
        proof = null;
        setCaptcha("idle");
        form.elements.version.value = "";
        form.elements.steps.value = "";
        form.elements.expected.value = "";
        form.elements.actual.value = "";
        form.elements.contact.value = "";
        draft.clear();
        setStatus(t("bugreport.sent"));
      } catch (error) {
        if (error.code === "rate") {
          setStatus(t("bugreport.rate"), true);
        } else if (error.code === "captcha") {
          proof = null;
          setCaptcha("failed");
          setStatus(t("captcha.failed"), true);
        } else {
          setStatus(t("bugreport.failed"), true);
        }
      } finally {
        submit.disabled = false;
        submit.textContent = t("bugreport.send");
      }
    });

    renderers.push(renderCaptcha);
  }

  function initServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    // sw.js calls skipWaiting()/clients.claim() on every install, so a new
    // deploy takes over fast — but a tab that's been open since before the
    // deploy is still running the old page/JS until it reloads. "hadController"
    // is true only once this tab was already being served by a worker, so we
    // don't show "update available" on a first-ever visit — only on a real
    // takeover by a newer one.
    const hadController = Boolean(navigator.serviceWorker.controller);
    let shown = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || shown) return;
      shown = true;
      showUpdateToast();
    });
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
    });
  }

  function showUpdateToast() {
    const stack = ensureToastStack();
    const toast = el(
      "div",
      { class: "toast is-update", tabindex: "0", role: "button", "aria-label": t("sw.updateAvailable") },
      el("span", { text: t("sw.updateAvailable") })
    );
    toast.addEventListener("click", () => location.reload());
    toast.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        location.reload();
      }
    });
    stack.append(toast);
    requestAnimationFrame(() => toast.classList.add("is-visible"));
    // No auto-dismiss — an update prompt should stay until acted on, not
    // disappear on its own like a transient confirmation toast.
  }

  // Pages like /projects, /library and /dictionary render their list from
  // an async fetch, so by the time the browser's own scroll-restoration
  // tries to put you back where you were on a back/forward navigation, the
  // page is still short (empty list) and it snaps to the top instead. We
  // take restoration over manually: save scroll position per URL as the
  // user scrolls/leaves, and on load, poll until the page has grown tall
  // enough to actually hold that position before jumping to it.
  // Every page opens at the top (no remembered scroll position).
  function initScrollRestore() {
    try {
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      Object.keys(localStorage).forEach((k) => { if (k.indexOf("scrollpos:") === 0) localStorage.removeItem(k); });
    } catch (error) {}
    window.scrollTo(0, 0);
  }

  // sw.js caches pages + the Project/Dictionary/Library data for offline
  // reading, but gives no visual cue that's what's happening — a visitor
  // with no signal just sees content with no explanation of why nothing
  // updates. This banner makes that state visible, and clears itself (with
  // a brief confirmation toast) once the connection comes back.
  function initOfflineBanner() {
    let banner = null;
    let wasOffline = !navigator.onLine;

    function ensureBanner() {
      if (banner && banner.isConnected) return banner;
      banner = el("div", { class: "offline-banner", role: "status", "aria-live": "polite" }, [
        el("span", { html: icon("offline") }),
        el("span", { text: t("offline.banner") }),
      ]);
      document.body.prepend(banner);
      return banner;
    }

    function show() {
      ensureBanner().classList.add("is-visible");
    }

    function hide() {
      if (banner) banner.classList.remove("is-visible");
    }

    if (wasOffline) show();

    window.addEventListener("offline", () => {
      wasOffline = true;
      show();
    });
    window.addEventListener("online", () => {
      hide();
      if (wasOffline) showToast(t("offline.backOnline"));
      wasOffline = false;
    });
  }

  const VAPID_PUBLIC_KEY = "BLgsV3h4QeDmlsulruH0VsGcfGeje7XBq1cdWxzYo9gSgWejPcjz4fxKUF--fq_DhKTNnP1gG_x04GJ9z842WSQ";

  function urlBase64ToUint8Array(base64) {
    const padding = "=".repeat((4 - (base64.length % 4)) % 4);
    const b64 = (base64 + padding).replace(/-/g, "+").replace(/_/g, "/");
    const raw = atob(b64);
    const output = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) output[i] = raw.charCodeAt(i);
    return output;
  }

  function initWebPush() {
    const toggle = $("[data-push-toggle]");
    if (!toggle) return;
    if (!("serviceWorker" in navigator) || !("PushManager" in window) || !SB.url) {
      toggle.hidden = true;
      return;
    }

    async function callPush(payload) {
      const response = await fetch(SB.url + "/functions/v1/push", {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: SB.anonJwt, Authorization: "Bearer " + SB.anonJwt },
        body: JSON.stringify(payload),
      });
      return response.json().catch(() => ({}));
    }

    let subscribedState = false;
    function render(subscribed) {
      subscribedState = subscribed;
      toggle.hidden = false;
      toggle.classList.toggle("is-active", subscribed);
      toggle.innerHTML = "";
      toggle.append(el("span", { class: "btn-icon", html: icon("bell") }), el("span", { text: t(subscribed ? "push.disable" : "push.enable") }));
    }
    renderers.push(() => {
      if (!toggle.hidden) render(subscribedState);
    });

    navigator.serviceWorker.ready
      .then((registration) => registration.pushManager.getSubscription())
      .then((sub) => render(Boolean(sub)))
      .catch(() => {
        toggle.hidden = true;
      });

    toggle.addEventListener("click", async () => {
      if (Notification.permission === "denied") {
        showToast(t("push.denied"), true);
        return;
      }
      toggle.disabled = true;
      try {
        const registration = await navigator.serviceWorker.ready;
        const existing = await registration.pushManager.getSubscription();
        if (existing) {
          await existing.unsubscribe();
          await callPush({ action: "unsubscribe", endpoint: existing.endpoint });
          render(false);
          showToast(t("push.disabled"));
        } else {
          const sub = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
          });
          const data = await callPush({ action: "subscribe", subscription: sub.toJSON(), lang });
          if (!data.ok) throw new Error(data.error || "failed");
          render(true);
          showToast(t("push.enabled"));
        }
      } catch (error) {
        render(false);
        showToast(Notification.permission === "denied" ? t("push.denied") : t("push.error"), true);
      } finally {
        toggle.disabled = false;
      }
    });
  }

  // fade images in once they've loaded
  (function () {
    const mark = (e) => { if (e.target && e.target.tagName === "IMG") e.target.classList.add("loaded"); };
    document.documentElement.classList.add("js-fade");
    document.addEventListener("load", mark, true);
    document.addEventListener("error", mark, true);
  })();

  function init() {
    hideOrLink($$("[data-donate]"), donate.url);
    hideOrLink($$("[data-discord-server]"), discord.server);

    try { initStage(); } catch (e) {}
    initNav();
    initSwitchers();
    initTabs();
    initSelects();
    initForm();
    initBugReportForm();
    initProjects();
    initProjectPage();
    initLibrary();
    initDictionary();
    initDictTermPage();
    initQuotes();
    initQuotePage();
    initLibraryEntryPage();
    init404Suggest();
    initHeroRealmCopy();
    initIslandIcons();
    initRecentFeed();
    initServiceWorker();
    initWebPush();
    initOfflineBanner();
    initScrollRestore();

    renderers.push(renderLinks, renderMakes, renderAbout, initHomeStats);
    applyStatic();
    renderers.forEach((render) => render());
  }

  const stored = readStorage("lang");
  const initial = "en"; /* English only */
  loadPack(initial).then(() => {
    lang = packs[initial] || initial === "en" ? initial : "en";
    init();
  });
})();


/* Light / dark theme toggle */
(function () {
  function get() { try { return localStorage.getItem("theme"); } catch (e) { return null; } }
  function apply(t) { document.documentElement.setAttribute("data-theme", t); var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", t === "dark" ? "#141414" : "#d6c7a6"); }
  function init() {
    var header = document.querySelector(".site-header");
    if (!header || header.querySelector(".theme-toggle")) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "search-toggle theme-toggle"; b.setAttribute("aria-label", "Toggle light/dark mode");
    b.innerHTML = '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    b.addEventListener("click", function () {
      var t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      var root = document.documentElement;
      var save = function () { apply(t); try { localStorage.setItem("theme", t); } catch (e) {} };
      if (document.startViewTransition) {
        // circular reveal growing out of the button
        var r = b.getBoundingClientRect();
        var x = r.left + r.width / 2, y = r.top + r.height / 2;
        // phones: the snapshot can be taller than innerHeight (address bar), so size the circle off the biggest height
        var h = Math.max(window.innerHeight, document.documentElement.clientHeight, (window.visualViewport && window.visualViewport.height) || 0, screen.height || 0);
        var w = Math.max(window.innerWidth, document.documentElement.clientWidth);
        var rad = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 40;
        // no CSS transitions while switching, or things keep fading after the circle ends
        root.classList.add("theme-instant");
        var tr = document.startViewTransition(save);
        tr.finished.finally(function () { root.classList.remove("theme-instant"); });
        tr.ready.then(function () {
          root.animate(
            { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + rad + "px at " + x + "px " + y + "px)"] },
            { duration: 550, easing: "cubic-bezier(.45,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
          );
        }).catch(function () {});
        return;
      }
      root.classList.add("theme-anim");
      save();
      clearTimeout(window.__themeAnim);
      window.__themeAnim = setTimeout(function () { root.classList.remove("theme-anim"); }, 400);
    });
    var lang = header.querySelector(".lang");
    header.insertBefore(b, lang);
    apply(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  // follow the phone/computer setting until the person picks a theme themselves
  try {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onSys = function (e) { if (!get()) apply(e.matches ? "dark" : "light"); };
    if (mq.addEventListener) mq.addEventListener("change", onSys); else if (mq.addListener) mq.addListener(onSys);
  } catch (e) {}
})();


/* Fade-up on scroll */
(function () {
  if (!("IntersectionObserver" in window)) return;
  function go() {
    var els = document.querySelectorAll("main .section, main .page-head, .card, .make");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    els.forEach(function (el) { if (el.getBoundingClientRect().top > window.innerHeight * 0.9) { el.classList.add("rv"); io.observe(el); } });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(go, 50); }); else setTimeout(go, 50);
})();

/* pull down to refresh (touch devices) */
(function () {
  if (!("ontouchstart" in window)) return;
  var ind = document.createElement("div");
  ind.className = "ptr";
  ind.setAttribute("aria-hidden", "true");
  ind.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/></svg>';
  document.body.appendChild(ind);
  var startY = 0, pull = 0, active = false, busy = false, MAX = 90, TRIG = 70;
  function set(p, anim) {
    ind.style.transition = anim ? "transform .25s ease, opacity .25s ease" : "none";
    ind.style.transform = "translate(-50%," + (p - 56) + "px)";
    
    ind.style.opacity = Math.min(1, p / 50);
  }
  window.addEventListener("touchstart", function (e) {
    if (busy || e.touches.length !== 1 || window.scrollY > 0) { active = false; return; }
    if (e.target.closest && e.target.closest("input,textarea,select,.nav-panel,.gallery-stage")) { active = false; return; }
    startY = e.touches[0].clientY; pull = 0; active = true;
  }, { passive: true });
  window.addEventListener("touchmove", function (e) {
    if (!active) return;
    var dy = e.touches[0].clientY - startY;
    if (dy <= 0 || window.scrollY > 0) { if (pull) set(0, true); pull = 0; return; }
    pull = Math.min(MAX, dy * 0.5);
    set(pull, false);
  }, { passive: true });
  function end() {
    if (!active) return;
    active = false;
    if (pull >= TRIG * 0.85) {
      busy = true;
      ind.classList.add("ptr-go");
      set(56, true);
      setTimeout(function () { location.reload(); }, 200);
    } else set(0, true);
    pull = 0;
  }
  window.addEventListener("touchend", end, { passive: true });
  window.addEventListener("touchcancel", end, { passive: true });
})();
