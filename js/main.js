// Animação de entrada dos blocos na rolagem
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-in'));
}

// Menu em pílula: marca a seção atual
const links = [...document.querySelectorAll('.nav__pill a')];
const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const setActive = () => {
  const y = window.scrollY + window.innerHeight * 0.35;
  let current = sections[0];
  sections.forEach((s) => { if (s.offsetTop <= y) current = s; });
  links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + current.id));
};

// Linha do tempo que se preenche conforme a rolagem
const timeline = document.querySelector('[data-timeline]');
const steps = timeline ? [...timeline.querySelectorAll('.step')] : [];
const updateTimeline = () => {
  if (!timeline) return;
  const r = timeline.getBoundingClientRect();
  const start = window.innerHeight * 0.8;
  const p = Math.min(1, Math.max(0, (start - r.top) / (r.height + start * 0.4)));
  timeline.style.setProperty('--progress', (p * 100).toFixed(1) + '%');
  steps.forEach((s, i) => s.classList.toggle('is-on', p >= (i + 0.2) / steps.length));
};

let ticking = false;
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { setActive(); updateTimeline(); ticking = false; });
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Ano automático no rodapé
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
