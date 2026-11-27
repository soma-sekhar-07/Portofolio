(() => {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- Hero: boot lines ---------- */
  const bootLines = [
    'Initializing developer portfolio...',
    'Loading skills...',
    'Exploring technology...',
    'Building the future with code.'
  ];
  const bootEl = $('#boot-text');

  async function runBoot() {
    if (!bootEl) return;
    if (reduceMotion) { bootEl.textContent = bootLines.map((l) => '$ ' + l).join('\n'); return; }
    let out = '';
    for (const line of bootLines) {
      out += '$ ';
      for (const ch of line) {
        out += ch;
        bootEl.textContent = out;
        await sleep(26);
      }
      out += '\n';
      bootEl.textContent = out;
      await sleep(280);
    }
    bootEl.textContent = out.trimEnd();
  }

  /* ---------- Hero: animated code ---------- */
  const codeSegments = [
    ['c', '# auth.py\n'],
    ['k', 'from'], ['', ' flask '], ['k', 'import'], ['', ' request, jsonify\n'],
    ['k', 'import'], ['', ' bcrypt, jwt\n\n'],
    ['f', '@app.route'], ['', '('], ['s', '"/login"'], ['', ', methods=['], ['s', '"POST"'], ['', '])\n'],
    ['k', 'def'], ['f', ' login'], ['', '():\n'],
    ['', '    data = request.get_json()\n'],
    ['c', '    # validate input\n'],
    ['c', '    # check bcrypt hash\n'],
    ['', '    token = jwt.encode(payload, key)\n'],
    ['k', '    return'], ['', ' jsonify(token=token)\n']
  ];
  const codeEl = $('#code-stream');

  async function runCode() {
    if (!codeEl) return;
    const make = (cls) => {
      const span = document.createElement('span');
      if (cls) span.className = 'tk-' + cls;
      codeEl.appendChild(span);
      return span;
    };
    if (reduceMotion) {
      codeSegments.forEach(([c, t]) => { make(c).textContent = t; });
      return;
    }
    await sleep(900);
    for (const [cls, text] of codeSegments) {
      const span = make(cls);
      for (const ch of text) {
        span.textContent += ch;
        await sleep(ch === '\n' ? 90 : 22);
      }
    }
  }

  /* ---------- Mobile nav ---------- */
  const toggle = $('.nav-toggle');
  const menu = $('#nav-menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
  });
  window.addEventListener('resize', () => { if (window.innerWidth >= 860) setMenu(false); });

  /* ---------- Active nav link ---------- */
  const navLinks = $$('[data-nav]');
  const sections = navLinks.map((a) => document.getElementById(a.dataset.nav)).filter(Boolean);
  function setActive(id) {
    navLinks.forEach((a) => {
      const on = a.dataset.nav === id;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Scroll reveal ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); } });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Back to top ---------- */
  const toTop = $('#to-top');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { toTop.classList.toggle('show', window.scrollY > 600); ticking = false; });
  }, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* ---------- Contact form ---------- */
  const form = $('#contact-form');
  const status = $('#form-status');
  const OWNER_EMAIL = 'somasekharannavarapu@gmail.com';

  function say(msg, kind) { status.textContent = msg; status.className = 'form-status ' + (kind || ''); }

  function buildMailto(d) {
    const body = `${d.message}\n\n— ${d.name} (${d.email})`;
    return `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.elements._gotcha.value) return; // bot trap
    const d = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      subject: form.elements.subject.value.trim(),
      message: form.elements.message.value.trim()
    };
    let firstBad = null;
    $$('.field', form).forEach((f) => f.classList.remove('invalid'));
    ['name', 'email', 'subject', 'message'].forEach((k) => {
      const bad = !d[k] || (k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d[k]));
      if (bad) { const el = form.elements[k]; el.closest('.field').classList.add('invalid'); firstBad = firstBad || el; }
    });
    if (firstBad) { say('Please fill in every field with a valid email address.', 'err'); firstBad.focus(); return; }

    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      // No email service configured: hand the message to the visitor's email app. Nothing is sent from here.
      say('Opening your email app with your message. If nothing opens, email ' + OWNER_EMAIL + ' directly.', '');
      window.location.href = buildMailto(d);
      return;
    }

    const btn = $('button[type="submit"]', form);
    btn.disabled = true;
    say('Sending…', '');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(d)
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      form.reset();
      say('Message sent. Thank you, I will reply soon.', 'ok');
    } catch (err) {
      say('Your message could not be sent. Please email ' + OWNER_EMAIL + ' directly.', 'err');
      $('#mailto-fallback').href = buildMailto(d);
    } finally {
      btn.disabled = false;
    }
  });

  runBoot();
  runCode();
})();
