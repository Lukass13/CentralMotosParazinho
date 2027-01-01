/* Central Motos Parazinho · main.js */

/* =========================================================
   CONFIGURAÇÃO · edite aqui
   ========================================================= */
const CONFIG = {
  // Canal oficial de atendimento: WhatsApp, com DDI + DDD, só números.
  // Todos os botões de contato abrem o WhatsApp com mensagem pronta. Ao trocar o número,
  // troque também os links wa.me do index.html (usados quando o JavaScript não carrega).
  whatsapp: "5588981050754",
  instagram: "https://www.instagram.com/centralmotosparazinho/",
  instagramDM: "https://ig.me/m/centralmotosparazinho",
};

/* =========================================================
   Contact links (WhatsApp when configured, Instagram otherwise)
   ========================================================= */
const hasWA = /^\d{12,13}$/.test(CONFIG.whatsapp);
function contactHref(msg) {
  return hasWA
    ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`
    : CONFIG.instagramDM;
}
function wireCTA(el) {
  const msg = el.dataset.msg || "Olá, Central Motos! Vim pelo site.";
  el.href = contactHref(msg);
  el.target = "_blank";
  el.rel = "noopener";
  if (!hasWA) return;
  el.querySelectorAll("use").forEach((u) => { if (u.getAttribute("href") === "#i-ig") u.setAttribute("href", "#i-wa"); });
  const label = el.querySelector(".cta-label");
  if (!label || "custom" in label.dataset) return;
  label.textContent = "plain" in label.dataset ? "Mensagem pelo WhatsApp" : "Chamar no WhatsApp";
  if (el.classList.contains("float-cta")) el.setAttribute("aria-label", "Chamar a Central Motos no WhatsApp");
}

/* =========================================================
   Scroll reveal (once)
   ========================================================= */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); obs.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 })
  : null;

/* =========================================================
   Tagline: words light up one by one as they cross the trigger line
   ========================================================= */
function setupTagline() {
  const el = document.querySelector("[data-words]");
  if (!el) return;
  const html = el.innerHTML.split(/(<br\s*\/?>)/i);
  el.innerHTML = html.map((part) => /^<br/i.test(part) ? part :
    part.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ")
  ).join("");
  const words = [...el.querySelectorAll(".w")];
  // brand accent on the last two words
  words.slice(-2).forEach((w) => w.classList.add("red"));
  if (reduceMotion) { words.forEach((w) => w.classList.add("on")); return; }
  let ticking = false;
  const update = () => {
    ticking = false;
    const line = window.innerHeight * 0.62;
    words.forEach((w) => {
      const r = w.getBoundingClientRect();
      w.classList.toggle("on", r.top + r.height / 2 < line);
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

/* =========================================================
   Navigation: mobile menu + current section
   ========================================================= */
function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("menu-mobile");
  const items = [...menu.querySelectorAll(".menu-link, .btn")];
  const step = Math.min(60, 400 / items.length);
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
    items.forEach((a, idx) => { a.style.transitionDelay = open ? `${Math.round(idx * step)}ms` : "0ms"; a.tabIndex = open ? 0 : -1; });
  };
  items.forEach((a) => (a.tabIndex = -1));
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) { setOpen(false); toggle.focus(); } });

  // current section indicator
  const links = [...document.querySelectorAll(".nav-links a")];
  const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.removeAttribute("aria-current"));
        const a = map.get(e.target.id);
        if (a) a.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["topo", ...map.keys()].forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }
}

/* Floating CTA appears after the hero */
function setupFloat() {
  const btn = document.querySelector(".float-cta");
  const hero = document.getElementById("topo");
  const final = document.querySelector(".final");
  if (!btn || !("IntersectionObserver" in window)) return;
  let heroVisible = true, finalVisible = false;
  const sync = () => btn.classList.toggle("is-visible", !heroVisible && !finalVisible);
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; sync(); }).observe(hero);
  new IntersectionObserver(([e]) => { finalVisible = e.isIntersecting; sync(); }).observe(final);
}

/* =========================================================
   Init
   ========================================================= */
document.querySelectorAll("[data-cta]").forEach(wireCTA);
renderVitrine();
document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver ? revealObserver.observe(el) : el.classList.add("is-in"));
setupTagline();
setupNav();
setupFloat();
document.getElementById("ano").textContent = new Date().getFullYear();


/* =========================================================
   Subtle pointer depth · desktop only
   ========================================================= */
(function setupDepthMotion() {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reduce) return;

  const bindTilt = (element, strength = 5) => {
    if (!element) return;
    let frame = 0;
    element.addEventListener("pointermove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.classList.add("is-tilting");
        element.style.transform = `perspective(1000px) rotateX(${-y * strength}deg) rotateY(${x * strength}deg) translateY(-3px)`;
      });
    });
    element.addEventListener("pointerleave", () => {
      cancelAnimationFrame(frame);
      element.classList.remove("is-tilting");
      element.style.transform = "";
    });
  };

  bindTilt(document.querySelector(".hero-photo"), 4);
  const watchCards = () => document.querySelectorAll(".card:not(.card-cta)").forEach((card) => {
    if (card.dataset.depthBound) return;
    card.dataset.depthBound = "true";
    bindTilt(card, 3.5);
  });
  watchCards();
  const grid = document.getElementById("vitrine-grid");
  if (grid && "MutationObserver" in window) {
    new MutationObserver(watchCards).observe(grid, { childList: true });
  }
})();
