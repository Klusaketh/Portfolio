// ---------- Theme switcher (remembers your choice) ----------
const root = document.documentElement;
const dots = document.querySelectorAll('[data-set-theme]');

function setTheme(name) {
  root.dataset.theme = name;
  dots.forEach(d => d.classList.toggle('is-active', d.dataset.setTheme === name));
  try { localStorage.setItem('theme', name); } catch (e) { /* storage blocked */ }
}

let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) { /* storage blocked */ }
setTheme(saved || root.dataset.theme || 'ember');
dots.forEach(d => d.addEventListener('click', () => setTheme(d.dataset.setTheme)));

// ---------- Mobile menu ----------
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  })
);

// ---------- Mouse parallax: giant word and person move in opposite directions ----------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const layers = document.querySelectorAll('[data-depth]');
const hero = document.querySelector('.hero');

if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
  let tx = 0, ty = 0, cx = 0, cy = 0;
  hero.addEventListener('pointermove', e => {
    tx = e.clientX - window.innerWidth / 2;
    ty = e.clientY - window.innerHeight / 2;
  });
  hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; });

  (function tick() {
    cx += (tx - cx) * 0.08;
    cy += (ty - cy) * 0.08;
    layers.forEach(el => {
      const d = parseFloat(el.dataset.depth);
      el.style.transform = `translateX(-50%) translate(${cx * d}px, ${cy * d}px)`;
    });
    requestAnimationFrame(tick);
  })();
}

// ---------- Scroll reveal ----------
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
reveals.forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  io.observe(el);
});

// ---------- Count-up numbers ----------
document.querySelectorAll('[data-count]').forEach(el => {
  const end = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  if (reduceMotion) { el.textContent = end + suffix; return; }
  const start = performance.now();
  const dur = 1600;
  (function step(now) {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(end * eased) + suffix;
    if (p < 1) requestAnimationFrame(step);
  })(start);
});

// ---------- Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();
