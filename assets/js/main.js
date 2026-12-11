/* =========================================================
   RS Soluções em Manutenção — Interações
   ========================================================= */
(function () {
  'use strict';

  const header = document.getElementById('siteHeader');
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');
  const progress = document.getElementById('progress');
  const waFloat = document.querySelector('.wa-float');
  const heroCarousel = document.getElementById('heroCarousel');
  const heroInner = document.getElementById('heroInner');
  const links = Array.from(document.querySelectorAll('.nav__link'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Painéis de serviço (sticky): o próximo sobe por cima e o anterior recua ----------
     Só transform/opacity. A foto de cada painel tem parallax próprio. */
  const panels = Array.from(document.querySelectorAll('[data-panel]'));
  const updatePanels = () => {
    const vh = window.innerHeight;
    panels.forEach((p, i) => {
      const r = p.getBoundingClientRect();
      const img = p.querySelector('.panel__img');
      if (img && r.bottom > -100 && r.top < vh + 100) {
        img.style.transform = 'translate3d(0,' + (((r.top + r.height / 2 - vh / 2) / vh) * -46).toFixed(1) + 'px,0)';
      }
      const next = panels[i + 1];
      if (!next) return;
      const stick = parseFloat(getComputedStyle(p).top) || 0;
      const nr = next.getBoundingClientRect();
      const span = r.height + 28;
      const k = Math.min(1, Math.max(0, (stick + span - nr.top) / span));   // 0 = próximo ainda longe · 1 = cobriu
      p.style.transform = 'scale(' + (1 - k * 0.06).toFixed(4) + ')';
      const shade = p.querySelector('.panel__shade');
      if (shade) shade.style.opacity = (k * 0.6).toFixed(3);
    });
  };

  /* ---------- Scroll: header de vidro, barra de progresso, parallax do hero ----------
     Um único handler com rAF. Só escreve transform/opacity (compositor). */
  let ticking = false;
  const update = () => {
    ticking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;

    header.classList.toggle('scrolled', y > 24);
    if (waFloat) waFloat.classList.toggle('is-hidden', y < window.innerHeight * 0.6);   // o hero já tem CTA; o botão entra depois
    if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';

    // Parallax leve: a imagem anda mais devagar que o texto, e o texto some conforme sai da tela
    if (!reduceMotion && panels.length) updatePanels();

    if (!reduceMotion && y < window.innerHeight * 1.2) {
      if (heroCarousel) heroCarousel.style.transform = 'translate3d(0,' + (y * 0.22).toFixed(1) + 'px,0)';
      if (heroInner) {
        const k = Math.max(0, 1 - y / (window.innerHeight * 0.7));
        heroInner.style.opacity = k.toFixed(3);
        heroInner.style.transform = 'translate3d(0,' + (y * 0.1).toFixed(1) + 'px,0)';
      }
    }
  };
  const requestUpdate = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  update();
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);

  /* ---------- Menu mobile ---------- */
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  links.forEach((l) => l.addEventListener('click', () => setMenu(false)));
  nav.querySelectorAll('.nav__cta').forEach((l) => l.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  window.matchMedia('(min-width: 861px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- Link ativo conforme seção visível ---------- */
  const sections = links
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  const setActive = (id) => {
    links.forEach((l) =>
      l.classList.toggle('active', l.getAttribute('href') === '#' + id)
    );
  };

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((s) => navObserver.observe(s));
  }

  /* ---------- Scroll reveal (uma vez) ----------
     Em cada grupo [data-stagger], os filhos entram com atrasos NÃO uniformes
     (curtos e decrescentes), só nos primeiros itens: lê como onda, não como fila. */
  const STAGGER = [0, 70, 130, 180, 220, 250];
  document.querySelectorAll('[data-stagger]').forEach((group) => {
    group.querySelectorAll(':scope > .reveal').forEach((el, i) => {
      el.style.setProperty('--d', STAGGER[Math.min(i, STAGGER.length - 1)] + 'ms');
    });
  });

  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    // Failsafe: garante que nada fique invisível caso o observer não dispare.
    window.addEventListener('load', () => {
      setTimeout(() => {
        revealEls.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight * 1.1) el.classList.add('is-visible');
        });
      }, 2500);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Carrosséis (hero e sobre) ---------- */
  const ARROW = {
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  // Carrega os nomes das imagens de uma pasta: listagem do diretório (dev) → manifest.json (produção)
  const IMG_RE = /\.(jpe?g|png|webp|avif|gif)$/i;
  const cleanNames = (arr) => {
    const out = [];
    arr.forEach((raw) => {
      if (!raw) return;
      let name = String(raw).replace(/\\/g, '/').split('/').pop();
      try { name = decodeURIComponent(name); } catch (e) { /* mantém */ }
      if (IMG_RE.test(name) && !out.includes(name)) out.push(name);
    });
    return out.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
  };

  async function loadFolderImages(folder) {
    // 1) Listagem do diretório (servidor de desenvolvimento — basta soltar as imagens na pasta)
    try {
      const r = await fetch(folder + '/', { cache: 'no-cache' });
      if (r.ok) {
        const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
        const names = cleanNames(
          Array.from(doc.querySelectorAll('a[href]')).map((a) => a.getAttribute('href'))
        );
        if (names.length) return names;
      }
    } catch (e) { /* ignora */ }
    // 2) manifest.json (hospedagem estática, sem listagem de diretório)
    try {
      const r = await fetch(folder + '/manifest.json', { cache: 'no-cache' });
      if (r.ok) {
        const arr = await r.json();
        const names = cleanNames((Array.isArray(arr) ? arr : []).map((x) => (typeof x === 'string' ? x : x && x.file)));
        if (names.length) return names;
      }
    } catch (e) { /* ignora */ }
    return [];
  }

  async function buildSlidesFromFolder(root) {
    const track = root.querySelector('.carousel__track');
    const folder = root.dataset.folder;
    if (!track || !folder) return;
    const names = await loadFolderImages(folder);
    if (!names.length) return;
    track.innerHTML = '';
    names.forEach((name, i) => {
      const img = document.createElement('img');
      img.className = 'carousel__slide' + (i === 0 ? ' is-active' : '');
      img.src = folder + '/' + encodeURIComponent(name);
      img.alt = (root.dataset.alt || '') + (names.length > 1 ? ' — imagem ' + (i + 1) : '');
      img.loading = i === 0 ? 'eager' : 'lazy';
      track.appendChild(img);
    });
  }

  function setupCarousel(root) {
    const slides = Array.from(root.querySelectorAll('.carousel__slide'));
    if (!slides.length) return;
    if (!slides.some((s) => s.classList.contains('is-active'))) slides[0].classList.add('is-active');

    const dotsWrap = root.querySelector('.carousel__dots');
    const interval = parseInt(root.dataset.interval, 10) || 5000;
    const multi = slides.length > 1;
    let idx = Math.max(0, slides.findIndex((s) => s.classList.contains('is-active')));
    let timer = null;
    let dots = [];

    // Barra de controles: seta ‹ • • • seta › (só com mais de uma imagem)
    if (dotsWrap && multi) {
      const controls = document.createElement('div');
      controls.className = 'carousel__controls';
      dotsWrap.parentNode.insertBefore(controls, dotsWrap);

      const mkArrow = (dir) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'carousel__arrow carousel__arrow--' + dir;
        b.setAttribute('aria-label', dir === 'prev' ? 'Imagem anterior' : 'Próxima imagem');
        b.innerHTML = ARROW[dir];
        b.addEventListener('click', () => go(idx + (dir === 'prev' ? -1 : 1), true));
        return b;
      };

      controls.appendChild(mkArrow('prev'));
      controls.appendChild(dotsWrap); // move os dots para dentro dos controles
      controls.appendChild(mkArrow('next'));

      dots = slides.map((_, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'carousel__dot' + (i === idx ? ' is-active' : '');
        b.setAttribute('aria-label', 'Ir para a imagem ' + (i + 1));
        b.addEventListener('click', () => go(i, true));
        dotsWrap.appendChild(b);
        return b;
      });
    }

    function go(n, fromUser) {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
      dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
      if (fromUser) restart();
    }
    function stop() { clearInterval(timer); timer = null; }
    // start() é idempotente: sempre limpa qualquer timer existente antes de criar um novo,
    // evitando múltiplos setInterval rodando ao mesmo tempo (troca rápida após clicar/hover).
    function start() { stop(); if (multi && !reduceMotion) timer = setInterval(() => go(idx + 1), interval); }
    function restart() { start(); }

    if (multi) {
      // Pausa no hover (desktop)
      root.addEventListener('mouseenter', stop);
      root.addEventListener('mouseleave', start);

      // Swipe no celular (arrastar para o lado)
      let sx = 0, sy = 0, swiping = false;
      root.addEventListener('touchstart', (e) => {
        sx = e.touches[0].clientX; sy = e.touches[0].clientY; swiping = true; stop();
      }, { passive: true });
      root.addEventListener('touchend', (e) => {
        if (!swiping) return; swiping = false;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(idx + (dx < 0 ? 1 : -1), true);
        else start();
      }, { passive: true });
    }

    // No hero, sobe os controles para ficarem acima da faixa de destaques
    if (root.classList.contains('hero__carousel')) {
      const strip = document.querySelector('.hero__strip');
      if (strip) {
        const setOffset = () => root.style.setProperty('--dots-bottom', (strip.offsetHeight + 16) + 'px');
        if ('ResizeObserver' in window) new ResizeObserver(setOffset).observe(strip);
        else { window.addEventListener('resize', setOffset); window.addEventListener('load', setOffset); }
        setOffset();
      }
    }

    start();
  }

  document.querySelectorAll('[data-carousel]').forEach(async (root) => {
    await buildSlidesFromFolder(root);
    setupCarousel(root);
  });

  /* ---------- Ano no rodapé ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
