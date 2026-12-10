/* =========================================================================
   VERSÃO DE DEMONSTRAÇÃO — só entra no pacote gerado por demo/build.py
   Nenhuma mensagem é enviada: o botão de finalizar mostra uma prévia
   de como o pedido chega ao WhatsApp do restaurante.
   ========================================================================= */
(() => {
  "use strict";

  const bar = document.createElement("div");
  bar.className = "demo-bar";
  bar.setAttribute("role", "note");
  bar.innerHTML = "<b>Demonstração</b><span>Proposta de site · Via Filadélfia · versão não oficial</span>";
  document.body.appendChild(bar);

  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  // *negrito* do WhatsApp
  const waFormat = (s) => esc(s).replace(/\*([^*\n]+)\*/g, "<b>$1</b>");

  const modal = document.createElement("div");
  modal.className = "demo-wa";
  modal.hidden = true;
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Prévia do pedido no WhatsApp");
  modal.innerHTML = `
    <div class="demo-wa__box">
      <div class="demo-wa__head">
        <img src="assets/img/logo.png" alt="">
        <div><strong>Via Filadélfia</strong><small>WhatsApp do restaurante</small></div>
        <button type="button" data-demo-close aria-label="Fechar"><svg><use href="#i-close"/></svg></button>
      </div>
      <div class="demo-wa__chat"><div class="demo-wa__bubble" data-demo-msg></div></div>
      <p class="demo-wa__note" data-demo-note></p>
    </div>`;
  document.body.appendChild(modal);

  const open = (msg, note) => {
    const time = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    modal.querySelector("[data-demo-msg]").innerHTML = `${waFormat(msg)}<time>${time}</time>`;
    modal.querySelector("[data-demo-note]").textContent = note;
    modal.hidden = false;
    modal.querySelector("[data-demo-close]").focus();
  };
  const close = () => { modal.hidden = true; };
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest("[data-demo-close]")) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) { e.stopImmediatePropagation(); close(); } }, true);

  // intercepta qualquer link para o WhatsApp antes do site
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href*="wa.me"], [data-checkout]');
    if (!a) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const VF = window.VF;
    if (a.matches("[data-checkout]")) {
      if (!VF || !VF.Cart.lines.length) return;
      open(VF.buildMessage(), "Na versão oficial, esta mensagem é enviada pronta para o WhatsApp do restaurante, com itens, adicionais e total já calculados.");
      return;
    }
    let text = "Olá! Vim pelo site da Via Filadélfia.";
    try { text = new URL(a.href).searchParams.get("text") || text; } catch (_) {}
    open(text, "Na versão oficial, este botão abre o WhatsApp do restaurante com esta mensagem já escrita.");
  }, true);
})();
