(() => {
  "use strict";

  const C = window.LIVRO || {};
  const FOTOS_POR_PAG = 4;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  const fotos = (C.fotos || []).map((f) => (typeof f === "string" ? { src: f, legenda: "" } : f));
  const SVG_PLAY = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>`;

  /* ---------- SVGs ---------- */
  const SVG_CORACAO = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-10-9.3C.3 8.4 2.2 4.5 6 4.1c2.2-.2 4.1 1 6 3.2 1.9-2.2 3.8-3.4 6-3.2 3.8.4 5.7 4.3 4 7.6C19.5 16.4 12 21 12 21z"/></svg>`;
  const SVG_ORNAMENTO = `<svg class="ornamento" viewBox="0 0 200 12" fill="none" stroke="currentColor" stroke-width="1"><path d="M0 6 H84"/><path d="M116 6 H200"/><path d="M100 10.5s-6-3.6-7.6-6.6c-1-2 .2-3.8 2-3.8 1.4 0 2.5.9 3.2 1.9h.1 .1c.7-1 1.8-1.9 3.2-1.9 1.8 0 3 1.8 2 3.8C106 6.9 100 10.5 100 10.5z" fill="currentColor" stroke="none" transform="translate(0 .5)"/><circle cx="80" cy="6" r="1.4" fill="currentColor"/><circle cx="120" cy="6" r="1.4" fill="currentColor"/></svg>`;
  const SVG_CANTO = (c) => `<svg class="canto ${c}" viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 56 V14 Q4 4 14 4 H56"/><path d="M10 50 V18 Q10 10 18 10 H50" opacity=".6"/><path d="M18 18 q10 2 12 12 q-10 -2 -12 -12z" fill="currentColor" opacity=".8"/><circle cx="4" cy="58" r="2" fill="currentColor"/><circle cx="58" cy="4" r="2" fill="currentColor"/></svg>`;

  /* ---------- Conteúdo das páginas ---------- */
  const TITULOS = ["nossos momentos", "nós dois", "lembranças", "pedacinhos de nós", "do nosso jeito", "juntos", "você e eu", "memórias"];

  const lightboxLista = [];

  function htmlCapa() {
    const primeira = C.fotoCapa ? { src: C.fotoCapa } : fotos.find((f) => f.src || f.capa);
    const capaFoto = primeira ? `<div class="capa-foto${C.capaLarga ? " larga" : ""}" style="background-image:url('${esc(primeira.src || primeira.capa)}')"></div>` : "";
    return `<div class="capa-moldura">
        ${SVG_CANTO("c1")}${SVG_CANTO("c2")}${SVG_CANTO("c3")}${SVG_CANTO("c4")}
        <h2 class="capa-titulo">${esc(C.titulo || "Nossa História")}</h2>
        ${capaFoto}
        <p class="capa-sub">${esc(C.subtitulo || "")}</p>
      </div>`;
  }

  function htmlContracapa() {
    return `<div class="capa-moldura">
        ${SVG_CANTO("c1")}${SVG_CANTO("c2")}${SVG_CANTO("c3")}${SVG_CANTO("c4")}
        <div style="width:22%;color:var(--ouro)">${SVG_CORACAO}</div>
        <p class="capa-sub">continua…</p>
      </div>`;
  }

  function htmlCarta() {
    const ps = (C.carta || []).map((p) => `<p>${esc(p)}</p>`).join("");
    return `<div class="miolo carta">
        <div class="saud">${esc(C.saudacao || "Meu amor,")}</div>
        ${ps}
        <div class="assin"><small>${esc(C.assinatura || "")}</small>♥</div>
      </div>`;
  }

  function htmlFotos(lote, idxPag) {
    const titulo = TITULOS[idxPag % TITULOS.length];
    let cels = "";
    for (let i = 0; i < FOTOS_POR_PAG; i++) {
      const f = lote[i];
      const rot = ((i * 37 + idxPag * 11) % 7) - 3;      // -3..3 graus, estável
      const fita = ((i * 13 + idxPag * 5) % 9) - 4;
      if (f) {
        const n = lightboxLista.push(f) - 1;
        const pos = f.pos ? ` style="background-position:${esc(f.pos)}"` : "";
        cels += `<figure class="polaroid" data-foto="${n}" style="--rot:${rot * 0.8}deg;--fita:${fita}deg">
            ${f.video
              ? `<div class="foto video" ${f.capa ? `data-bg="${esc(f.capa)}"` : ""}${pos}>${f.capa ? "" : `<video src="${esc(f.video)}#t=0.5" muted playsinline preload="metadata"></video>`}<span class="play">${SVG_PLAY}</span></div>`
              : `<div class="foto" data-bg="${esc(f.src)}"${pos}></div>`}
            <figcaption class="leg">${esc(f.legenda || "")}</figcaption>
          </figure>`;
      } else {
        cels += `<div class="polaroid vazio">próxima memória ♥</div>`;
      }
    }
    return `<div class="miolo">
        <div class="cabecalho"><h2>${titulo}</h2>${SVG_ORNAMENTO}</div>
        <div class="grade">${cels}</div>
      </div>`;
  }

  function htmlFinal(pg, ultima) {
    const ps = (pg.texto || []).map((p) => `<p>${esc(p)}</p>`).join("");
    const grito = pg.grito ? `<div class="grito">${esc(pg.grito)}</div>` : "";
    const coracao = ultima ? `<div class="coracao">${SVG_CORACAO}</div>` : "";
    return `<div class="miolo final${ultima ? " ultima" : ""}">
        <h2>${esc(pg.titulo || "")}</h2>
        ${ps}
        ${coracao}
        ${grito}
      </div>`;
  }

  function htmlDecor() {
    return `<div class="miolo decor">${SVG_CORACAO}<span>esta página é pra próxima foto nossa</span></div>`;
  }

  /* ---------- Montagem dos lados ---------- */
  // tipo: capa | guarda | pagina
  const lados = [];
  lados.push({ tipo: "capa", html: htmlCapa(), cls: "capa" });
  lados.push({ tipo: "guarda", html: "", cls: "guarda" });
  lados.push({ tipo: "pagina", html: htmlCarta() });

  const resto = [];
  for (let i = 0, p = 0; i < fotos.length; i += FOTOS_POR_PAG, p++) {
    resto.push({ tipo: "pagina", html: htmlFotos(fotos.slice(i, i + FOTOS_POR_PAG), p) });
  }
  const finais = C.finalPaginas || [];
  if ((resto.length + finais.length) % 2 === 0) resto.push({ tipo: "pagina", html: htmlDecor() });
  finais.forEach((pg, i) => resto.push({ tipo: "pagina", html: htmlFinal(pg, i === finais.length - 1) }));
  lados.push(...resto);

  lados.push({ tipo: "guarda", html: "", cls: "guarda" });
  lados.push({ tipo: "capa", html: htmlContracapa(), cls: "capa verso-capa" });

  /* ---------- Render das folhas ---------- */
  const livro = $("livro");
  const L = lados.length / 2; // número de folhas
  const folhas = [];
  let numPag = 0;

  for (let k = 0; k < L; k++) {
    const frente = lados[2 * k];
    const verso = lados[2 * k + 1];
    const el = document.createElement("div");
    el.className = "folha";
    el.dataset.k = k;
    el.innerHTML = [frente, verso].map((lado, j) => {
      const classeFace = j === 0 ? "frente" : "verso";
      const ehPagina = lado.tipo === "pagina";
      const num = ehPagina ? `<span class="num-pag">${++numPag}</span>` : "";
      return `<div class="face ${classeFace} ${ehPagina ? "pagina" : lado.cls}">${lado.html}${num}</div>`;
    }).join("");
    livro.appendChild(el);
    folhas.push(el);
  }

  // carrega fotos (lazy simples)
  livro.querySelectorAll("[data-bg]").forEach((d) => {
    const img = new Image();
    img.onload = () => { d.style.backgroundImage = `url('${d.dataset.bg}')`; };
    img.src = d.dataset.bg;
  });

  /* ---------- Layout responsivo ---------- */
  let modoMobile = false;
  let pw = 380;

  function medir() {
    const topo = document.querySelector(".topo").getBoundingClientRect().bottom + 16;
    const base = $("controles").getBoundingClientRect().height + 34;
    const W = window.innerWidth;
    const H = window.innerHeight - topo - base;
    const R = 1.42; // altura / largura
    modoMobile = W < 760 && W / window.innerHeight < 1;

    if (modoMobile) pw = Math.min(W * 0.86, (H * 0.96) / R);
    else pw = Math.min((W * 0.9) / 2, (H * 0.94) / R, 520);

    pw = Math.max(150, Math.floor(pw));
    const root = document.documentElement.style;
    root.setProperty("--pw", pw + "px");
    root.setProperty("--ph", Math.floor(pw * R) + "px");
    root.setProperty("--topo-h", topo + "px");
    root.setProperty("--base-h", base + "px");
    montarVistas();
  }

  /* ---------- Navegação ---------- */
  // vista = { c: folhas viradas, lado: 'esq' | 'dir' | null }
  let vistas = [];
  let vistaAtual = 0;
  let viradas = 0;

  function montarVistas() {
    const atual = vistas[vistaAtual];
    vistas = [{ c: 0, lado: null }];
    for (let c = 1; c < L; c++) {
      if (modoMobile) {
        if (lados[2 * c - 1].tipo !== "guarda") vistas.push({ c, lado: "esq" });
        if (lados[2 * c].tipo !== "guarda") vistas.push({ c, lado: "dir" });
      } else {
        vistas.push({ c, lado: null });
      }
    }
    vistas.push({ c: L, lado: null });

    // tenta manter a posição ao trocar de modo
    if (atual) {
      const i = vistas.findIndex((v) => v.c === atual.c && (v.lado === atual.lado || !v.lado || !atual.lado));
      vistaAtual = i >= 0 ? i : vistas.findIndex((v) => v.c === viradas);
      if (vistaAtual < 0) vistaAtual = 0;
    }
    aplicarDeslocamento();
    atualizarUI();
  }

  function zDaFolha(k, virada) {
    return virada ? (k + 1) * 0.6 : (L - k) * 0.6;
  }

  function posicionarFolha(k) {
    const f = folhas[k];
    const v = f.classList.contains("virada");
    f.style.transform = `translateZ(${zDaFolha(k, v)}px) rotateY(${v ? -180 : 0}deg)`;
    f.style.zIndex = v ? k + 1 : L - k;
  }

  function virarFolha(k, paraFrente, atraso = 0) {
    const f = folhas[k];
    setTimeout(() => {
      f.classList.toggle("virada", paraFrente);
      f.classList.add("virando");
      f.style.zIndex = L + 10;
      f.style.transform = `translateZ(${L * 0.6 + 2}px) rotateY(${paraFrente ? -180 : 0}deg)`;
      clearTimeout(f._t);
      f._t = setTimeout(() => {
        f.classList.remove("virando");
        posicionarFolha(k);
      }, 1150);
    }, atraso);
  }

  function aplicarDeslocamento() {
    const v = vistas[vistaAtual];
    livro.classList.remove("fechado", "fim");
    let tx = 0;
    if (v.c === 0) { livro.classList.add("fechado"); tx = -pw / 2; }
    else if (v.c === L) { livro.classList.add("fim"); tx = pw / 2; }
    else if (v.lado === "esq") tx = pw / 2;
    else if (v.lado === "dir") tx = -pw / 2;
    livro.style.setProperty("--tx", tx + "px");
  }

  function irPara(i) {
    if (i < 0 || i >= vistas.length) return;
    const alvo = vistas[i].c;
    const passos = Math.abs(alvo - viradas);
    const gap = passos > 2 ? 90 : 0;
    if (alvo > viradas) {
      for (let k = viradas, n = 0; k < alvo; k++, n++) virarFolha(k, true, n * gap);
    } else if (alvo < viradas) {
      for (let k = viradas - 1, n = 0; k >= alvo; k--, n++) virarFolha(k, false, n * gap);
    }
    viradas = alvo;
    vistaAtual = i;
    aplicarDeslocamento();
    atualizarUI();
  }

  const proxima = () => (vistaAtual === vistas.length - 1 ? irPara(0) : irPara(vistaAtual + 1));
  const anterior = () => irPara(vistaAtual - 1);

  function atualizarUI() {
    const v = vistas[vistaAtual];
    const ind = $("indicador");
    if (v.c === 0) ind.textContent = "toque no livro para abrir";
    else if (v.c === L) ind.textContent = "fim ♥ toque para reler";
    else {
      const total = vistas.length - 2;
      ind.textContent = `${vistaAtual} de ${total}`;
    }
    $("btnAnt").disabled = vistaAtual === 0;
    $("btnProx").textContent = v.c === L ? "↺" : "›";
  }

  /* ---------- Eventos do livro ---------- */
  let toqueX = null, toqueY = null, arrastou = false;

  livro.addEventListener("click", (e) => {
    if (arrastou) { arrastou = false; return; }
    const pol = e.target.closest(".polaroid[data-foto]");
    if (pol) { abrirLightbox(+pol.dataset.foto); return; }

    const v = vistas[vistaAtual];
    if (v.c === 0 || v.c === L) { proxima(); return; }

    if (modoMobile) {
      e.clientX > window.innerWidth / 2 ? proxima() : anterior();
    } else {
      const folha = e.target.closest(".folha");
      if (folha && folha.classList.contains("virada")) anterior();
      else proxima();
    }
  });

  livro.addEventListener("touchstart", (e) => {
    toqueX = e.touches[0].clientX; toqueY = e.touches[0].clientY; arrastou = false;
  }, { passive: true });
  livro.addEventListener("touchend", (e) => {
    if (toqueX == null) return;
    const dx = e.changedTouches[0].clientX - toqueX;
    const dy = e.changedTouches[0].clientY - toqueY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      arrastou = true;
      dx < 0 ? proxima() : anterior();
      setTimeout(() => (arrastou = false), 400);
    }
    toqueX = null;
  });

  $("btnProx").addEventListener("click", proxima);
  $("btnAnt").addEventListener("click", anterior);

  document.addEventListener("keydown", (e) => {
    if (lb.classList.contains("aberto")) {
      if (e.key === "Escape") fecharLightbox();
      if (e.key === "ArrowRight") lbMover(1);
      if (e.key === "ArrowLeft") lbMover(-1);
      return;
    }
    if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); proxima(); }
    if (e.key === "ArrowLeft") anterior();
  });

  // inclinação suave com o mouse
  if (matchMedia("(hover: hover)").matches) {
    window.addEventListener("mousemove", (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      livro.style.setProperty("--ry", (x * 7).toFixed(2) + "deg");
      livro.style.setProperty("--rx", (-y * 5).toFixed(2) + "deg");
    });
  }

  /* ---------- Lightbox ---------- */
  const lb = $("lightbox");
  let lbIdx = 0;

  function mostrarFoto(dir = 0) {
    const f = lightboxLista[lbIdx];
    const img = $("lbImg"), vid = $("lbVid");
    vid.pause();
    if (f.video) {
      img.hidden = true; img.removeAttribute("src");
      vid.hidden = false;
      if (f.capa) vid.poster = f.capa; else vid.removeAttribute("poster");
      vid.src = f.video;
      vid.play().catch(() => {});
    } else {
      vid.hidden = true; vid.removeAttribute("src"); vid.load();
      img.hidden = false;
      img.src = f.src;
      img.alt = f.legenda || "Foto nossa";
    }
    $("lbLegenda").textContent = f.legenda || "♥";
    $("lbCont").textContent = `${lbIdx + 1} / ${lightboxLista.length}`;
    const q = $("lbQuadro");
    if (dir) {
      q.style.setProperty("--dir", dir * 30 + "px");
      q.classList.remove("troca"); void q.offsetWidth; q.classList.add("troca");
    }
  }
  function abrirLightbox(i) {
    lbIdx = i;
    mostrarFoto();
    lb.classList.add("aberto");
    lb.setAttribute("aria-hidden", "false");
  }
  function fecharLightbox() {
    $("lbVid").pause();
    lb.classList.remove("aberto");
    lb.setAttribute("aria-hidden", "true");
  }
  function lbMover(d) {
    lbIdx = (lbIdx + d + lightboxLista.length) % lightboxLista.length;
    mostrarFoto(d);
  }
  $("lbFechar").addEventListener("click", fecharLightbox);
  $("lbAnt").addEventListener("click", (e) => { e.stopPropagation(); lbMover(-1); });
  $("lbProx").addEventListener("click", (e) => { e.stopPropagation(); lbMover(1); });
  lb.addEventListener("click", (e) => { if (e.target === lb) fecharLightbox(); });
  let lbX = null;
  lb.addEventListener("touchstart", (e) => { lbX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (lbX == null) return;
    const dx = e.changedTouches[0].clientX - lbX;
    if (Math.abs(dx) > 50) lbMover(dx < 0 ? 1 : -1);
    lbX = null;
  });

  /* ---------- Contador de dias ---------- */
  if (C.dataInicio) {
    const ini = new Date(C.dataInicio + "T00:00:00");
    if (!isNaN(ini)) {
      const dias = Math.floor((Date.now() - ini) / 86400000);
      const el = $("contador");
      el.textContent = `juntos há ${dias.toLocaleString("pt-BR")} dias`;
      el.hidden = false;
    }
  }

  /* ---------- Céu animado (estrelas, luzes e corações) ---------- */
  const cv = $("ceu");
  const ctx = cv.getContext("2d");
  let cw, ch, dpr;
  let estrelas = [], luzes = [], coracoes = [];
  const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function iniciarCeu() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = window.innerWidth; ch = window.innerHeight;
    cv.width = cw * dpr; cv.height = ch * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const area = cw * ch;
    estrelas = Array.from({ length: Math.round(area / 6000) }, () => ({
      x: Math.random() * cw, y: Math.random() * ch * 0.85,
      r: Math.random() * 1.2 + 0.2, f: Math.random() * Math.PI * 2, v: Math.random() * 0.02 + 0.005
    }));
    luzes = Array.from({ length: 14 }, () => ({
      x: Math.random() * cw, y: Math.random() * ch,
      r: Math.random() * 60 + 30, vx: (Math.random() - 0.5) * 0.15, vy: (Math.random() - 0.5) * 0.12,
      h: Math.random() < 0.5 ? "255,140,170" : "255,200,140", a: Math.random() * 0.06 + 0.03
    }));
    coracoes = Array.from({ length: Math.round(Math.min(45, area / 22000)) }, () => novoCoracao(true));
  }

  // brilho dourado (sprite pré-renderizado)
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  (() => {
    const g = sprite.getContext("2d");
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, "rgba(255,244,214,1)");
    r.addColorStop(.18, "rgba(255,220,150,.85)");
    r.addColorStop(.45, "rgba(240,180,110,.22)");
    r.addColorStop(1, "rgba(240,180,110,0)");
    g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  })();

  function novoCoracao(inicio) {
    return {
      x: Math.random() * cw,
      y: inicio ? Math.random() * ch : ch + 20,
      s: Math.random() * 9 + 4,
      vy: Math.random() * 0.22 + 0.06,
      osc: Math.random() * Math.PI * 2,
      tw: Math.random() * Math.PI * 2,
      a: Math.random() * 0.45 + 0.25
    };
  }

  function quadro() {
    ctx.clearRect(0, 0, cw, ch);

    for (const l of luzes) {
      l.x += l.vx; l.y += l.vy;
      if (l.x < -l.r) l.x = cw + l.r; if (l.x > cw + l.r) l.x = -l.r;
      if (l.y < -l.r) l.y = ch + l.r; if (l.y > ch + l.r) l.y = -l.r;
      const g = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r);
      g.addColorStop(0, `rgba(${l.h},${l.a})`);
      g.addColorStop(1, `rgba(${l.h},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(l.x - l.r, l.y - l.r, l.r * 2, l.r * 2);
    }

    for (const e of estrelas) {
      e.f += e.v;
      ctx.globalAlpha = 0.35 + Math.sin(e.f) * 0.35;
      ctx.fillStyle = "#fff6e6";
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fill();
    }

    for (let i = 0; i < coracoes.length; i++) {
      const c = coracoes[i];
      c.y -= c.vy; c.osc += 0.012;
      const x = c.x + Math.sin(c.osc) * 22;
      c.tw += 0.03;
      ctx.globalAlpha = c.a * (0.6 + Math.sin(c.tw) * 0.4) * Math.min(1, (c.y + 20) / 140);
      ctx.drawImage(sprite, x - c.s, c.y - c.s, c.s * 2, c.s * 2);
      if (c.y < -30) coracoes[i] = novoCoracao(false);
    }
    ctx.globalAlpha = 1;
    if (!reduzir) requestAnimationFrame(quadro);
  }

  /* ---------- Início ---------- */
  folhas.forEach((_, k) => posicionarFolha(k));
  medir();
  iniciarCeu();
  quadro();

  let rt;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => { medir(); iniciarCeu(); if (reduzir) quadro(); }, 150);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(medir);
})();
