/* =========================================================
   TECHNOVA 2027 — Shared Script
   ========================================================= */

/* ---------- Event configuration (edit here) ---------- */
const EVENT = {
  name: 'TechNova 2027',
  start: new Date('2027-03-12T09:00:00+05:30'),
  end: new Date('2027-03-14T21:00:00+05:30'),
  regClose: new Date('2027-03-01T23:59:00+05:30'),
  regCloseText: '1 March 2027, 11:59 PM',
  datesText: '12 – 14 March 2027',
  venue: 'Main Auditorium & Innovation Block, Graphic Era (Deemed to be University)',
  org: 'Department of Computer Science & Engineering',
  club: 'CodeCraft Technical Club',
  email: 'technova.geu@gmail.com'
};

/* ---------- Shared header & footer ---------- */
const PAGES = [
  { href: 'index.html', label: 'Home', icon: 'fa-house' },
  { href: 'about.html', label: 'About', icon: 'fa-circle-info' },
  { href: 'events.html', label: 'Events', icon: 'fa-trophy' },
  { href: 'speakers.html', label: 'Speakers', icon: 'fa-microphone' },
  { href: 'schedule.html', label: 'Timetable', icon: 'fa-clock' },
  { href: 'venue.html', label: 'Venue', icon: 'fa-location-dot' },
  { href: 'gallery.html', label: 'Gallery', icon: 'fa-images' },
  { href: 'guidelines.html', label: 'Guidelines', icon: 'fa-scale-balanced' },
  { href: 'faq.html', label: 'FAQ', icon: 'fa-circle-question' },
  { href: 'contact.html', label: 'Contact', icon: 'fa-address-book' }
];

const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

function buildHeader() {
  const slot = document.getElementById('site-header');
  if (!slot) return;
  const links = PAGES.map(p =>
    `<a href="${p.href}" class="${current === p.href ? 'active' : ''}" ${current === p.href ? 'aria-current="page"' : ''}>${p.label}</a>`
  ).join('') + `<a href="register.html" class="mobile-only-register ${current === 'register.html' ? 'active' : ''}">Register Now →</a>`;

  slot.outerHTML = `
  <div id="progress"></div>
  <header class="navbar" id="navbar">
    <nav class="container nav-inner" aria-label="Main navigation">
      <a href="index.html" class="logo" title="Back to Home">
        <span class="logo-mark"><i class="fa-solid fa-bolt"></i></span>
        <span>Tech<span class="gradient-text">Nova</span></span>
      </a>
      <div class="nav-links" id="navLinks">${links}</div>
      <div class="nav-actions">
        <button class="icon-btn" id="themeToggle" aria-label="Toggle dark / light theme"><i class="fa-solid fa-moon"></i></button>
        <a href="register.html" class="btn btn-primary btn-sm nav-register">Register</a>
        <button class="icon-btn hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks"><i class="fa-solid fa-bars"></i></button>
      </div>
    </nav>
  </header>`;
}

function buildFooter() {
  const slot = document.getElementById('site-footer');
  if (!slot) return;
  const half = Math.ceil(PAGES.length / 2);
  const li = arr => arr.map(p => `<li><a href="${p.href}"><i class="fa-solid ${p.icon}" style="width:18px"></i> ${p.label}</a></li>`).join('');
  slot.outerHTML = `
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="index.html" class="logo"><span class="logo-mark"><i class="fa-solid fa-bolt"></i></span><span>Tech<span class="gradient-text">Nova</span> 2027</span></a>
          <p style="margin-top:14px">A national-level techno-cultural fest celebrating innovation, creativity and collaboration. ${EVENT.datesText}.</p>
          <div class="org-badge"><i class="fa-solid fa-building-columns"></i><span>Organised by <strong>${EVENT.org}</strong><br>in association with <strong>${EVENT.club}</strong></span></div>
        </div>
        <div><h4>Explore</h4><ul>${li(PAGES.slice(0, half))}</ul></div>
        <div><h4>Participate</h4><ul>${li(PAGES.slice(half))}<li><a href="register.html"><i class="fa-solid fa-pen-to-square" style="width:18px"></i> Register</a></li></ul></div>
        <div>
          <h4>Get in touch</h4>
          <ul>
            <li><i class="fa-solid fa-location-dot" style="width:18px;color:var(--secondary)"></i> Graphic Era (Deemed to be University), 566/6 Bell Road, Clement Town, Dehradun, Uttarakhand – 248002</li>
            <li><a href="mailto:${EVENT.email}"><i class="fa-solid fa-envelope" style="width:18px;color:var(--secondary)"></i> ${EVENT.email}</a></li>
            <li><a href="tel:+919876543210"><i class="fa-solid fa-phone" style="width:18px;color:var(--secondary)"></i> +91 98765 43210</a></li>
          </ul>
          <div class="socials" style="justify-content:flex-start;margin-top:14px">
            <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
            <a href="#" aria-label="X / Twitter"><i class="fa-brands fa-x-twitter"></i></a>
            <a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2027 TechNova · ${EVENT.org}, Graphic Era (Deemed to be University)</span>
        <a href="index.html"><i class="fa-solid fa-arrow-left"></i> Back to Event Home</a>
      </div>
    </div>
  </footer>
  ${current !== 'index.html' && current !== '' ? '<a href="index.html" class="fab fab-home show" aria-label="Back to home" title="Back to Home"><i class="fa-solid fa-house"></i></a>' : ''}
  <button class="fab" id="toTop" aria-label="Back to top"><i class="fa-solid fa-arrow-up"></i></button>
  <div id="toast" role="status" aria-live="polite"><i class="fa-solid fa-circle-check"></i><span></span></div>`;
}

buildHeader();
buildFooter();

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

function toast(msg, icon = 'fa-circle-check') {
  const t = $('#toast');
  if (!t) return;
  t.querySelector('span').textContent = msg;
  t.querySelector('i').className = 'fa-solid ' + icon;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2800);
}

function safeStore(key, val) {
  try {
    if (val === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, val);
  } catch (e) { return null; }
}

/* ---------- Loader ---------- */
// Hide as soon as the page structure is ready (don't wait for every image)
const hideLoader = () => { const l = $('#loader'); if (l) setTimeout(() => l.classList.add('hide'), 300); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hideLoader); else hideLoader();

/* ---------- Theme ---------- */
(function theme() {
  const btn = $('#themeToggle');
  const apply = t => {
    document.documentElement.setAttribute('data-theme', t);
    if (btn) btn.innerHTML = `<i class="fa-solid ${t === 'dark' ? 'fa-moon' : 'fa-sun'}"></i>`;
  };
  apply(document.documentElement.getAttribute('data-theme') || 'dark');
  btn && btn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    safeStore('tn-theme', next);
    toast(next === 'dark' ? 'Dark mode on' : 'Light mode on', next === 'dark' ? 'fa-moon' : 'fa-sun');
  });
})();

/* ---------- Navbar, progress, back to top ---------- */
(function nav() {
  const navbar = $('#navbar'), prog = $('#progress'), top = $('#toTop');
  const onScroll = () => {
    const y = window.scrollY;
    navbar && navbar.classList.toggle('scrolled', y > 20);
    const h = document.documentElement.scrollHeight - innerHeight;
    if (prog) prog.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    top && top.classList.toggle('show', y > 500);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  top && top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  const ham = $('#hamburger'), links = $('#navLinks');
  if (ham && links) {
    const setOpen = open => {
      links.classList.toggle('open', open);
      ham.setAttribute('aria-expanded', open);
      ham.innerHTML = `<i class="fa-solid ${open ? 'fa-xmark' : 'fa-bars'}"></i>`;
      document.body.style.overflow = open ? 'hidden' : '';
      navbar.classList.toggle('scrolled', open || scrollY > 20);
    };
    ham.addEventListener('click', () => setOpen(!links.classList.contains('open')));
    $$('a', links).forEach(a => a.addEventListener('click', () => setOpen(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    addEventListener('resize', () => { if (innerWidth > 1180) setOpen(false); });
  }
})();

/* ---------- Reveal on scroll ---------- */
(function reveal() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('visible')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(e => io.observe(e));
})();

/* ---------- Animated counters ---------- */
(function counters() {
  const els = $$('[data-count]');
  if (!els.length) return;
  const run = el => {
    const target = +el.dataset.count, suffix = el.dataset.suffix || '', prefix = el.dataset.prefix || '', dur = 1800, t0 = performance.now();
    const step = t => {
      const p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.floor(target * eased).toLocaleString('en-IN') + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: .5 });
  els.forEach(e => io.observe(e));
})();

/* ---------- Card spotlight & button ripple ---------- */
document.addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.card');
  if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
  c.style.setProperty('--my', (e.clientY - r.top) + 'px');
});
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('.btn');
  if (!b) return;
  const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height);
  const sp = document.createElement('span');
  sp.className = 'ripple';
  sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  b.appendChild(sp);
  setTimeout(() => sp.remove(), 600);
});

/* ---------- Countdowns: <div data-countdown="event|reg"> ---------- */
(function countdowns() {
  const els = $$('[data-countdown]');
  if (!els.length) return;
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    const now = Date.now();
    els.forEach(el => {
      const target = el.dataset.countdown === 'reg' ? EVENT.regClose : EVENT.start;
      let diff = Math.max(0, target - now);
      const d = Math.floor(diff / 864e5); diff -= d * 864e5;
      const h = Math.floor(diff / 36e5); diff -= h * 36e5;
      const m = Math.floor(diff / 6e4); diff -= m * 6e4;
      const s = Math.floor(diff / 1e3);
      if (el.classList.contains('countdown')) {
        el.innerHTML = [['Days', d], ['Hours', h], ['Minutes', m], ['Seconds', s]]
          .map(([l, v]) => `<div class="cd-box"><span class="cd-num">${pad(v)}</span><span class="cd-label">${l}</span></div>`).join('');
      } else {
        el.textContent = target - now <= 0 ? 'Closed' : `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s`;
      }
    });
  };
  tick();
  setInterval(tick, 1000);
})();

/* Fill registration close date anywhere it's referenced */
$$('[data-reg-close]').forEach(el => el.textContent = EVENT.regCloseText);
$$('[data-reg-days]').forEach(el => {
  const d = Math.ceil((EVENT.regClose - Date.now()) / 864e5);
  el.textContent = d > 0 ? `${d} day${d === 1 ? '' : 's'} left` : 'Registrations closed';
});

/* ---------- Typing effect ---------- */
(function typed() {
  const el = $('.typed');
  if (!el) return;
  const words = JSON.parse(el.dataset.words || '[]');
  let wi = 0, ci = 0, del = false;
  const loop = () => {
    const w = words[wi];
    el.textContent = w.slice(0, ci);
    if (!del && ci < w.length) ci++;
    else if (del && ci > 0) ci--;
    else if (!del) { del = true; return setTimeout(loop, 1600); }
    else { del = false; wi = (wi + 1) % words.length; }
    setTimeout(loop, del ? 40 : 85);
  };
  loop();
})();

/* ---------- Particle network (hero) ---------- */
(function particles() {
  const cv = $('#particles');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let W, H, pts = [], mouse = { x: -999, y: -999 };
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.offsetWidth; H = cv.offsetHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(110, Math.floor(W * H / 14000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5,
      r: Math.random() * 2 + .8
    }));
  };
  resize();
  addEventListener('resize', resize);
  cv.parentElement.addEventListener('pointermove', e => {
    const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  cv.parentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const light = document.documentElement.getAttribute('data-theme') === 'light';
    const col = light ? '90,70,200' : '160,180,255';
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      const dxm = p.x - mouse.x, dym = p.y - mouse.y, dm = Math.hypot(dxm, dym);
      if (dm < 120) { p.x += dxm / dm * 1.5; p.y += dym / dm * 1.5; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${col},.8)`; ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) {
          ctx.strokeStyle = `rgba(${col},${(1 - d / 130) * .35})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  };
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) draw();
})();

/* ---------- Tabs (timetable) ---------- */
(function tabs() {
  const btns = $$('.tab-btn');
  if (!btns.length) return;
  const show = id => {
    btns.forEach(b => { const on = b.dataset.tab === id; b.classList.toggle('active', on); b.setAttribute('aria-selected', on); });
    $$('.tab-panel').forEach(p => p.classList.toggle('active', p.id === id));
  };
  btns.forEach(b => b.addEventListener('click', () => show(b.dataset.tab)));

  // highlight the session happening right now (during the event)
  const now = new Date();
  $$('tr[data-start]').forEach(tr => {
    const s = new Date(tr.dataset.start), e = new Date(tr.dataset.end);
    if (now >= s && now < e) {
      tr.classList.add('live-now');
      tr.querySelector('td:last-child').insertAdjacentHTML('beforeend', ' <span class="tag cult">● LIVE</span>');
      show(tr.closest('.tab-panel').id);
    }
  });
})();

/* ---------- Event filters ---------- */
(function filters() {
  const btns = $$('.filter-btn');
  if (!btns.length) return;
  const targets = $$('[data-cat]');
  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(x => x.classList.toggle('active', x === b));
    const f = b.dataset.filter;
    targets.forEach(t => {
      const show = f === 'all' || t.dataset.cat.split(' ').includes(f);
      t.classList.toggle('hidden', !show);
      if (show) { t.classList.remove('visible'); requestAnimationFrame(() => t.classList.add('visible')); }
    });
  }));
})();

/* ---------- Speaker flip on tap (mobile) ---------- */
$$('.flip').forEach(f => {
  f.addEventListener('click', e => { if (!e.target.closest('a')) f.classList.toggle('flipped'); });
  f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.toggle('flipped'); } });
});

/* ---------- FAQ accordion + search ---------- */
(function faq() {
  const items = $$('.faq-item');
  if (!items.length) return;
  items.forEach(it => {
    const q = $('.faq-q', it), a = $('.faq-a', it);
    q.addEventListener('click', () => {
      const open = !it.classList.contains('open');
      items.forEach(o => { if (o !== it) { o.classList.remove('open'); $('.faq-a', o).style.maxHeight = null; $('.faq-q', o).setAttribute('aria-expanded', false); } });
      it.classList.toggle('open', open);
      q.setAttribute('aria-expanded', open);
      a.style.maxHeight = open ? a.scrollHeight + 'px' : null;
    });
  });
  const input = $('#faqSearch'), none = $('.no-results');
  input && input.addEventListener('input', () => {
    const v = input.value.trim().toLowerCase();
    let shown = 0;
    items.forEach(it => {
      const match = it.textContent.toLowerCase().includes(v);
      it.style.display = match ? '' : 'none';
      if (match) shown++;
    });
    $$('.faq-cat').forEach(c => {
      const group = $$('.faq-item', c.nextElementSibling);
      c.style.display = group.some(g => g.style.display !== 'none') ? '' : 'none';
    });
    if (none) none.style.display = shown ? 'none' : 'block';
  });
})();

/* ---------- Gallery lightbox ---------- */
(function gallery() {
  const items = $$('.g-item');
  const lb = $('#lightbox');
  if (!items.length || !lb) return;
  const img = $('img', lb), cap = $('.lb-caption', lb), count = $('.lb-count', lb);
  let idx = 0;
  const visible = () => items.filter(i => !i.classList.contains('hidden'));
  const open = i => {
    const list = visible(); idx = (i + list.length) % list.length;
    const it = list[idx], im = $('img', it);
    img.src = im.dataset.full || im.src; img.alt = im.alt;
    cap.innerHTML = $('figcaption', it).innerHTML;
    count.textContent = `${idx + 1} / ${list.length}`;
    lb.classList.add('open'); document.body.style.overflow = 'hidden';
  };
  const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  items.forEach(it => {
    it.tabIndex = 0;
    it.addEventListener('click', () => open(visible().indexOf(it)));
    it.addEventListener('keydown', e => { if (e.key === 'Enter') open(visible().indexOf(it)); });
  });
  $('.lb-close', lb).addEventListener('click', close);
  $('.lb-prev', lb).addEventListener('click', e => { e.stopPropagation(); open(idx - 1); });
  $('.lb-next', lb).addEventListener('click', e => { e.stopPropagation(); open(idx + 1); });
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') open(idx - 1);
    if (e.key === 'ArrowRight') open(idx + 1);
  });
  let sx = 0;
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) open(idx + (dx < 0 ? 1 : -1));
  });
})();

/* ---------- Copy-to-clipboard for contact details ---------- */
$$('[data-copy]').forEach(b => b.addEventListener('click', e => {
  e.preventDefault();
  const txt = b.dataset.copy;
  (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject())
    .then(() => toast(`Copied: ${txt}`, 'fa-copy'))
    .catch(() => toast(txt, 'fa-circle-info'));
}));

/* ---------- Add to calendar (.ics) ---------- */
$$('[data-ics]').forEach(b => b.addEventListener('click', () => {
  const f = d => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//TechNova//EN', 'BEGIN:VEVENT',
    `UID:technova2027-geu`, `DTSTAMP:${f(new Date())}`,
    `DTSTART:${f(EVENT.start)}`, `DTEND:${f(EVENT.end)}`,
    `SUMMARY:${EVENT.name}`, `LOCATION:${EVENT.venue}`,
    'DESCRIPTION:National-level techno-cultural fest. Details: Graphic Era (Deemed to be University), Dehradun',
    'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = 'TechNova-2027.ics';
  document.body.appendChild(a); a.click(); a.remove();
  toast('Calendar file downloaded', 'fa-calendar-check');
}));

/* ---------- Share button ---------- */
$$('[data-share]').forEach(b => b.addEventListener('click', async () => {
  const data = { title: EVENT.name, text: `Join me at ${EVENT.name} — ${EVENT.datesText}!`, url: location.href.replace(/[^/]*$/, 'index.html') };
  if (navigator.share) { try { await navigator.share(data); } catch (e) { /* cancelled */ } }
  else if (navigator.clipboard) { navigator.clipboard.writeText(data.url).then(() => toast('Link copied to clipboard', 'fa-link')); }
}));

/* ---------- Confetti ---------- */
function confetti() {
  const cv = document.createElement('canvas');
  cv.id = 'confetti'; document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  cv.width = innerWidth; cv.height = innerHeight;
  const colors = ['#7c5cff', '#00d4ff', '#ff4fd8', '#22c55e', '#ffb547', '#ffffff'];
  const ps = Array.from({ length: 180 }, () => ({
    x: innerWidth / 2, y: innerHeight / 2,
    vx: (Math.random() - .5) * 18, vy: Math.random() * -18 - 4,
    w: Math.random() * 8 + 4, h: Math.random() * 12 + 6,
    rot: Math.random() * 360, vr: (Math.random() - .5) * 14,
    c: colors[Math.floor(Math.random() * colors.length)]
  }));
  let frame = 0;
  const step = () => {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ps.forEach(p => {
      p.vy += .45; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    });
    if (++frame < 220) requestAnimationFrame(step); else cv.remove();
  };
  step();
}

/* ---------- Registration form ---------- */
(function registration() {
  const form = $('#regForm');
  if (!form) return;

  // registration closed?
  if (Date.now() > EVENT.regClose) {
    $('.closed-note').style.display = 'block';
    $$('input,select,textarea,button', form).forEach(el => el.disabled = true);
  }

  // Date of birth: participants must be 16–35 years old
  const dob = $('#dob');
  const today = new Date();
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  dob.max = iso(new Date(today.getFullYear() - 16, today.getMonth(), today.getDate()));
  dob.min = iso(new Date(today.getFullYear() - 35, today.getMonth(), today.getDate()));

  // Pre-select event if coming from events page (register.html?event=hackathon)
  const pre = new URLSearchParams(location.search).get('event');
  if (pre && $(`#event option[value="${pre}"]`)) $('#event').value = pre;

  // Team size depends on selected event
  const TEAM = { hackathon: [2, 4], codewars: [1, 1], robowars: [2, 5], quiz: [2, 2], design: [1, 1], ideathon: [2, 4], gaming: [1, 5], workshop: [1, 1], photography: [1, 1] };
  const team = $('#teamSize'), ev = $('#event');
  const updateTeam = () => {
    const r = TEAM[ev.value] || [1, 5];
    team.innerHTML = '<option value="">Select team size</option>';
    for (let i = r[0]; i <= r[1]; i++) team.innerHTML += `<option value="${i}">${i === 1 ? 'Solo (1)' : i + ' members'}</option>`;
    if (r[0] === r[1]) team.value = r[0];
  };
  ev.addEventListener('change', updateTeam);
  updateTeam();

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRe = /^[6-9]\d{9}$/;

  const rules = {
    fullName: v => !v.trim() ? 'Please enter your full name.' : v.trim().length < 3 ? 'Name must be at least 3 characters.' : !/^[a-zA-Z .'-]+$/.test(v.trim()) ? 'Name can only contain letters.' : '',
    email: v => !v.trim() ? 'Email address is required.' : !emailRe.test(v.trim()) ? 'Please enter a valid email (e.g. name@college.edu).' : '',
    phone: v => !v.trim() ? 'Phone number is required.' : !phoneRe.test(v.replace(/\D/g, '').slice(-10)) || v.replace(/\D/g, '').length < 10 ? 'Enter a valid 10-digit mobile number.' : '',
    dob: v => {
      if (!v) return 'Please select your date of birth.';
      if (v > dob.max || v < dob.min) return 'Participants must be between 16 and 35 years old.';
      return '';
    },
    college: v => !v.trim() ? 'College / institution name is required.' : '',
    course: v => !v ? 'Please select your year of study.' : '',
    event: v => !v ? 'Please choose an event to participate in.' : '',
    teamSize: v => !v ? 'Please select your team size.' : '',
    gender: () => !$('input[name="gender"]:checked', form) ? 'Please select an option.' : '',
    agree: () => !$('#agree').checked ? 'You must accept the participation guidelines.' : ''
  };

  const validate = name => {
    const field = form.querySelector(`[data-field="${name}"]`);
    const input = form.elements[name];
    const value = input && input.value !== undefined ? input.value : '';
    const msg = rules[name](value);
    field.classList.toggle('invalid', !!msg);
    field.classList.toggle('valid', !msg && name !== 'gender' && name !== 'agree');
    $('.error', field).textContent = msg;
    return !msg;
  };

  // progress bar
  const bar = $('#formProgress'), pct = $('#formPct');
  const updateProgress = () => {
    const names = Object.keys(rules);
    const ok = names.filter(n => !rules[n](form.elements[n] && form.elements[n].value !== undefined ? form.elements[n].value : '')).length;
    const p = Math.round(ok / names.length * 100);
    bar.style.width = p + '%'; pct.textContent = p + '%';
  };

  Object.keys(rules).forEach(n => {
    const els = $$(`[name="${n}"]`, form);
    els.forEach(el => {
      el.addEventListener('blur', () => { if (el.type !== 'radio' && el.type !== 'checkbox') validate(n); });
      el.addEventListener('change', () => { validate(n); updateProgress(); });
      el.addEventListener('input', () => {
        if (el.closest('.field').classList.contains('invalid')) validate(n);
        updateProgress();
      });
    });
  });
  updateProgress();

  form.addEventListener('submit', e => {
    e.preventDefault();
    const results = Object.keys(rules).map(validate);
    if (results.includes(false)) {
      const first = $('.field.invalid', form);
      first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const inp = $('input,select', first); inp && setTimeout(() => inp.focus({ preventScroll: true }), 400);
      toast('Please fix the highlighted fields', 'fa-triangle-exclamation');
      return;
    }

    const id = 'TN27-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    const evName = ev.options[ev.selectedIndex].text;
    const data = {
      id, name: form.fullName.value.trim(), email: form.email.value.trim(),
      event: evName, team: team.options[team.selectedIndex].text, college: form.college.value.trim(),
      at: new Date().toISOString()
    };
    try {
      const all = JSON.parse(localStorage.getItem('tn-registrations') || '[]');
      all.push(data); localStorage.setItem('tn-registrations', JSON.stringify(all));
    } catch (err) { /* storage unavailable — fine */ }

    $('#ticket').innerHTML = `
      <div><span>Registration ID</span><span class="tid">${id}</span></div>
      <div><span>Name</span><span>${escapeHTML(data.name)}</span></div>
      <div><span>Email</span><span>${escapeHTML(data.email)}</span></div>
      <div><span>Event</span><span>${escapeHTML(evName)}</span></div>
      <div><span>Team</span><span>${escapeHTML(data.team)}</span></div>
      <div><span>Dates</span><span>${EVENT.datesText}</span></div>`;
    $('#modalName').textContent = data.name.split(' ')[0];
    $('#successModal').classList.add('open');
    confetti();
    form.reset();
    $$('.field', form).forEach(f => f.classList.remove('valid', 'invalid'));
    updateTeam(); updateProgress();
  });

  form.addEventListener('reset', () => setTimeout(() => {
    $$('.field', form).forEach(f => f.classList.remove('valid', 'invalid'));
    updateTeam(); updateProgress();
  }));

  const modal = $('#successModal');
  $$('[data-close-modal]').forEach(b => b.addEventListener('click', () => modal.classList.remove('open')));
  modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
  addEventListener('keydown', e => { if (e.key === 'Escape') modal.classList.remove('open'); });
})();

function escapeHTML(s) {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- Contact form (coordinators page) ---------- */
(function contactForm() {
  const f = $('#contactForm');
  if (!f) return;
  f.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    $$('[data-field]', f).forEach(field => {
      const inp = $('input,textarea', field), v = inp.value.trim();
      let msg = !v ? 'This field is required.' : '';
      if (!msg && inp.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'Please enter a valid email.';
      field.classList.toggle('invalid', !!msg);
      $('.error', field).textContent = msg;
      if (msg) ok = false;
    });
    if (!ok) return toast('Please fill in all fields correctly', 'fa-triangle-exclamation');
    f.reset();
    toast('Message sent! We will reply within 24 hours.');
  });
})();
