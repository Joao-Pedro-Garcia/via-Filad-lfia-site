/* =========================================================================
   VIA FILADÉLFIA — Interações, cardápio e pedidos
   Sem dependências. Dados em assets/js/menu-data.js
   ========================================================================= */
(() => {
  "use strict";

  const CFG = window.VF_CONFIG || {};
  const CATS = window.VF_CATEGORIAS || [];
  const PRODUCTS = (window.VF_PRODUTOS || []).filter((p) => p && p.id && p.categoria);
  const byId = new Map(PRODUCTS.map((p) => [p.id, p]));
  const STORAGE_KEY = "vf-pedido-v1";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  const money = (v) => brl.format(Number(v) || 0);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
  const catName = (id) => (CATS.find((c) => c.id === id) || {}).nome || "";

  /* ---------------- WhatsApp ---------------- */
  const waNumber = String(CFG.whatsapp || "").replace(/\D/g, "");
  const waUrl = (text) => {
    const base = waNumber ? `https://wa.me/${waNumber}` : "https://wa.me/";
    return text ? `${base}?text=${encodeURIComponent(text)}` : base;
  };
  if (!waNumber) console.warn("[Via Filadélfia] Configure VF_CONFIG.whatsapp em assets/js/menu-data.js");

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
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

    const info = $("[data-contact-info]");
    if (!info) return;
    const todo = CFG.mostrarPendencias ? '<span class="todo">[a preencher]</span>' : null;
    const rows = [];
    const row = (ic, label, value) => { if (value) rows.push(`<div class="contact__row">${icon(ic)}<div><dt>${label}</dt><dd>${value}</dd></div></div>`); };

    row("i-whats", "WhatsApp", waNumber ? `<a href="${waUrl("Olá! Vim pelo site da Via Filadélfia.")}" target="_blank" rel="noopener">${esc(formatPhone(waNumber))}</a>` : todo);
    if (CFG.telefone) row("i-whats", "Telefone", `<a href="tel:${esc(CFG.telefone.replace(/\D/g, ""))}">${esc(CFG.telefone)}</a>`);
    row("i-pin", "Endereço", CFG.endereco ? (CFG.mapsUrl ? `<a href="${esc(CFG.mapsUrl)}" target="_blank" rel="noopener">${esc(CFG.endereco)}</a>` : esc(CFG.endereco)) : todo);
    row("i-clock", "Horário de funcionamento", (CFG.horarios || []).length ? CFG.horarios.map((h) => `${esc(h.dias)} · ${esc(h.horas)}`).join("<br>") : todo);
    row("i-insta", "Instagram", CFG.instagram ? `<a href="${esc(CFG.instagram)}" target="_blank" rel="noopener">${esc(CFG.instagramUsuario || "Siga-nos")}</a>` : todo);
    info.innerHTML = rows.join("");
    if (!rows.length) info.hidden = true;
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
    setTimeout(finish, 1800); // nunca segura o usuário
  }

  function initHeader() {
    const header = $(".header");
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // menu mobile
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

    // link ativo
    const links = $$(".nav__link");
    const sections = ["inicio", "restaurante", "pizzaria", "cardapio", "contato"].map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${e.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => io.observe(s));
  }

  /* =======================================================================
     REVEAL + PARALLAX
     ======================================================================= */
  function initReveal() {
    const els = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((e) => io.observe(e));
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
    const track = $(".gallery__track");
    if (!track) return;
    $$("[data-gallery]").forEach((b) => b.addEventListener("click", () => {
      const item = $(".gallery__item", track);
      const step = item ? item.getBoundingClientRect().width + 20 : 300;
      track.scrollBy({ left: step * Number(b.dataset.gallery), behavior: "smooth" });
    }));
  }

  /* =======================================================================
     CARDÁPIO
     ======================================================================= */
  const isOrderable = (p) => !p.pendente && (typeof p.preco === "number" || (p.tamanhos || []).length);
  const basePrice = (p) => (p.tamanhos && p.tamanhos.length ? Math.min(...p.tamanhos.map((t) => t.preco)) : p.preco);
  const priceLabel = (p) => (p.tamanhos && p.tamanhos.length > 1 ? `a partir de ${money(basePrice(p))}` : money(basePrice(p)));
  const isSimple = (p) => !(p.tamanhos && p.tamanhos.length > 1) && !(p.adicionais && p.adicionais.length);

  function lineItemHTML(p) {
    const thumb = p.imagem ? `<span class="line-item__thumb"><img src="${esc(p.imagem.replace(/\.webp$/, "-sm.webp"))}" alt="" loading="lazy" width="76" height="76"></span>` : "";
    const desc = [p.descricao ? esc(p.descricao) : "", p.info ? `<span class="line-item__info">${esc(p.info)}</span>` : ""].filter(Boolean).join(" ");
    return `
      <li class="line-item${p.imagem ? " line-item--photo" : ""}" data-product="${esc(p.id)}" data-search-text="${esc(norm([p.nome, p.descricao, p.info, catName(p.categoria)].join(" ")))}">
        ${thumb}
        <div class="line-item__top">
          <span class="line-item__name">${esc(p.nome)}${p.destaque ? '<span class="tag">Destaque</span>' : ""}</span>
          <span class="line-item__dots" aria-hidden="true"></span>
          <span class="line-item__price">${priceLabel(p)}</span>
        </div>
        ${desc ? `<p class="line-item__desc">${desc}</p>` : ""}
        <span class="line-item__add"><button type="button" class="add-btn" data-add="${esc(p.id)}" aria-label="Adicionar ${esc(p.nome)} ao pedido">${icon("i-plus")}</button></span>
      </li>`;
  }

  function pendingCardHTML(p) {
    const msg = `Olá! Vi no cardápio do site uma foto de: ${p.alt || "um item"}. Pode me informar o nome e o preço?`;
    return `
      <figure class="pcard" data-pending>
        <img src="${esc(p.imagem.replace(/\.webp$/, "-sm.webp"))}" alt="${esc(p.alt || "")}" loading="lazy" width="560" height="979">
        <figcaption class="pcard__body">
          <span class="pcard__note">${esc(p.alt || "")}</span>
          <a class="pcard__btn" href="${waUrl(msg)}" target="_blank" rel="noopener">${icon("i-whats")}Consultar</a>
        </figcaption>
      </figure>`;
  }

  function renderMenu() {
    const root = $("[data-menu]");
    const chips = $("[data-chips]");
    if (!root || !chips) return;

    chips.innerHTML = CATS.map((c, i) => `
      <button type="button" class="chip${c.imagem ? "" : " chip--noimg"}${i === 0 ? " is-active" : ""}" role="tab" data-chip="${esc(c.id)}" aria-selected="${i === 0}">
        ${c.imagem ? `<img src="${esc(c.imagem)}" alt="" width="36" height="36" loading="lazy">` : ""}${esc(c.nome)}
      </button>`).join("");

    root.innerHTML = CATS.map((c, i) => {
      const items = PRODUCTS.filter((p) => p.categoria === c.id);
      const orderable = items.filter(isOrderable);
      const pending = items.filter((p) => !isOrderable(p) && p.imagem);
      const n = String(i + 1).padStart(2, "0");
      let body = "";
      if (orderable.length) body += `<ul class="menu-list">${orderable.map(lineItemHTML).join("")}</ul>`;
      if (pending.length) {
        body += `<div class="pending" data-pending-block>
          <p class="pending__label">${orderable.length ? "Mais da nossa cozinha · " : ""}Consulte nome e valor pelo WhatsApp</p>
          <div class="pending__grid">${pending.map(pendingCardHTML).join("")}</div></div>`;
      }
      if (!orderable.length && !pending.length) {
        body = `<div class="empty-cat" data-pending-block>
          <strong>Itens em atualização</strong>
          Fale com a gente para conhecer as opções desta categoria.<br>
          <a class="btn btn--wine btn--sm" href="${waUrl(`Olá! Quais são as opções de ${c.nome.toLowerCase()}?`)}" target="_blank" rel="noopener">${icon("i-whats")}Consultar opções</a>
        </div>`;
      }
      return `
        <section class="menu-cat" id="cat-${esc(c.id)}" data-cat="${esc(c.id)}" aria-labelledby="cat-title-${esc(c.id)}">
          <header class="cat-sep reveal">
            <div class="cat-sep__img">${c.imagem ? `<img src="${esc(c.imagem)}" alt="" loading="lazy">` : icon("emblem")}</div>
            <div>
              <span class="cat-sep__n">${n} — Categoria</span>
              <h3 class="cat-sep__title" id="cat-title-${esc(c.id)}">${esc(c.nome)}</h3>
              ${c.frase ? `<p class="cat-sep__frase">${esc(c.frase)}</p>` : ""}
            </div>
            <span class="cat-sep__rule"></span>
          </header>
          ${body}
        </section>`;
    }).join("");

    // quadro de petiscos (seção restaurante)
    $$("[data-board]").forEach((ul) => {
      const items = PRODUCTS.filter((p) => p.categoria === ul.dataset.board && isOrderable(p));
      ul.innerHTML = items.map((p) => `
        <li class="line-item" data-product="${esc(p.id)}">
          <div class="line-item__top">
            <span class="line-item__name">${esc(p.nome)}</span>
            <span class="line-item__dots" aria-hidden="true"></span>
            <span class="line-item__price">${priceLabel(p)}</span>
          </div>
          ${p.descricao || p.info ? `<p class="line-item__desc">${esc(p.descricao || "")}${p.info ? `<span class="line-item__info">${esc(p.info)}</span>` : ""}</p>` : ""}
          <span class="line-item__add"><button type="button" class="add-btn" data-add="${esc(p.id)}" aria-label="Adicionar ${esc(p.nome)} ao pedido">${icon("i-plus")}</button></span>
        </li>`).join("");
    });

    initMenuNav();
    initSearch();
  }

  function scrollToCat(id) {
    const sec = document.getElementById(`cat-${id}`);
    if (!sec) return;
    const search = $("[data-search]");
    if (search && search.value) { search.value = ""; search.dispatchEvent(new Event("input")); }
    const bar = $("[data-menu-bar]");
    const offset = ($(".header").offsetHeight || 70) + (bar ? bar.offsetHeight : 0) + 12;
    const y = sec.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
    setActiveChip(id);
  }

  function setActiveChip(id) {
    $$("[data-chip]").forEach((c) => {
      const on = c.dataset.chip === id;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-selected", String(on));
      if (on) {
        const wrap = c.parentElement;
        wrap.scrollTo({ left: c.offsetLeft - wrap.clientWidth / 2 + c.clientWidth / 2, behavior: "smooth" });
      }
    });
  }

  function initMenuNav() {
    $$("[data-chip]").forEach((c) => c.addEventListener("click", () => scrollToCat(c.dataset.chip)));
    $$("[data-goto-cat]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); scrollToCat(a.dataset.gotoCat); }));

    // chip ativo = última categoria cujo topo já passou da linha de referência
    const cats = $$("[data-cat]");
    let current = null, raf = 0;
    const syncChip = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let active = cats[0];
      cats.forEach((s) => { if (!s.classList.contains("is-filtered-out") && s.getBoundingClientRect().top < line) active = s; });
      if (active && active.dataset.cat !== current) { current = active.dataset.cat; setActiveChip(current); }
    };
    window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(syncChip); }, { passive: true });
    syncChip();

    // barra fixa: detecta quando "gruda"
    const bar = $("[data-menu-bar]");
    const onScroll = () => {
      const top = bar.getBoundingClientRect().top;
      const headerH = $(".header").offsetHeight;
      bar.classList.toggle("is-stuck", top <= headerH + 1 && $("#cardapio").getBoundingClientRect().bottom > headerH + 120);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // deep link: #cardapio/pizzas
    const m = location.hash.match(/^#cardapio\/([\w-]+)/);
    if (m) setTimeout(() => scrollToCat(m[1]), 600);
  }

  function initSearch() {
    const input = $("[data-search]");
    if (!input) return;
    const empty = $("[data-menu-empty]");
    input.addEventListener("input", () => {
      const q = norm(input.value.trim());
      let any = false;
      $$("[data-cat]").forEach((sec) => {
        const items = $$(".menu-list .line-item", sec);
        let visible = 0;
        items.forEach((li) => {
          const ok = !q || li.dataset.searchText.includes(q);
          li.hidden = !ok;
          if (ok) visible++;
        });
        $$("[data-pending-block]", sec).forEach((b) => (b.hidden = !!q));
        const show = !q || visible > 0;
        sec.classList.toggle("is-filtered-out", !show);
        if (show) any = true;
      });
      empty.hidden = any;
      if (q) $$("[data-cat] .reveal").forEach((r) => r.classList.add("is-in"));
    });
  }

  /* =======================================================================
     MODAL DO PRODUTO
     ======================================================================= */
  const sheet = $("[data-product-sheet]");
  let lastFocus = null;

  function openSheet(p) {
    if (!p || !isOrderable(p)) return;
    const sizes = p.tamanhos || [];
    const adds = p.adicionais || [];
    const content = $("[data-product-content]");
    content.className = `ps${p.imagem ? "" : " ps--noimg"}`;
    content.innerHTML = `
      ${p.imagem ? `<div class="ps__img"><img src="${esc(p.imagem)}" alt="${esc(p.alt || p.nome)}"></div>` : ""}
      <form class="ps__body" data-ps-form>
        <span class="ps__cat">${esc(catName(p.categoria))}</span>
        <h3 class="ps__title" id="ps-title">${esc(p.nome)}</h3>
        ${p.descricao ? `<p class="ps__desc">${esc(p.descricao)}</p>` : ""}
        ${p.info ? `<span class="ps__info">${esc(p.info)}</span>` : ""}
        ${sizes.length > 1 ? "" : `<p class="ps__price">${money(basePrice(p))}</p>`}
        ${sizes.length > 1 ? `<fieldset class="ps__group"><legend>Tamanho</legend>${sizes.map((t, i) => `
          <label class="opt"><input type="radio" name="tamanho" value="${i}" ${i === 0 ? "checked" : ""}><span class="opt__mark"></span><span class="opt__name">${esc(t.nome)}</span><span class="opt__price">${money(t.preco)}</span></label>`).join("")}</fieldset>` : ""}
        ${adds.length ? `<fieldset class="ps__group"><legend>Adicionais</legend>${adds.map((a, i) => `
          <label class="opt opt--check"><input type="checkbox" name="adicional" value="${i}"><span class="opt__mark"></span><span class="opt__name">${esc(a.nome)}</span><span class="opt__price">+ ${money(a.preco)}</span></label>`).join("")}</fieldset>` : ""}
        <label class="field"><span>Observação</span><textarea name="obs" rows="2" placeholder="Ex.: sem cebola, bem passado…"></textarea></label>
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
      const chosen = $$("[name=adicional]:checked", form).map((i) => adds[Number(i.value)]);
      const unit = (size ? size.preco : p.preco) + chosen.reduce((s, a) => s + (a.preco || 0), 0);
      return { size, chosen, unit, obs: form.obs.value.trim() };
    };
    const refresh = () => { $("[data-ps-total]", form).textContent = money(read().unit * qty); form.qty.value = qty; };
    form.addEventListener("change", refresh);
    $$("[data-q]", form).forEach((b) => b.addEventListener("click", () => { qty = Math.max(1, Math.min(99, qty + Number(b.dataset.q))); refresh(); }));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const r = read();
      Cart.add(p, { tamanho: r.size ? r.size.nome : "", adicionais: r.chosen.map((a) => ({ nome: a.nome, preco: a.preco })), obs: r.obs, unit: r.unit, qty });
      closeSheet();
    });
    refresh();

    lastFocus = document.activeElement;
    sheet.classList.add("is-open");
    sheet.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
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
        // mantém apenas itens que ainda existem no cardápio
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
      else this.lines.push({ key, id: p.id, nome: p.nome, tamanho, adicionais, obs, unit, qty });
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

    const list = $("[data-cart-list]");
    list.innerHTML = Cart.lines.map((l) => {
      const meta = [l.tamanho && `Tamanho: ${esc(l.tamanho)}`, ...l.adicionais.map((a) => `+ ${esc(a.nome)}`), l.obs && `Obs.: ${esc(l.obs)}`].filter(Boolean).join(" · ");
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
    const endereco = form.endereco.value.trim();
    const obs = form.obs.value.trim();
    const lines = ["*Novo pedido — Via Filadélfia*", ""];
    Cart.lines.forEach((l) => {
      lines.push(`*${l.qty}x ${l.nome}* — ${money(l.unit * l.qty)}`);
      if (l.tamanho) lines.push(`   Tamanho: ${l.tamanho}`);
      l.adicionais.forEach((a) => lines.push(`   + ${a.nome} (${money(a.preco)})`));
      if (l.obs) lines.push(`   Obs.: ${l.obs}`);
    });
    lines.push("", `*Total: ${money(Cart.total())}*`, "");
    if (nome) lines.push(`Nome: ${nome}`);
    if (endereco) lines.push(`Endereço: ${endereco}`);
    if (obs) lines.push(`Observações: ${obs}`);
    return lines.join("\n").trim();
  }

  function initCart() {
    Cart.load();
    renderCart();

    // salva os dados do cliente entre visitas
    const form = $("[data-cart-form]");
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY + "-cliente") || "{}");
      ["nome", "endereco"].forEach((k) => { if (saved[k]) form[k].value = saved[k]; });
    } catch { /* ignore */ }
    form.addEventListener("input", () => {
      try { localStorage.setItem(STORAGE_KEY + "-cliente", JSON.stringify({ nome: form.nome.value, endereco: form.endereco.value })); } catch { /* ignore */ }
    });
    form.addEventListener("submit", (e) => e.preventDefault());

    document.addEventListener("click", (e) => {
      const add = e.target.closest("[data-add]");
      if (add) {
        e.stopPropagation();
        const p = byId.get(add.dataset.add);
        if (!p) return;
        if (isSimple(p)) {
          const size = (p.tamanhos || [])[0];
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
    document.addEventListener("vf:cart", syncCheckout);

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

  // expõe para depuração/testes
  window.VF = { Cart, buildMessage, openCart };
})();
