/* =========================================================================
   VIA FILADÉLFIA — Interações, cardápio e pedidos
   Sem dependências. Dados em assets/js/menu-data.js
   ========================================================================= */
(() => {
  "use strict";

  const CFG = window.VF_CONFIG || {};
  const GROUPS = window.VF_GRUPOS || [];
  const STORAGE_KEY = "vf-pedido-v2";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  const money = (v) => brl.format(Number(v) || 0);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const slug = (s) => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
  const small = (src) => String(src || "").replace(/(-sm)?\.webp$/, "-sm.webp");

  /* ---------------- Dados normalizados ---------------- */
  const CATS = (window.VF_CARDAPIO || []).filter((c) => c && c.id);
  const PRODUCTS = [];
  CATS.forEach((c) => {
    const used = new Set();
    (c.itens || []).forEach((it, i) => {
      let id = `${c.id}--${slug(it.nome)}`;
      if (used.has(id)) id += `-${i}`;
      used.add(id);
      PRODUCTS.push({ ...it, id, categoria: c.id, grupo: c.grupo });
    });
  });
  const byId = new Map(PRODUCTS.map((p) => [p.id, p]));
  const catById = new Map(CATS.map((c) => [c.id, c]));
  const catName = (id) => (catById.get(id) || {}).nome || "";

  /* ---------------- WhatsApp ---------------- */
  const waNumber = String(CFG.whatsapp || "").replace(/\D/g, "");
  const waUrl = (text) => {
    const base = waNumber ? `https://wa.me/${waNumber}` : "https://wa.me/";
    return text ? `${base}?text=${encodeURIComponent(text)}` : base;
  };

  /* =======================================================================
     CONFIGURAÇÃO → página
     ======================================================================= */
  function applyConfig() {
    $$("[data-whatsapp-link]").forEach((a) => {
      a.href = waUrl(a.dataset.waMsg || "Olá! Vim pelo site da Via Filadélfia.");
      a.target = "_blank";
      a.rel = "noopener";
    });
    $$("[data-instagram-link]").forEach((a) => {
      if (CFG.instagram) { a.href = CFG.instagram; a.target = "_blank"; a.rel = "noopener"; }
      else a.hidden = true;
    });
    $$("[data-maps-link]").forEach((a) => {
      if (CFG.mapsUrl) { a.href = CFG.mapsUrl; a.target = "_blank"; a.rel = "noopener"; }
      else a.hidden = true;
    });
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

    const hours = (CFG.horarios || []).map((h) => `${h.dias}, ${h.horas}`).join(" · ");
    const city = (CFG.endereco || "").match(/([A-Za-zÀ-ú ]+\/[A-Z]{2})/);
    $$("[data-hero-info]").forEach((el) => {
      const parts = [hours, city && city[1]].filter(Boolean);
      if (parts.length) el.textContent = parts.join(" · "); else el.hidden = true;
    });

    const info = $("[data-contact-info]");
    if (!info) return;
    const todo = CFG.mostrarPendencias ? '<span class="todo">[a preencher]</span>' : "";
    const rows = [];
    const row = (ic, label, value) => { if (value) rows.push(`<div class="contact__row">${icon(ic)}<div><dt>${label}</dt><dd>${value}</dd></div></div>`); };

    const waShown = CFG.whatsappExibicao || formatPhone(waNumber);
    row("i-whats", "WhatsApp e pedidos", waNumber ? `<a href="${waUrl("Olá! Vim pelo site da Via Filadélfia.")}" target="_blank" rel="noopener">${esc(waShown)}</a>` : todo);
    row("i-phone", "Telefone", CFG.telefone ? `<a href="tel:+55${esc(CFG.telefone.replace(/\D/g, ""))}">${esc(CFG.telefone)}</a>` : "");
    row("i-pin", "Endereço", CFG.endereco ? (CFG.mapsUrl ? `<a href="${esc(CFG.mapsUrl)}" target="_blank" rel="noopener">${esc(CFG.endereco)}</a>` : esc(CFG.endereco)) : todo);
    row("i-clock", "Horário de funcionamento", (CFG.horarios || []).length ? CFG.horarios.map((h) => `${esc(h.dias)} · ${esc(h.horas)}`).join("<br>") : todo);
    row("i-insta", "Instagram", CFG.instagram ? `<a href="${esc(CFG.instagram)}" target="_blank" rel="noopener">${esc(CFG.instagramUsuario || "Siga-nos")}</a>` : todo);
    info.innerHTML = rows.join("");
    if (!rows.length) info.hidden = true;

    const foot = $("[data-footer-info]");
    if (foot) foot.innerHTML = [CFG.endereco && esc(CFG.endereco), hours && esc(hours), CFG.telefone && esc(CFG.telefone)].filter(Boolean).join("<br>");
  }

  function formatPhone(d) {
    const n = d.startsWith("55") ? d.slice(2) : d;
    if (n.length === 11) return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}`;
    if (n.length === 10) return `(${n.slice(0, 2)}) ${n.slice(2, 6)}-${n.slice(6)}`;
    return d;
  }

  /* =======================================================================
     LOADER / HEADER / NAV
     ======================================================================= */
  function initLoader() {
    let done = false;
    const finish = () => {
      if (done) return; done = true;
      document.body.classList.remove("is-loading");
      requestAnimationFrame(() => document.body.classList.add("is-ready"));
    };
    const heroImg = $(".hero__frame--main img");
    if (heroImg && !heroImg.complete) {
      heroImg.addEventListener("load", finish, { once: true });
      heroImg.addEventListener("error", finish, { once: true });
    } else setTimeout(finish, 250);
    setTimeout(finish, 1800);
  }

  function initHeader() {
    const header = $(".header");
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const burger = $(".burger");
    const mnav = $("#mobile-nav");
    const setMenu = (open) => {
      document.documentElement.classList.toggle("menu-open", open);
      document.body.classList.toggle("is-locked", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      mnav.setAttribute("aria-hidden", String(!open));
    };
    burger.addEventListener("click", () => setMenu(!document.documentElement.classList.contains("menu-open")));
    $$("a", mnav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    window.addEventListener("resize", () => { if (window.innerWidth > 1080) setMenu(false); });

    const links = $$(".nav__link");
    const sections = ["inicio", "restaurante", "pizzaria", "cardapio", "contato"].map((id) => document.getElementById(id)).filter(Boolean);
    const navIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${e.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => navIO.observe(s));
  }

  /* =======================================================================
     REVEAL + PARALLAX + GALERIA
     ======================================================================= */
  let revealIO = null;
  function initReveal() {
    const els = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
    revealIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); revealIO.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((e) => revealIO.observe(e));
  }

  function initParallax() {
    if (reduceMotion) return;
    const scrollEls = $$("[data-parallax]");
    const depthEls = $$("[data-depth]");
    const hero = $(".hero");
    let mx = 0, my = 0, ticking = false;
    const fine = window.matchMedia("(pointer: fine)").matches;

    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      scrollEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const offset = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.parallax);
        el.style.translate = `0 ${(-offset).toFixed(1)}px`;
      });
      const sy = window.scrollY;
      if (sy < vh * 1.2) {
        depthEls.forEach((el) => {
          const d = parseFloat(el.dataset.depth);
          el.style.translate = `${(mx * d * 220).toFixed(1)}px ${(my * d * 220 - sy * d * 2.2).toFixed(1)}px`;
        });
      }
    };
    const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    if (fine && hero) {
      hero.addEventListener("pointermove", (e) => {
        mx = e.clientX / window.innerWidth - 0.5;
        my = e.clientY / window.innerHeight - 0.5;
        request();
      });
    }
    update();
  }

  function initGallery() {
    $$("[data-track]").forEach((track) => {
      const step = () => { const item = track.firstElementChild; return item ? item.getBoundingClientRect().width + 20 : 300; };
      $$(`[data-scroll-track="${track.dataset.track}"]`).forEach((b) => b.addEventListener("click", () => track.scrollBy({ left: step() * Number(b.dataset.dir), behavior: "smooth" })));
      track.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); track.scrollBy({ left: step() * (e.key === "ArrowRight" ? 1 : -1), behavior: "smooth" }); }
      });
    });
  }

  /* =======================================================================
     CARDÁPIO
     ======================================================================= */
  const sizesOf = (p) => p.tamanhos || [];
  const isOrderable = (p) => !p.pendente && !p.soInfo && (typeof p.preco === "number" || sizesOf(p).length > 0);
  const basePrice = (p) => (sizesOf(p).length ? Math.min(...sizesOf(p).map((t) => t.preco)) : p.preco);
  const isSimple = (p) => sizesOf(p).length <= 1 && !(p.opcoes || []).length;
  const optPrice = (o, sizeName) => (o.precos ? (o.precos[sizeName] ?? Math.min(...Object.values(o.precos))) : (o.preco || 0));

  const SHORT = { Pequeno: "P", "Médio": "M", Grande: "G" };
  function priceBlock(p) {
    const sizes = sizesOf(p);
    if (p.pendente) return { top: `<a class="line-item__consult" href="${waUrl(`Olá! Qual o valor de: ${p.nome}?`)}" target="_blank" rel="noopener">Consultar</a>`, sizes: "" };
    if (sizes.length > 1) {
      return {
        top: "",
        sizes: `<div class="sizes">${sizes.map((t) => {
          const short = SHORT[t.nome];
          return `<span class="sz${short ? " has-short" : ""}"><i><span class="sz__f">${esc(t.nome)}</span>${short ? `<span class="sz__s" title="${esc(t.nome)}">${short}</span>` : ""}</i>${money(t.preco)}</span>`;
        }).join("")}</div>`,
      };
    }
    return { top: `<span class="line-item__dots" aria-hidden="true"></span><span class="line-item__price">${money(basePrice(p))}</span>`, sizes: "" };
  }

  function lineItemHTML(p, { thumbs = true } = {}) {
    const orderable = isOrderable(p);
    const pb = priceBlock(p);
    const thumb = thumbs && p.imagem ? `<span class="line-item__thumb"><img src="${esc(small(p.imagem))}" alt="" loading="lazy" width="76" height="76"></span>` : "";
    const desc = [p.desc ? esc(p.desc) : "", p.info ? `<span class="line-item__info">${esc(p.info)}</span>` : ""].filter(Boolean).join(" ");
    const cls = ["line-item", thumb ? "line-item--photo" : "", orderable ? "is-orderable" : "line-item--info", pb.sizes ? "line-item--sizes" : ""].filter(Boolean).join(" ");
    return `
      <li class="${cls}" ${orderable ? `data-product="${esc(p.id)}"` : ""} data-search-text="${esc(norm([p.nome, p.desc, p.info, catName(p.categoria)].join(" ")))}">
        ${thumb}
        <div class="line-item__top">
          <span class="line-item__name">${esc(p.nome)}${p.destaque ? '<span class="tag">Destaque</span>' : ""}</span>
          ${pb.top}
        </div>
        ${desc ? `<p class="line-item__desc">${desc}</p>` : ""}
        ${pb.sizes}
        ${orderable ? `<span class="line-item__add"><button type="button" class="add-btn" data-add="${esc(p.id)}" aria-label="Adicionar ${esc(p.nome)} ao pedido">${icon("i-plus")}</button></span>` : ""}
      </li>`;
  }

  const ICONS = {
    petiscos: "c-board", pasteizinhos: "c-pastel", saladas: "c-leaf", files: "c-steak", aves: "c-chicken",
    panelinhas: "c-pot", risotos: "c-bowl", "frutos-do-mar": "c-shrimp", peixes: "c-fish", "carnes-chapa": "c-grill",
    espetinhos: "c-skewer", lasanha: "c-pasta", espaguete: "c-pasta", caldos: "c-soup", infantil: "c-kid",
    guarnicoes: "c-bowl", hamburguer: "c-burger", "pizzas-salgadas": "c-pizza", "pizzas-doces": "c-pizza",
    bordas: "c-cheese", acrescimos: "c-cheese", sobremesas: "c-icecream", "soft-drinks": "c-bottle",
    sucos: "c-juice", "sucos-mix": "c-juice", "coqueteis-sem-alcool": "c-cocktail", cervejas: "c-beer",
    destilados: "c-shot", digestivos: "c-wine", whisky: "c-whisky", caipifrutas: "c-lime",
    "caipis-gourmet": "c-lime", coqueteis: "c-cocktail",
  };
  const GROUP_ICONS = { restaurante: "c-pot", pizzaria: "c-pizza", sobremesas: "c-icecream", bebidas: "c-cocktail" };
  const catIcon = (id) => ICONS[id] || "c-bowl";

  let activeGroup = GROUPS[0] ? GROUPS[0].id : "";

  function renderMenu() {
    const root = $("[data-menu]");
    const tabs = $("[data-tabs]");
    const chips = $("[data-chips]");
    if (!root || !tabs || !chips) return;

    tabs.innerHTML = GROUPS.map((g) => {
      const n = PRODUCTS.filter((p) => p.grupo === g.id && !p.soInfo).length;
      return `<button type="button" class="tab" role="tab" data-tab="${esc(g.id)}" aria-selected="false">${esc(g.nome)}<small>${n}</small></button>`;
    }).join("");

    chips.innerHTML = CATS.map((c) => `<button type="button" class="chip" data-chip="${esc(c.id)}" data-chip-group="${esc(c.grupo)}">${esc(c.nome)}</button>`).join("");

    root.innerHTML = GROUPS.map((g, gi) => {
      const cats = CATS.filter((c) => c.grupo === g.id);
      return `
        <div class="menu-group" data-group="${esc(g.id)}" role="tabpanel">
          <header class="group-head${g.imagem ? " group-head--photo" : " group-head--pattern"}">
            ${g.imagem ? `<img class="group-head__bg" src="${esc(g.imagem)}" alt="" loading="lazy">` : `<svg class="group-head__deco" aria-hidden="true"><use href="#${g.id === "bebidas" ? "deco-basil" : "deco-wheat"}"/></svg>`}
            <span class="group-head__icon">${icon(GROUP_ICONS[g.id] || "c-bowl")}</span>
            <div class="group-head__copy">
              <span class="group-head__n">${String(gi + 1).padStart(2, "0")} · ${cats.length} ${cats.length === 1 ? "categoria" : "categorias"}</span>
              <h3 class="group-head__title">${esc(g.nome)}</h3>
              ${g.frase ? `<p class="group-head__frase">${esc(g.frase)}</p>` : ""}
            </div>
          </header>
          ${cats.map((c) => {
            const items = PRODUCTS.filter((p) => p.categoria === c.id);
            return `
              <section class="menu-cat" id="cat-${esc(c.id)}" data-cat="${esc(c.id)}" aria-labelledby="ct-${esc(c.id)}">
                <header class="cat-head">
                  ${c.imagem ? `<span class="cat-head__img"><img src="${esc(c.imagem)}" alt="" loading="lazy"><i>${icon(catIcon(c.id))}</i></span>` : `<span class="cat-head__icon">${icon(catIcon(c.id))}</span>`}
                  <div>
                    <h4 class="cat-head__title" id="ct-${esc(c.id)}">${esc(c.nome)}</h4>
                    ${c.nota ? `<p class="cat-head__nota">${esc(c.nota)}</p>` : ""}
                  </div>
                  <span class="cat-head__count">${items.length} ${items.length === 1 ? "item" : "itens"}</span>
                </header>
                ${items.length ? `<ul class="menu-list">${items.map((p) => lineItemHTML(p)).join("")}</ul>` : `<p class="empty-cat">Itens em atualização. <a href="${waUrl(`Olá! Quais são as opções de ${c.nome}?`)}" target="_blank" rel="noopener">Consulte pelo WhatsApp</a>.</p>`}
              </section>`;
          }).join("")}
        </div>`;
    }).join("");

    // quadro de destaques (seção restaurante)
    $$("[data-board]").forEach((ul) => {
      const limit = Number(ul.dataset.boardLimit) || 6;
      const items = PRODUCTS.filter((p) => p.categoria === ul.dataset.board && isOrderable(p)).slice(0, limit);
      ul.innerHTML = items.map((p) => lineItemHTML(p, { thumbs: false })).join("");
    });

    renderFeatured();
    $$("[data-count-restaurante]").forEach((el) => (el.textContent = PRODUCTS.filter((p) => p.grupo === "restaurante" && isOrderable(p)).length));

    const stats = $("[data-pizza-stats]");
    if (stats) {
      const n = (id) => PRODUCTS.filter((p) => p.categoria === id).length;
      const sizes = new Set(PRODUCTS.filter((p) => p.grupo === "pizzaria" && !p.soInfo).flatMap((p) => sizesOf(p).map((t) => t.nome)));
      stats.innerHTML = [[n("pizzas-salgadas"), "sabores salgados"], [n("pizzas-doces"), "sabores doces"], [sizes.size, "tamanhos"], [n("bordas"), "bordas recheadas"]]
        .filter(([v]) => v > 0).map(([v, l]) => `<li><b>${v}</b><span>${l}</span></li>`).join("");
    }

    initMenuNav();
    initSearch();
  }

  function renderFeatured() {
    const track = $("[data-featured]");
    if (!track) return;
    const cards = PRODUCTS.filter((p) => p.imagem && isOrderable(p)).map((p) => {
      const price = sizesOf(p).length > 1 ? `<small>a partir de</small>${money(basePrice(p))}` : money(basePrice(p));
      return `
        <article class="fcard" data-product="${esc(p.id)}">
          <figure class="fcard__img"><img src="${esc(small(p.imagem))}" alt="${esc(p.nome)}" loading="lazy"></figure>
          <div class="fcard__body">
            <span class="fcard__cat">${icon(catIcon(p.categoria))}${esc(catName(p.categoria))}</span>
            <h3 class="fcard__name">${esc(p.nome)}</h3>
            ${p.desc ? `<p class="fcard__desc">${esc(p.desc)}</p>` : ""}
            <div class="fcard__foot">
              <span class="fcard__price">${price}</span>
              <button type="button" class="add-btn add-btn--lg" data-add="${esc(p.id)}" aria-label="Adicionar ${esc(p.nome)} ao pedido">${icon("i-plus")}</button>
            </div>
          </div>
        </article>`;
    });
    // cartões de categoria (foto ilustra a categoria, não um item específico)
    const catCard = (id, img, label) => {
      const c = catById.get(id);
      const items = PRODUCTS.filter((p) => p.categoria === id && isOrderable(p));
      if (!c || !items.length) return "";
      return `
        <a class="fcard fcard--cat" href="#cardapio" data-goto-cat="${esc(id)}">
          <figure class="fcard__img"><img src="${esc(img)}" alt="${esc(c.nome)}" loading="lazy"></figure>
          <div class="fcard__body">
            <span class="fcard__cat">${icon(catIcon(id))}${esc(label)}</span>
            <h3 class="fcard__name">${esc(c.nome)}</h3>
            <p class="fcard__desc">${items.length} opções${c.nota ? ` · ${esc(c.nota)}` : ""}</p>
            <div class="fcard__foot">
              <span class="fcard__price"><small>a partir de</small>${money(Math.min(...items.map(basePrice)))}</span>
              <span class="fcard__go">Ver opções ${icon("i-arrow")}</span>
            </div>
          </div>
        </a>`;
    };
    cards.splice(1, 0, catCard("panelinhas", "assets/img/prato-panela-sm.webp", "Restaurante"));
    cards.splice(4, 0, catCard("pizzas-salgadas", "assets/img/pizza-banana-sm.webp", "Pizzaria"));
    track.innerHTML = cards.filter(Boolean).join("");
  }

  function setGroup(id, { scroll = false } = {}) {
    if (!GROUPS.some((g) => g.id === id)) return;
    activeGroup = id;
    $$("[data-tab]").forEach((t) => { const on = t.dataset.tab === id; t.classList.toggle("is-active", on); t.setAttribute("aria-selected", String(on)); });
    $$("[data-group]").forEach((g) => g.classList.toggle("is-active", g.dataset.group === id));
    $$("[data-chip]").forEach((c) => (c.hidden = c.dataset.chipGroup !== id));
    const chips = $("[data-chips]");
    if (chips) chips.scrollLeft = 0;
    $$(`[data-group="${id}"] .reveal`).forEach((r) => r.classList.add("is-in"));
    if (scroll) requestAnimationFrame(() => scrollToEl($(`[data-group="${id}"]`)));
    syncChip();
  }

  function menuOffset() {
    const bar = $("[data-menu-bar]");
    return ($(".header").offsetHeight || 70) + (bar ? bar.offsetHeight : 0) + 18;
  }
  function scrollToEl(el) {
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - menuOffset();
    window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
  }

  function scrollToCat(id) {
    const cat = catById.get(id);
    if (!cat) return;
    clearSearch();
    if (cat.grupo !== activeGroup) setGroup(cat.grupo);
    requestAnimationFrame(() => { scrollToEl(document.getElementById(`cat-${id}`)); setActiveChip(id); });
  }

  let currentChip = null;
  function setActiveChip(id) {
    currentChip = id;
    $$("[data-chip]").forEach((c) => {
      const on = c.dataset.chip === id;
      c.classList.toggle("is-active", on);
      if (on && !c.hidden) {
        const wrap = c.parentElement;
        wrap.scrollTo({ left: c.offsetLeft - wrap.clientWidth / 2 + c.clientWidth / 2, behavior: "smooth" });
      }
    });
  }

  function syncChip() {
    const cats = $$(`[data-group="${activeGroup}"] [data-cat]`).filter((s) => !s.classList.contains("is-filtered-out"));
    if (!cats.length) return;
    const line = menuOffset() + 40;
    let active = cats[0];
    cats.forEach((s) => { if (s.getBoundingClientRect().top < line) active = s; });
    if (active.dataset.cat !== currentChip) setActiveChip(active.dataset.cat);
  }

  function initMenuNav() {
    $$("[data-tab]").forEach((t) => t.addEventListener("click", () => { clearSearch(); setGroup(t.dataset.tab, { scroll: true }); }));
    $$("[data-chip]").forEach((c) => c.addEventListener("click", () => scrollToCat(c.dataset.chip)));
    $$("[data-goto-cat]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); scrollToCat(a.dataset.gotoCat); }));
    $$("[data-goto-group]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); clearSearch(); setGroup(a.dataset.gotoGroup, { scroll: true }); }));

    let raf = 0;
    const bar = $("[data-menu-bar]");
    const onScroll = () => {
      raf = 0;
      syncChip();
      const headerH = $(".header").offsetHeight;
      bar.classList.toggle("is-stuck", bar.getBoundingClientRect().top <= headerH + 1 && $("#cardapio").getBoundingClientRect().bottom > headerH + 160);
    };
    window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(onScroll); }, { passive: true });

    setGroup(activeGroup);
    onScroll();

    // link direto: #cardapio-pizzas-salgadas ou #cardapio-bebidas
    const m = location.hash.match(/^#cardapio-([\w-]+)/);
    if (m) setTimeout(() => (catById.has(m[1]) ? scrollToCat(m[1]) : GROUPS.some((g) => g.id === m[1]) && setGroup(m[1], { scroll: true })), 600);
  }

  function clearSearch() {
    const input = $("[data-search]");
    if (input && input.value) { input.value = ""; applySearch(""); }
  }

  function applySearch(raw) {
    const q = norm(raw.trim());
    const menu = $("[data-menu]");
    menu.classList.toggle("is-searching", !!q);
    $("[data-menu-bar]").classList.toggle("is-searching", !!q);
    let total = 0;
    $$("[data-cat]").forEach((sec) => {
      let visible = 0;
      $$(".menu-list .line-item", sec).forEach((li) => {
        const ok = !q || q.split(/\s+/).every((w) => li.dataset.searchText.includes(w));
        li.hidden = !ok;
        if (ok) visible++;
      });
      sec.classList.toggle("is-filtered-out", !!q && visible === 0);
      total += visible;
    });
    $$("[data-group]").forEach((g) => g.classList.toggle("has-results", !!q && $$("[data-cat]:not(.is-filtered-out)", g).length > 0));
    $("[data-menu-empty]").hidden = !q || total > 0;
    const count = $("[data-search-count]");
    if (count) count.textContent = q ? `${total} ${total === 1 ? "resultado" : "resultados"}` : "";
  }

  function initSearch() {
    const input = $("[data-search]");
    if (!input) return;
    let t;
    input.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => applySearch(input.value), 120); });
    input.addEventListener("keydown", (e) => { if (e.key === "Escape") { input.value = ""; applySearch(""); } });
  }

  /* =======================================================================
     MODAL DO PRODUTO
     ======================================================================= */
  const sheet = $("[data-product-sheet]");
  let lastFocus = null;

  function openSheet(p) {
    if (!p || !isOrderable(p)) return;
    const sizes = sizesOf(p);
    const groups = p.opcoes || [];
    const isPizza = p.grupo === "pizzaria";
    const content = $("[data-product-content]");
    content.className = `ps${p.imagem ? "" : " ps--noimg"}`;
    content.innerHTML = `
      ${p.imagem ? `<div class="ps__img"><img src="${esc(p.imagem)}" alt="${esc(p.nome)}"></div>` : ""}
      <form class="ps__body" data-ps-form>
        <span class="ps__cat">${esc(catName(p.categoria))}</span>
        <h3 class="ps__title" id="ps-title">${esc(p.nome)}</h3>
        ${p.desc ? `<p class="ps__desc">${esc(p.desc)}</p>` : ""}
        ${p.info ? `<span class="ps__info">${esc(p.info)}</span>` : ""}
        ${sizes.length > 1 ? `<fieldset class="ps__group"><legend>Tamanho</legend>${sizes.map((t, i) => `
          <label class="opt"><input type="radio" name="tamanho" value="${i}" ${i === 0 ? "checked" : ""}><span class="opt__mark"></span><span class="opt__name">${esc(t.nome)}</span><span class="opt__price">${money(t.preco)}</span></label>`).join("")}</fieldset>`
          : `<p class="ps__price">${money(basePrice(p))}</p>`}
        ${groups.map((g, gi) => g.max === 1 ? `
          <fieldset class="ps__group"><legend>${esc(g.nome)}</legend>
            <label class="opt"><input type="radio" name="g${gi}" value="" checked><span class="opt__mark"></span><span class="opt__name">${esc(g.nenhum || "Nenhum")}</span><span class="opt__price"></span></label>
            ${g.itens.map((o, oi) => `<label class="opt"><input type="radio" name="g${gi}" value="${oi}"><span class="opt__mark"></span><span class="opt__name">${esc(o.nome)}</span><span class="opt__price" data-opt="${gi}-${oi}"></span></label>`).join("")}
          </fieldset>` : `
          <fieldset class="ps__group"><legend>${esc(g.nome)} <small>opcional</small></legend>
            ${g.itens.map((o, oi) => `<label class="opt opt--check"><input type="checkbox" name="g${gi}" value="${oi}"><span class="opt__mark"></span><span class="opt__name">${esc(o.nome)}</span><span class="opt__price" data-opt="${gi}-${oi}"></span></label>`).join("")}
          </fieldset>`).join("")}
        <label class="field"><span>Observação</span><textarea name="obs" rows="2" placeholder="${isPizza ? "Ex.: meio a meio, sem cebola…" : "Ex.: sem cebola, ponto da carne…"}"></textarea></label>
        <div class="ps__foot">
          <div class="qty"><button type="button" data-q="-1" aria-label="Diminuir">${icon("i-minus")}</button><output name="qty">1</output><button type="button" data-q="1" aria-label="Aumentar">${icon("i-plus")}</button></div>
          <button type="submit" class="btn btn--wine">Adicionar · <span data-ps-total></span></button>
        </div>
      </form>`;

    const form = $("[data-ps-form]", content);
    let qty = 1;
    const read = () => {
      const si = sizes.length > 1 ? Number((form.querySelector("[name=tamanho]:checked") || {}).value || 0) : 0;
      const size = sizes.length ? sizes[si] : null;
      const sizeName = size ? size.nome : "";
      const chosen = [];
      groups.forEach((g, gi) => {
        $$(`[name=g${gi}]:checked`, form).forEach((inp) => {
          if (inp.value === "") return;
          const o = g.itens[Number(inp.value)];
          chosen.push({ nome: g.max === 1 ? `${g.nome}: ${o.nome}` : o.nome, preco: optPrice(o, sizeName) });
        });
      });
      const unit = (size ? size.preco : p.preco) + chosen.reduce((s, a) => s + a.preco, 0);
      return { size, sizeName, chosen, unit, obs: form.obs.value.trim() };
    };
    const refresh = () => {
      const r = read();
      groups.forEach((g, gi) => g.itens.forEach((o, oi) => {
        const el = $(`[data-opt="${gi}-${oi}"]`, form);
        if (el) el.textContent = `+ ${money(optPrice(o, r.sizeName))}`;
      }));
      $("[data-ps-total]", form).textContent = money(r.unit * qty);
      form.qty.value = qty;
    };
    form.addEventListener("change", refresh);
    $$("[data-q]", form).forEach((b) => b.addEventListener("click", () => { qty = Math.max(1, Math.min(99, qty + Number(b.dataset.q))); refresh(); }));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const r = read();
      Cart.add(p, { tamanho: r.size && sizes.length > 1 ? r.size.nome : (r.size ? r.size.nome : ""), adicionais: r.chosen, obs: r.obs, unit: r.unit, qty });
      closeSheet();
    });
    refresh();

    lastFocus = document.activeElement;
    sheet.classList.add("is-open");
    sheet.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    $(".ps", sheet).scrollTop = 0;
    $(".ps__body", sheet).scrollTop = 0;
    setTimeout(() => $(".sheet__close", sheet).focus({ preventScroll: true }), 50);
  }

  function closeSheet() {
    sheet.classList.remove("is-open");
    sheet.setAttribute("aria-hidden", "true");
    if (!drawer.classList.contains("is-open")) document.body.classList.remove("is-locked");
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$("[data-close-sheet]").forEach((b) => b.addEventListener("click", closeSheet));

  /* =======================================================================
     PEDIDO (carrinho)
     ======================================================================= */
  const drawer = $("[data-cart-drawer]");

  const Cart = {
    lines: [],
    load() {
      try {
        const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        this.lines = Array.isArray(raw) ? raw.filter((l) => byId.has(l.id) && isOrderable(byId.get(l.id)) && l.qty > 0) : [];
      } catch { this.lines = []; }
    },
    save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.lines)); } catch { /* modo privado */ } },
    count() { return this.lines.reduce((s, l) => s + l.qty, 0); },
    total() { return this.lines.reduce((s, l) => s + l.unit * l.qty, 0); },
    add(p, opt = {}) {
      const tamanho = opt.tamanho || "";
      const adicionais = opt.adicionais || [];
      const obs = opt.obs || "";
      const unit = typeof opt.unit === "number" ? opt.unit : basePrice(p);
      const qty = opt.qty || 1;
      const key = [p.id, tamanho, adicionais.map((a) => a.nome).join("+"), obs].join("|");
      const found = this.lines.find((l) => l.key === key);
      if (found) found.qty = Math.min(99, found.qty + qty);
      else this.lines.push({ key, id: p.id, nome: p.nome, cat: catName(p.categoria), tamanho, adicionais, obs, unit, qty });
      this.save(); renderCart(true);
      toast(`<b>${esc(p.nome)}</b> adicionado ao pedido`);
    },
    setQty(key, q) {
      const l = this.lines.find((x) => x.key === key);
      if (!l) return;
      l.qty = Math.max(0, Math.min(99, q));
      if (!l.qty) this.lines = this.lines.filter((x) => x !== l);
      this.save(); renderCart();
    },
    clear() { this.lines = []; this.save(); renderCart(); },
  };

  function renderCart(bump = false) {
    const count = Cart.count();
    const total = money(Cart.total());
    $$("[data-cart-count]").forEach((el) => {
      el.textContent = count;
      if (bump) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
    });
    $$("[data-cart-total]").forEach((el) => (el.textContent = total));

    const bar = $("[data-cartbar]");
    bar.hidden = false;
    bar.classList.toggle("is-visible", count > 0);
    bar.setAttribute("aria-hidden", String(count === 0));
    bar.tabIndex = count ? 0 : -1;
    document.body.classList.toggle("has-cartbar", count > 0);

    $("[data-cart-list]").innerHTML = Cart.lines.map((l) => {
      const meta = [l.tamanho && esc(l.tamanho), ...l.adicionais.map((a) => `+ ${esc(a.nome)}`), l.obs && `Obs.: ${esc(l.obs)}`].filter(Boolean).join(" · ");
      return `
        <li class="cart-item">
          <div><div class="cart-item__name">${esc(l.nome)}</div>${meta ? `<div class="cart-item__meta">${meta}</div>` : ""}</div>
          <div class="cart-item__price">${money(l.unit * l.qty)}</div>
          <div class="cart-item__row">
            <div class="qty qty--sm">
              <button type="button" data-cq="-1" data-key="${esc(l.key)}" aria-label="Diminuir ${esc(l.nome)}">${icon(l.qty === 1 ? "i-trash" : "i-minus")}</button>
              <output>${l.qty}</output>
              <button type="button" data-cq="1" data-key="${esc(l.key)}" aria-label="Aumentar ${esc(l.nome)}">${icon("i-plus")}</button>
            </div>
            <span class="cart-item__meta">${money(l.unit)} cada</span>
          </div>
        </li>`;
    }).join("");

    const has = Cart.lines.length > 0;
    $("[data-cart-empty]").hidden = has;
    $("[data-cart-form]").hidden = !has;
    $("[data-cart-foot]").hidden = !has;
    $("[data-wa-note]").hidden = !!waNumber;
    document.dispatchEvent(new Event("vf:cart"));
  }

  function openCart() {
    lastFocus = document.activeElement;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    setTimeout(() => $(".sheet__close", drawer).focus({ preventScroll: true }), 50);
  }
  function closeCart() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }

  function buildMessage() {
    const form = $("[data-cart-form]");
    const nome = form.nome.value.trim();
    const tipo = (form.querySelector("[name=tipo]:checked") || {}).value || "";
    const endereco = form.endereco.value.trim();
    const obs = form.obs.value.trim();
    const lines = ["*Novo pedido — Via Filadélfia*", ""];
    Cart.lines.forEach((l) => {
      lines.push(`*${l.qty}x ${l.nome}*${l.tamanho ? ` (${l.tamanho})` : ""} — ${money(l.unit * l.qty)}`);
      l.adicionais.forEach((a) => lines.push(`   + ${a.nome} (${money(a.preco)})`));
      if (l.obs) lines.push(`   Obs.: ${l.obs}`);
    });
    lines.push("", `*Total: ${money(Cart.total())}*`, "");
    if (nome) lines.push(`Nome: ${nome}`);
    if (tipo) lines.push(`Pedido para: ${tipo}`);
    if (endereco && tipo !== "Retirada") lines.push(`Endereço: ${endereco}`);
    if (obs) lines.push(`Observações: ${obs}`);
    return lines.join("\n").trim();
  }

  function initCart() {
    Cart.load();
    renderCart();

    const form = $("[data-cart-form]");
    const addrField = $("[data-addr-field]");
    const syncTipo = () => { if (addrField) addrField.hidden = ((form.querySelector("[name=tipo]:checked") || {}).value || "") === "Retirada"; };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY + "-cliente") || "{}");
      ["nome", "endereco"].forEach((k) => { if (saved[k]) form[k].value = saved[k]; });
      if (saved.tipo) { const r = form.querySelector(`[name=tipo][value="${saved.tipo}"]`); if (r) r.checked = true; }
    } catch { /* ignore */ }
    syncTipo();
    form.addEventListener("change", syncTipo);
    form.addEventListener("input", () => {
      try {
        localStorage.setItem(STORAGE_KEY + "-cliente", JSON.stringify({ nome: form.nome.value, endereco: form.endereco.value, tipo: (form.querySelector("[name=tipo]:checked") || {}).value || "" }));
      } catch { /* ignore */ }
    });
    form.addEventListener("submit", (e) => e.preventDefault());

    document.addEventListener("click", (e) => {
      const add = e.target.closest("[data-add]");
      if (add) {
        e.stopPropagation();
        const p = byId.get(add.dataset.add);
        if (!p) return;
        if (isSimple(p)) {
          const size = sizesOf(p)[0];
          Cart.add(p, size ? { tamanho: size.nome, unit: size.preco } : {});
          add.classList.remove("is-added"); void add.offsetWidth; add.classList.add("is-added");
          setTimeout(() => add.classList.remove("is-added"), 900);
        } else openSheet(p);
        return;
      }
      const row = e.target.closest("[data-product]");
      if (row && !e.target.closest("a")) { openSheet(byId.get(row.dataset.product)); return; }

      const cq = e.target.closest("[data-cq]");
      if (cq) {
        const l = Cart.lines.find((x) => x.key === cq.dataset.key);
        if (l) Cart.setQty(l.key, l.qty + Number(cq.dataset.cq));
        return;
      }
      if (e.target.closest("[data-open-cart]")) { openCart(); return; }
      if (e.target.closest("[data-close-cart]")) { closeCart(); return; }
    });

    // limpar: pede um segundo toque para confirmar (sem diálogos nativos)
    const clearBtn = $("[data-clear-cart]");
    const clearLabel = clearBtn.innerHTML;
    let clearTimer;
    clearBtn.addEventListener("click", () => {
      if (clearBtn.dataset.armed) {
        clearTimeout(clearTimer); delete clearBtn.dataset.armed; clearBtn.innerHTML = clearLabel;
        Cart.clear(); return;
      }
      clearBtn.dataset.armed = "1";
      clearBtn.innerHTML = `${icon("i-trash")}Toque novamente para limpar`;
      clearTimer = setTimeout(() => { delete clearBtn.dataset.armed; clearBtn.innerHTML = clearLabel; }, 3000);
    });

    // finalizar: link real (funciona mesmo onde window.open é bloqueado)
    const checkout = $("[data-checkout]");
    const syncCheckout = () => { checkout.href = waUrl(buildMessage()); };
    checkout.addEventListener("pointerdown", syncCheckout);
    checkout.addEventListener("focus", syncCheckout);
    checkout.addEventListener("click", (e) => { if (!Cart.lines.length) { e.preventDefault(); return; } syncCheckout(); });
    form.addEventListener("input", syncCheckout);
    form.addEventListener("change", syncCheckout);
    document.addEventListener("vf:cart", syncCheckout);
    syncCheckout();

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (sheet.classList.contains("is-open")) closeSheet();
      else if (drawer.classList.contains("is-open")) closeCart();
      else if (document.documentElement.classList.contains("menu-open")) $(".burger").click();
    });
  }

  /* ---------------- Toast ---------------- */
  let toastTimer;
  function toast(html) {
    const t = $("[data-toast]");
    t.innerHTML = html;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-visible"), 2200);
  }

  /* =======================================================================
     INIT
     ======================================================================= */
  initLoader();
  applyConfig();
  initHeader();
  renderMenu();
  initCart();
  initReveal();
  initParallax();
  initGallery();

  window.VF = { Cart, buildMessage, openCart, setGroup, scrollToCat, PRODUCTS };
})();
