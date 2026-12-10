/* =========================================================================
   PROTEÇÃO DA DEMONSTRAÇÃO — entra só no pacote protegido (demo/build.py)
   - expira na data definida no build
   - não roda se a página for salva e aberta do computador (file://)
   - bloqueia clique direito, seleção, cópia, arrastar imagens, salvar,
     imprimir e atalhos das ferramentas de desenvolvedor
   ========================================================================= */
(() => {
  "use strict";
  const EXPIRA = "__EXPIRA__"; // AAAA-MM-DD, trocado no build

  const block = (title, text) => {
    document.documentElement.innerHTML = "";
    const s = document.createElement("style");
    s.textContent = "html,body{margin:0;height:100%;background:#0f0507;color:#f4ebdd;font-family:Georgia,serif;display:grid;place-items:center;text-align:center}div{padding:24px;max-width:420px}h1{font-weight:400;font-size:28px;color:#e3c995;margin:0 0 12px}p{font-family:Arial,sans-serif;font-size:15px;line-height:1.6;opacity:.75;margin:0}";
    const d = document.createElement("div");
    d.innerHTML = `<h1>${title}</h1><p>${text}</p>`;
    document.head.appendChild(s);
    document.body.appendChild(d);
    throw new Error("demo");
  };

  if (location.protocol === "file:") block("Demonstração indisponível", "Esta demonstração só pode ser vista pelo link enviado.");
  if (new Date() > new Date(EXPIRA + "T23:59:59-03:00")) block("Demonstração encerrada", "O prazo desta demonstração terminou. Peça um novo link a quem te enviou.");

  const editable = (el) => el && el.closest && el.closest("input, textarea");
  const stop = (e) => { if (!editable(e.target)) e.preventDefault(); };

  ["contextmenu", "copy", "cut", "dragstart", "selectstart"].forEach((t) => document.addEventListener(t, stop, true));

  document.addEventListener("keydown", (e) => {
    const k = (e.key || "").toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    if (k === "f12" ||
        (mod && ["s", "u", "p"].includes(k)) ||
        (mod && e.shiftKey && ["i", "j", "c", "k"].includes(k)) ||
        (e.metaKey && e.altKey && ["i", "j", "c", "u"].includes(k)) ||
        (mod && ["c", "a", "x"].includes(k) && !editable(e.target))) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  const css = document.createElement("style");
  css.textContent =
    "body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}" +
    "input,textarea{-webkit-user-select:text;user-select:text}" +
    "img{-webkit-user-drag:none;user-drag:none;pointer-events:none}" +
    "@media print{body{display:none!important}}";
  document.head.appendChild(css);
})();
