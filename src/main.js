import '@fontsource-variable/host-grotesk';
import '@fontsource/jetbrains-mono/400.css';
import './style.css';
import { projects } from './projects.js';
import { site } from './site.js';

const app = document.getElementById('app');
const live = projects.filter((p) => !p.soon);

/* ---------- helpers ---------- */
const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isVideo = (src) => /\.(mp4|webm|mov)$/i.test(src);
const mediaEl = (src, alt = '') =>
  isVideo(src)
    ? `<video src="${src}" autoplay muted loop playsinline preload="metadata"></video>`
    : `<img src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async" />`;

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch (e) {}
}
const currentTheme = () =>
  document.documentElement.dataset.theme ||
  (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

const themeToggle = () => `
  <button class="toggle" data-theme-toggle aria-label="Toggle dark mode" aria-pressed="${currentTheme() === 'dark'}">
    <span class="toggle__knob"></span>
  </button>`;

const card = (p) => {
  const tags = p.tags.join(', ');
  if (p.soon)
    return `<div class="card card--soon" style="--tint:${p.color}">
      <div class="card__media"><span class="card__soon">Coming soon</span></div>
      <div class="card__label"><strong>${esc(p.title)}</strong><span>${esc(tags)}</span></div>
    </div>`;
  return `<a class="card" href="#/work/${p.slug}" style="--tint:${p.color}">
      <div class="card__media">${mediaEl(p.cover, p.title)}</div>
      <div class="card__label"><strong>${esc(p.title)}</strong><span>${esc(tags)}</span></div>
    </a>`;
};
const grid = () => `<div class="grid">${projects.map(card).join('')}</div>`;

/* ---------- views ---------- */
const NAV = [
  ['hola', 'Hola'],
  ['intro', 'Intro'],
  ['about', 'About'],
  ['work', 'Work'],
  ['contact', 'Contact'],
];

function homeView() {
  const spec = site.spec
    .map(([k, v]) => `<div class="spec__row"><dt>${esc(k)}</dt><dd>${esc(v).replace(/\n/g, '<br>')}</dd></div>`)
    .join('');
  return `
  <header class="topbar">
    <a class="pill pill--green" href="#/">${esc(site.name)}</a>
    <span class="pill pill--white">${esc(site.role)}</span>
  </header>

  <nav class="sidenav" aria-label="Sections">
    ${NAV.map(([id, label], i) => `<a href="#${id}" data-nav="${id}"><span class="sidenav__n">${i + 1}</span><span class="sidenav__label">${label}</span></a>`).join('')}
  </nav>

  <main class="home">
    <section id="hola" class="hero" data-section>
      <div class="blobs"><i></i><i></i><i></i></div>
      <div class="grain"></div>
      <h1 class="hero__title">Hi<br>Hola!</h1>
      <p class="hero__meta">${esc(site.location)}<br>${esc(site.date)}</p>
      <a class="hero__down" href="#intro" aria-label="Scroll down">↓</a>
    </section>

    <section id="intro" class="manifesto" data-section>
      <div class="blobs blobs--dark"><i></i><i></i></div>
      <div class="grain"></div>
      <p class="manifesto__text" data-type-target>${esc(site.manifesto)}</p>
      <div class="typebar" aria-label="Type controls">
        <div class="typebar__group">
          <span class="pill pill--green">Variable</span>
          <label class="pill pill--white slider">Weight
            <input type="range" min="200" max="800" value="300" data-axis="weight" />
            <output>300</output></label>
        </div>
        <div class="typebar__group">
          <label class="pill pill--blue slider">Tracking
            <input type="range" min="-6" max="6" step="0.5" value="0" data-axis="tracking" />
            <output>0.0</output></label>
          <label class="pill pill--red slider">Leading
            <input type="range" min="0.9" max="1.4" step="0.01" value="1" data-axis="leading" />
            <output>1.00</output></label>
          <button class="pill pill--yellow" data-case>AA&nbsp;Aa</button>
        </div>
      </div>
    </section>

    <section id="about" class="about" data-section>
      <div class="about__cols">
        <figure class="about__specimen">
          <img src="media/specimen.webp" alt="Type specimen booklet" />
          <a class="about__cv" href="${site.cv}" ${site.cv === '#' ? 'aria-disabled="true"' : 'download'}>Download CV<br>PDF (57 KB)</a>
        </figure>
        <div class="about__text">
          <p class="about__lead">${esc(site.lead)}</p>
          <dl class="spec">${spec}</dl>
        </div>
      </div>
    </section>

    <section class="story" data-section-sub="about">
      <div class="story__text">${site.story.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    </section>

    <section id="work" class="work" data-section>
      <div class="work__head">
        <h2>Selected work</h2>
        <a class="pill pill--white" href="#/work">Open index →</a>
      </div>
      ${grid()}
    </section>

    <section id="contact" class="contact" data-section>
      <div class="contact__body">
        <p class="contact__intro">Let’s talk.</p>
        <a class="contact__mail" href="mailto:${site.email}">${esc(site.email)}</a>
        <ul class="contact__links">
          ${site.links.map(([label, url]) => `<li><a href="${url}" target="_blank" rel="noopener">${esc(label)} ↗</a></li>`).join('')}
        </ul>
      </div>
      <footer class="contact__foot">
        <span>${esc(site.name)}</span><span>Version ${esc(site.version)}</span><span>${esc(site.location)}</span>
      </footer>
    </section>
  </main>`;
}

function indexView() {
  return `
  <div class="page page--index">
    <header class="pagebar">
      <a class="pill pill--grey" href="#/">Back</a>
      ${themeToggle()}
    </header>
    ${grid()}
  </div>`;
}

function row(r, title) {
  if (r.type === 'pair')
    return `<div class="row row--pair">${r.src.map((s) => `<div class="tile">${mediaEl(s, title)}</div>`).join('')}</div>`;
  if (r.type === 'half')
    return `<div class="row row--half row--${r.align || 'left'}"><div class="tile">${mediaEl(r.src, title)}</div></div>`;
  return `<div class="row"><div class="tile tile--full">${mediaEl(r.src, title)}</div></div>`;
}

function projectView(slug) {
  const i = live.findIndex((p) => p.slug === slug);
  if (i < 0) return indexView();
  const p = live[i];
  const prev = live[(i - 1 + live.length) % live.length];
  const next = live[(i + 1) % live.length];
  return `
  <div class="page page--project" style="--tint:${p.color}">
    <aside class="project__side">
      <div>
        <h1 class="project__title">${esc(p.title)}</h1>
        <p class="project__year">${esc(p.year)}</p>
        <p class="project__summary">${esc(p.summary)}</p>
        <p class="project__tags">${p.tags.map(esc).join(' · ')}</p>
      </div>
      <div class="project__controls">
        <a class="pill pill--grey" href="#/work">Back</a>
        <a class="pill pill--dark" href="#/work/${next.slug}">Next</a>
        ${themeToggle()}
      </div>
    </aside>
    <div class="project__media">
      ${p.media.map((r) => row(r, p.title)).join('')}
      <section class="project__info">
        <h2>Project Information</h2>
        ${p.info.map((t) => `<p>${esc(t)}</p>`).join('')}
      </section>
      <nav class="project__pager">
        <a href="#/work/${prev.slug}"><span>Previous</span>${esc(prev.title)}</a>
        <a href="#/work/${next.slug}"><span>Next</span>${esc(next.title)}</a>
      </nav>
    </div>
  </div>`;
}

/* ---------- behaviour ---------- */
let cleanup = [];

function bindHome() {
  // side nav: highlight the section in view
  const links = [...document.querySelectorAll('[data-nav]')];
  const sections = [...document.querySelectorAll('[data-section], [data-section-sub]')];
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = e.target.dataset.sectionSub || e.target.id;
        links.forEach((l) => l.classList.toggle('is-active', l.dataset.nav === id));
        document.body.dataset.section = e.target.id || 'story';
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => io.observe(s));
  cleanup.push(() => io.disconnect());

  links.forEach((l) =>
    l.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById(l.dataset.nav).scrollIntoView({ behavior: 'smooth' });
    })
  );
  document.querySelector('.hero__down')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('intro').scrollIntoView({ behavior: 'smooth' });
  });

  // type tool bar drives the manifesto
  const target = document.querySelector('[data-type-target]');
  document.querySelectorAll('[data-axis]').forEach((input) => {
    const out = input.nextElementSibling;
    const apply = () => {
      const v = parseFloat(input.value);
      if (input.dataset.axis === 'weight') { target.style.fontWeight = v; out.textContent = v; }
      if (input.dataset.axis === 'tracking') { target.style.letterSpacing = v / 100 + 'em'; out.textContent = v.toFixed(1); }
      if (input.dataset.axis === 'leading') { target.style.lineHeight = v; out.textContent = v.toFixed(2); }
    };
    input.addEventListener('input', apply);
  });
  document.querySelector('[data-case]')?.addEventListener('click', (e) => {
    const on = target.classList.toggle('is-upper');
    e.currentTarget.setAttribute('aria-pressed', on);
  });
}

function bindProject(slug) {
  const i = live.findIndex((p) => p.slug === slug);
  const onKey = (e) => {
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight') location.hash = `#/work/${live[(i + 1) % live.length].slug}`;
    if (e.key === 'ArrowLeft') location.hash = `#/work/${live[(i - 1 + live.length) % live.length].slug}`;
    if (e.key === 'Escape') location.hash = '#/work';
  };
  addEventListener('keydown', onKey);
  cleanup.push(() => removeEventListener('keydown', onKey));
}

function bindCommon() {
  document.querySelectorAll('[data-theme-toggle]').forEach((b) =>
    b.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      setTheme(next);
      document.querySelectorAll('[data-theme-toggle]').forEach((x) => x.setAttribute('aria-pressed', next === 'dark'));
    })
  );
  // reveal tiles and cards as they enter the screen
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('is-in'), io.unobserve(e.target))),
    { rootMargin: '0px 0px -8% 0px' }
  );
  document.querySelectorAll('.tile, .card, .project__info').forEach((el) => io.observe(el));
  cleanup.push(() => io.disconnect());
}

/* ---------- router ---------- */
let lastRoute = null;
function render() {
  const hash = location.hash;
  // in-page anchors on the home page (#about) are handled by scrolling, not routing
  if (hash && !hash.startsWith('#/')) {
    if (lastRoute !== 'home') draw('home');
    requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return;
  }
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'work' && parts[1]) draw('project', parts[1]);
  else if (parts[0] === 'work') draw('index');
  else draw('home');
}

function draw(view, slug) {
  const swap = () => {
    cleanup.forEach((fn) => fn());
    cleanup = [];
    document.body.dataset.view = view;
    if (view === 'home') app.innerHTML = homeView();
    if (view === 'index') app.innerHTML = indexView();
    if (view === 'project') app.innerHTML = projectView(slug);
    const fromHomeWork = view === 'home' && lastRoute && lastRoute !== 'home';
    lastRoute = view;
    if (view === 'home') bindHome();
    if (view === 'project') bindProject(slug);
    bindCommon();
    if (fromHomeWork) document.getElementById('work')?.scrollIntoView();
    else scrollTo(0, 0);
    const p = live.find((x) => x.slug === slug);
    document.title = p ? `${p.title} — ${site.name}` : view === 'index' ? `Work — ${site.name}` : `${site.name} — ${site.role}`;
  };
  if (document.startViewTransition && lastRoute) document.startViewTransition(swap);
  else swap();
}

addEventListener('hashchange', render);
render();
