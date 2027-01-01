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

/* Vitrine: dados retirados das publicações do Instagram (dezembro de 2026).
   status: "consulta" (anunciada, confirmar disponibilidade) ou "vendida" (publicação de entrega).
   price: só preencha com o valor publicado pela própria loja; deixe null para "Valor sob consulta". */
const MOTOS = [
  {
    model: "Honda Start 160", year: 2022, status: "consulta",
    date: "21 dez 2026", price: "R$ 12.900",
    specs: ["IPVA 2027 pago", "Documentação em dia", "Sem garantia mecânica"],
    img: "start160-2022", post: "https://www.instagram.com/centralmotosparazinho/reel/DhNuaPjxsF5/",
    alt: "Honda Start 160 vermelha na loja Central Motos, com a logo da loja ao fundo",
  },
  {
    model: "Honda Fan 150 ESDI", year: 2014, status: "vendida",
    date: "23 dez 2026", price: null,
    specs: ["Modalidade repasse", "Cliente de Granja"],
    img: "fan150esdi-2014", post: "https://www.instagram.com/centralmotosparazinho/p/DhTbiZVSVEY/",
    alt: "Honda Fan 150 ESDI vermelha entregue a cliente na Central Motos",
  },
  {
    model: "Honda Biz 125", year: 2022, status: "vendida",
    date: "21 dez 2026", price: null,
    specs: ["Negociada online", "Reserva com sinal"],
    img: "biz125-2022", post: "https://www.instagram.com/centralmotosparazinho/p/DhOMcg_RnLR/",
    alt: "Honda Biz 125 vermelha entregue a cliente diante da parede com a logo Central Motos",
  },
  {
    model: "Honda Pop 110", year: 2018, status: "vendida",
    date: "21 dez 2026", price: null,
    specs: ["Modalidade repasse", "Entregue em Granja"],
    img: "pop110-2018", post: "https://www.instagram.com/centralmotosparazinho/p/DhOd-V-yRjj/",
    alt: "Honda Pop 110 branca entregue pela equipe da Central Motos em Granja",
  },
  {
    model: "Honda Fan 150 ESI", year: 2010, status: "vendida",
    date: "23 dez 2026", price: null,
    specs: ["Cliente de Camocim"],
    img: "fan150esi-2010", post: "https://www.instagram.com/centralmotosparazinho/p/DhS3rhxBHyM/",
    alt: "Honda Fan 150 ESI preta entregue a cliente na Central Motos",
  },
  {
    model: "Honda Pop 110", year: 2017, status: "vendida",
    date: "21 dez 2026", price: null,
    specs: ["Cliente de Camocim"],
    img: "pop110-2017", post: "https://www.instagram.com/centralmotosparazinho/p/DhOsSwzxmLq/",
    alt: "Honda Pop 110 vermelha entregue a cliente na Central Motos",
  },
  {
    model: "Honda Biz 125", year: 2012, status: "vendida",
    date: "23 dez 2026", price: null,
    specs: ["Cliente de Jijoca de Jericoacoara"],
    img: "biz125-2012", post: "https://www.instagram.com/centralmotosparazinho/p/DhToS9fS9lu/",
    alt: "Honda Biz 125 preta entregue a cliente na Central Motos",
  },
];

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
   Vitrine
   ========================================================= */
const grid = document.getElementById("vitrine-grid");
const countEl = document.getElementById("vitrine-count");

function cardHTML(m) {
  const sold = m.status === "vendida";
  const msg = sold
    ? `Olá, Central Motos! Vi no site que a ${m.model} ${m.year} já foi vendida. Vocês têm uma parecida?`
    : `Olá, Central Motos! Vi a ${m.model} ${m.year} no site. Ainda está disponível? Quero negociar.`;
  const badge = sold
    ? `<span class="badge caption-4">Vendida em ${m.date}</span>`
    : `<span class="badge is-live caption-4">Anunciada em ${m.date}</span>`;
  const price = sold
    ? `<span class="caption-2 faint">Entregue ao cliente</span><a class="caption-1 muted" href="${m.post}" target="_blank" rel="noopener">Ver publicação</a>`
    : `<span class="caption-2 faint">${m.price ? "Valor publicado" : "Valor"}</span><span class="heading-6">${m.price || "Sob consulta"}</span>`;
  const specs = m.specs.map((s) => `<li class="caption-4">${s}</li>`).join("");
  const label = sold ? "Quero uma parecida" : "Negociar esta moto";
  const icon = hasWA ? "#i-wa" : "#i-ig";
  return `
  <article class="card" data-status="${m.status}">
    <div class="card-media${sold ? " is-sold" : ""}">
      <img src="assets/img/${m.img}-480.webp" srcset="assets/img/${m.img}-480.webp 480w, assets/img/${m.img}-800.webp 800w"
           sizes="(max-width: 560px) 80vw, (max-width: 1024px) 46vw, 370px" width="480" height="600"
           loading="lazy" decoding="async" alt="${m.alt}">
      ${badge}
    </div>
    <div class="card-body">
      <div class="card-title"><h3 class="heading-6">${m.model}</h3><span class="body-5 muted">${m.year}</span></div>
      <ul class="card-specs">${specs}</ul>
      <div class="card-price">${price}</div>
      <a class="btn ${sold ? "btn-ghost" : "btn-primary"} button-sm btn-block" data-cta data-msg="${msg}" href="${CONFIG.instagram}">
        <svg class="icon"><use href="${icon}"/></svg><span class="cta-label" data-custom>${label}</span>
      </a>
    </div>
  </article>`;
}

function ctaCardHTML() {
  return `
  <article class="card card-cta" data-status="todas">
    <span class="icon-box"><svg class="icon icon-lg"><use href="#i-chat"/></svg></span>
    <h3 class="heading-5">Não achou o modelo que procura?</h3>
    <p class="body-6 muted">Diga qual moto, ano e faixa de valor você tem em mente. A equipe avisa quando chegar uma opção parecida.</p>
    <a class="btn btn-primary button-sm" data-cta data-msg="Olá, Central Motos! Estou procurando uma moto. Modelo: ___ Ano: ___ Forma de pagamento: ___" href="${CONFIG.instagram}">
      <span class="cta-label" data-custom>Dizer qual moto procuro</span><svg class="icon"><use href="#i-arrow"/></svg>
    </a>
  </article>`;
}

function renderVitrine(filter = "todas") {
  const list = MOTOS.filter((m) => filter === "todas" || m.status === filter);
  if (!list.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <svg class="icon icon-lg faint"><use href="#i-moto"/></svg>
        <h3 class="heading-6">Nenhuma moto nesta categoria agora</h3>
        <p class="body-6 muted" style="max-width:420px">A vitrine é atualizada com as publicações da loja. Peça a lista do dia pelo atendimento.</p>
        <a class="btn btn-primary button-sm" data-cta data-msg="Olá, Central Motos! Quais motos vocês têm disponíveis hoje?" href="${CONFIG.instagram}"><span class="cta-label" data-custom>Pedir a lista do dia</span></a>
      </div>`;
  } else {
    grid.innerHTML = list.map(cardHTML).join("") + ctaCardHTML();
  }
  const n = list.length;
  countEl.textContent = `${n} ${n === 1 ? "moto" : "motos"} nesta seleção`;
  grid.querySelectorAll("[data-cta]").forEach(wireCTA);
  grid.querySelectorAll(".card-media img").forEach((img) => {
    const done = () => img.classList.add("is-loaded");
    img.complete && img.naturalWidth ? done() : img.addEventListener("load", done, { once: true });
  });
  grid.scrollTo({ left: 0, behavior: "instant" });
  syncArrows();
}

/* Carrossel: arrastar no celular, setas ou teclado no computador */
const arrows = [...document.querySelectorAll("[data-slide]")];
function syncArrows() {
  const max = grid.scrollWidth - grid.clientWidth;
  arrows.forEach((b) => {
    b.disabled = b.dataset.slide === "-1" ? grid.scrollLeft <= 4 : grid.scrollLeft >= max - 4;
    b.parentElement.hidden = max <= 4;
  });
}
arrows.forEach((b) => b.addEventListener("click", () => {
  const card = grid.querySelector(".card");
  if (!card) return;
  const step = card.offsetWidth + parseFloat(getComputedStyle(grid).columnGap);
  grid.scrollBy({ left: Number(b.dataset.slide) * step, behavior: reduceMotion ? "auto" : "smooth" });
}));
grid.addEventListener("scroll", syncArrows, { passive: true });
window.addEventListener("resize", syncArrows, { passive: true });

document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    renderVitrine(btn.dataset.filter);
  });
});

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
