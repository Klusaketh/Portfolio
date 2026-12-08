{
  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  // ---------- Colour palettes (remembers your choice) ----------
  const PALETTES = ['ember', 'redline', 'meadow', 'viridia'];
  const THEME_COLOR = { ember: '#d86a1c', redline: '#eeece9', meadow: '#6ea9e6', viridia: '#33493a' };
  const dots = document.querySelectorAll('[data-set-palette]');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function setPalette(name) {
    if (!PALETTES.includes(name)) name = 'ember';
    root.dataset.palette = name;
    dots.forEach(d => d.classList.toggle('is-active', d.dataset.setPalette === name));
    if (themeMeta) themeMeta.content = THEME_COLOR[name];
    try { localStorage.setItem('palette', name); } catch (e) { /* storage blocked */ }
  }

  let saved = null;
  try { saved = localStorage.getItem('palette'); } catch (e) { /* storage blocked */ }
  setPalette(saved || root.dataset.palette);
  dots.forEach(d => d.addEventListener('click', () => setPalette(d.dataset.setPalette)));
  const cycle = document.getElementById('paletteCycle');
  cycle.addEventListener('click', () => {
    const next = PALETTES[(PALETTES.indexOf(root.dataset.palette) + 1) % PALETTES.length];
    setPalette(next);
  });

  // ---------- Hero entrance ----------
  const start = () => body.classList.add('is-loaded');
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => requestAnimationFrame(start));
  }
  setTimeout(start, 900); // never wait longer than this

  // ---------- Mobile menu ----------
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  const closeMenu = () => {
    navLinks.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  };
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  // ---------- Parallax: mouse + scroll move the name and the person apart ----------
  const hero = document.querySelector('.hero');
  const layers = [...document.querySelectorAll('[data-depth]')];
  let tx = 0, ty = 0, cx = 0, cy = 0;
  if (!reduceMotion) {
    if (finePointer) {
      hero.addEventListener('pointermove', e => {
        tx = e.clientX - window.innerWidth / 2;
        ty = e.clientY - window.innerHeight / 2;
      });
      hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
    }
    (function tick() {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      const sy = Math.min(window.scrollY, hero.offsetHeight);
      if (sy < hero.offsetHeight) {
        layers.forEach(el => {
          const d = parseFloat(el.dataset.depth);
          const s = parseFloat(el.dataset.scroll || 0);
          el.style.transform = `translateX(-50%) translate(${cx * d}px, ${cy * d + sy * s}px)`;
        });
      }
      requestAnimationFrame(tick);
    })();
  }

  // ---------- Custom cursor (desktop only) ----------
  if (finePointer && !reduceMotion) {
    const dot = document.querySelector('.cursor');
    const ring = document.querySelector('.cursor-ring');
    let mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY;
      body.classList.add('has-cursor');
    });
    document.addEventListener('pointerleave', () => body.classList.remove('has-cursor'));
    (function follow() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      dot.style.transform = `translate(${mx}px, ${my}px)`;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(follow);
    })();
    document.addEventListener('pointerover', e => {
      const t = e.target.closest('a, button');
      ring.classList.toggle('is-view', !!(t && t.dataset.cursor === 'view'));
      ring.classList.toggle('is-link', !!(t && t.dataset.cursor !== 'view'));
    });
  }

  // ---------- Magnetic buttons ----------
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  // ---------- Work cards: spotlight + tilt ----------
  document.querySelectorAll('.work-link').forEach(card => {
    const thumb = card.querySelector('.work-thumb');
    card.addEventListener('pointermove', e => {
      const r = thumb.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      thumb.style.setProperty('--mx', `${px * 100}%`);
      thumb.style.setProperty('--my', `${py * 100}%`);
      if (finePointer && !reduceMotion) {
        card.style.transform = `rotateX(${(0.5 - py) * 6}deg) rotateY(${(px - 0.5) * 8}deg)`;
      }
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  // ---------- Floating dock: show after the hero, highlight the current section ----------
  const dock = document.getElementById('dock');
  const dockLinks = [...dock.querySelectorAll('a')];
  const heroWatch = new IntersectionObserver(([entry]) => {
    dock.classList.toggle('is-visible', !entry.isIntersecting);
  }, { threshold: 0.25 });
  heroWatch.observe(hero);

  const sectionWatch = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      dockLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['work', 'services', 'about', 'contact'].forEach(id => {
    const el = document.getElementById(id);
    if (el) sectionWatch.observe(el);
  });

  // ---------- Copy email ----------
  const copyBtn = document.getElementById('copyBtn');
  const email = document.getElementById('emailLink').getAttribute('href').replace('mailto:', '');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied ✓';
    } catch (e) {
      copyBtn.textContent = email;
    }
    setTimeout(() => { copyBtn.textContent = 'Copy email'; }, 2200);
  });

  // ---------- Footer year ----------
  document.getElementById('year').textContent = new Date().getFullYear();
}
