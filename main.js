/* ── NUNANI Kulturcenter · main.js ─────────────────────────── */


/* ─── Nav HTML ──────────────────────────────────────────────── */
function getNavHTML(activePage) {
  const pages = [
    { href: 'begivenheder.html', label: 'Begivenheder', key: 'begivenheder' },
    { href: 'om.html',           label: 'Om os',         key: 'om'           },
    { href: 'besoeg.html',       label: 'Besøg os',      key: 'besoeg'       },
  ];
  const links = pages.map(p => `
    <a href="${p.href}" class="${p.key === activePage ? 'active' : ''}">${p.label}</a>
  `).join('');
  return `
  <nav class="site-nav" id="site-nav">
    <div class="nav-container">
      <a href="index.html" class="nav-logo" aria-label="NUNANI forside">
        <img src="Tegnebræt 2.svg" alt="NUNANI" class="nav-logo-img">
      </a>
      <button class="hamburger" id="hamburger" aria-label="Åbn menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <div class="nav-links" id="nav-links">
        ${links}
        <a href="besoeg.html" class="nav-cta">Køb billet</a>
      </div>
    </div>
  </nav>`;
}

/* ─── Footer HTML ───────────────────────────────────────────── */
function getFooterHTML() {
  return `
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <img src="Tegnebræt 1.svg" alt="NUNANI" class="footer-logo-img">
          <p class="footer-tagline">Et hjem i landet</p>
          <div class="footer-social">
            <a href="#" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="#" aria-label="TikTok">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.73a8.19 8.19 0 0 0 4.79 1.53V6.82a4.85 4.85 0 0 1-1.02-.13z"/>
              </svg>
            </a>
          </div>
        </div>
        <div class="footer-col">
          <p class="footer-col-title">Links</p>
          <ul class="footer-links">
            <li><a href="begivenheder.html">Begivenheder</a></li>
            <li><a href="om.html">Om NUNANI</a></li>
            <li><a href="besoeg.html">Besøg os</a></li>
            <li><a href="besoeg.html">Billetbestilling</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <p class="footer-col-title">Besøg</p>
          <p class="footer-info">
            Stormgade 12<br>
            1470 København K<br><br>
            <a href="mailto:hej@nunani.dk" style="color:inherit;border-bottom:1px solid rgba(241,239,232,0.2)">hej@nunani.dk</a>
          </p>
        </div>
        <div class="footer-col">
          <p class="footer-col-title">Åbningstider</p>
          <p class="footer-info">
            Tirsdag–søndag<br>
            10:00–17:00<br><br>
            Mandag lukket
          </p>
        </div>
      </div>
      <div class="footer-bottom">
        © 2026 NUNANI Kulturcenter — Stormgade 12, København
      </div>
    </div>
  </footer>`;
}

/* ─── Inject nav + footer ───────────────────────────────────── */
function injectLayout() {
  const path = window.location.pathname;
  let activePage = '';
  if (path.includes('begivenheder')) activePage = 'begivenheder';
  else if (path.includes('om'))      activePage = 'om';
  else if (path.includes('besoeg'))  activePage = 'besoeg';

  // Nav
  const navPlaceholder = document.getElementById('nav-placeholder');
  if (navPlaceholder) navPlaceholder.outerHTML = getNavHTML(activePage);

  // Footer
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (footerPlaceholder) footerPlaceholder.outerHTML = getFooterHTML();
}

/* ─── Sticky nav on scroll ──────────────────────────────────── */
function initScrollNav() {
  const nav = document.getElementById('site-nav');
  if (!nav) return;
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ─── Hamburger menu ────────────────────────────────────────── */
function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    const open = btn.classList.toggle('open');
    links.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  // Close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      links.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ─── Countdown timer ───────────────────────────────────────── */
function initCountdown() {
  const els = {
    days:    document.getElementById('cd-days'),
    hours:   document.getElementById('cd-hours'),
    minutes: document.getElementById('cd-minutes'),
    seconds: document.getElementById('cd-seconds'),
  };
  if (!els.days) return;

  const target = new Date('2026-06-30T00:00:00+02:00').getTime();

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    const now  = Date.now();
    const diff = Math.max(0, target - now);
    const d    = Math.floor(diff / 86400000);
    const h    = Math.floor((diff % 86400000) / 3600000);
    const m    = Math.floor((diff % 3600000)  / 60000);
    const s    = Math.floor((diff % 60000)    / 1000);
    els.days.textContent    = d;
    els.hours.textContent   = pad(h);
    els.minutes.textContent = pad(m);
    els.seconds.textContent = pad(s);
  }

  tick();
  setInterval(tick, 1000);
}

/* ─── Fade-in on scroll ─────────────────────────────────────── */
function initFadeIn() {
  const elements = document.querySelectorAll('.fade-in');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(el => observer.observe(el));
}

/* ─── Interactive quote section ─────────────────────────────── */
const QUOTES = [
  'Grønland er ikke til salg. Men vi vil gerne fortælle vores historie.',
  'Sila betyder vejr, luft og verden. Vi har ét ord for det hele.',
  'Vi er 56.000 mennesker. Vi har en stemme. Nu har vi også et sted.',
  'Kalaallit Nunaat — vores land. Ikke kortets hvide flade. Vores hjem.',
  'Vi er ikke et ressourcespørgsmål. Vi er et folk.',
];

function initQuoteSection() {
  const input    = document.getElementById('quote-input');
  const response = document.getElementById('quote-response');
  const quoteEl  = document.getElementById('quote-text');
  if (!input || !response || !quoteEl) return;

  let lastIdx = -1;

  function showQuote() {
    if (!input.value.trim()) return;
    let idx;
    do { idx = Math.floor(Math.random() * QUOTES.length); }
    while (idx === lastIdx && QUOTES.length > 1);
    lastIdx = idx;

    response.classList.remove('visible');
    response.classList.add('hidden');

    setTimeout(() => {
      quoteEl.textContent = QUOTES[idx];
      response.classList.remove('hidden');
      response.classList.add('visible');
    }, 200);

    input.value = '';
  }

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') showQuote();
  });
}

/* ─── Event filter (begivenheder.html) ──────────────────────── */
function initEventFilter() {
  const filterBar = document.querySelector('.filter-bar');
  if (!filterBar) return;

  const cards = document.querySelectorAll('[data-category]');

  filterBar.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      const show = filter === 'alle' || card.dataset.category === filter;
      card.style.display = show ? '' : 'none';
    });
  });
}

/* ─── FAQ accordion (besoeg.html) ───────────────────────────── */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

/* ─── Image placeholder styling ─────────────────────────────── */
function initImagePlaceholders() {
  document.querySelectorAll('img.img-placeholder').forEach(img => {
    const update = () => {
      if (!img.src || img.src === window.location.href) {
        img.classList.add('img-placeholder-active');
      } else {
        img.classList.remove('img-placeholder-active');
      }
    };
    img.addEventListener('load', update);
    img.addEventListener('error', () => img.classList.add('img-placeholder-active'));
    update();
  });
}

/* ─── Newsletter form ───────────────────────────────────────── */
function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const btn   = form.querySelector('button');
    btn.textContent = 'Tak — vi skriver!';
    btn.style.background = 'var(--color-arctic)';
    input.value = '';
    input.disabled = true;
    btn.disabled = true;
  });
}

/* ─── Boot ───────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  injectLayout();
  initScrollNav();
  initHamburger();
  initCountdown();
  initFadeIn();
  initImagePlaceholders();
  initQuoteSection();
  initEventFilter();
  initFAQ();
  initNewsletter();
});
