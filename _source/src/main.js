import emailjs from '@emailjs/browser';
import {
  isValidEmail, safeAssetPath, safeExternalUrl, digitsOnly, str, arr, clampNumber,
  getPath, el, initials, storage,
} from './lib.js';

const $ = (id) => document.getElementById(id);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pageLoadedAt = Date.now();
let content = null;

/* ---------------- Content loading ---------------- */

async function loadContent() {
  const res = await fetch('data/content.json', { cache: 'no-cache', credentials: 'same-origin' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (!data || typeof data !== 'object') throw new Error('Invalid content');
  return data;
}

function bindText(data) {
  document.querySelectorAll('[data-bind]').forEach((node) => {
    const value = getPath(data, node.dataset.bind);
    node.textContent = str(value, 2000);
  });
  const title = str(getPath(data, 'site.title'), 200);
  if (title) document.title = title;
  $('year').textContent = String(new Date().getFullYear());
  const logoVersion = Math.floor(Number(getPath(data, 'site.logoVersion')));
  if (logoVersion > 0) {
    document.querySelectorAll('.brand-mark').forEach((img) => { img.src = `icon-192.png?v=${logoVersion}`; });
  }
}

function renderStats(target, stats) {
  target.replaceChildren(...arr(stats).slice(0, 6).map((s) => el('div', {}, [
    el('dt', { text: str(s && s.label, 40) }),
    el('dd', { text: str(s && s.value, 20) }),
  ])));
  target.hidden = target.children.length === 0;
}

function renderProjects(projects) {
  const grid = $('projectGrid');
  const items = arr(projects).filter((p) => p && typeof p === 'object');
  if (!items.length) {
    grid.replaceChildren(el('li', { className: 'empty-note', text: 'New projects are coming soon.' }));
    return;
  }
  grid.replaceChildren(...items.map((p, index) => {
    const thumb = safeAssetPath(p.thumb) || safeAssetPath(arr(p.images)[0]);
    const button = el('button', {
      className: 'project-open', type: 'button',
      onclick: () => openProject(p),
    }, [
      el('span', { className: 'project-thumb' }, [
        thumb ? el('img', {
          src: thumb, alt: '', loading: index < 3 ? 'eager' : 'lazy', decoding: 'async', width: '800', height: '500',
        }) : null,
        el('span', { className: 'project-overlay', 'aria-hidden': 'true' }, [el('span', { text: 'View details →' })]),
      ]),
      el('span', { className: 'project-info' }, [
        el('span', { className: 'project-title', text: str(p.title, 120) }),
        el('span', { className: 'project-summary', text: str(p.summary, 300) }),
        el('span', { className: 'tags' }, arr(p.tags).slice(0, 8).map((t) => el('span', { className: 'tag', text: str(t, 30) }))),
      ]),
    ]);
    return el('li', {}, [el('article', { className: 'project-card reveal' }, [button])]);
  }));
}

function renderSkills(skills) {
  $('skillList').replaceChildren(...arr(skills).slice(0, 20).map((s) => {
    const level = clampNumber(s && s.level, 0, 100, 0);
    const fill = el('div', { className: 'skill-fill' });
    fill.dataset.level = String(level);
    return el('li', { className: 'skill' }, [
      el('div', { className: 'skill-head' }, [
        el('span', { text: str(s && s.name, 60) }),
        el('span', { className: 'skill-value', text: `${level}%` }),
      ]),
      el('div', {
        className: 'skill-track', role: 'progressbar', 'aria-label': str(s && s.name, 60),
        'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(level),
      }, [fill]),
    ]);
  }));
}

function renderServices(services) {
  $('serviceGrid').replaceChildren(...arr(services).slice(0, 12).map((s) => el('li', {}, [
    el('div', { className: 'service reveal' }, [
      el('div', { className: 'service-icon', 'aria-hidden': 'true', text: str(s && s.icon, 4) || '◈' }),
      el('h3', { className: 'service-title', text: str(s && s.title, 80) }),
      el('p', { className: 'service-text', text: str(s && s.text, 300) }),
    ]),
  ])));
}

function renderTestimonials(list) {
  const items = arr(list).slice(0, 12);
  $('testimonials').hidden = items.length === 0;
  $('testimonialGrid').replaceChildren(...items.map((t) => el('li', {}, [
    el('figure', { className: 'testimonial reveal' }, [
      el('div', { className: 'testimonial-mark', 'aria-hidden': 'true', text: '“' }),
      el('blockquote', { className: 'testimonial-quote' }, [el('p', { text: str(t && t.quote, 600) })]),
      el('figcaption', { className: 'testimonial-person' }, [
        el('span', { className: 'avatar', 'aria-hidden': 'true', text: initials(t && t.name) }),
        el('span', {}, [
          el('span', { className: 'person-name', text: str(t && t.name, 80) }),
          el('br'),
          el('span', { className: 'person-role', text: str(t && t.role, 120) }),
        ]),
      ]),
    ]),
  ])));
}

function renderContact(data) {
  const email = isValidEmail(getPath(data, 'contact.email')) ? String(data.contact.email).trim() : '';
  for (const link of [$('contactEmail'), $('aboutEmail')]) {
    link.textContent = email;
    if (email) link.href = `mailto:${encodeURI(email)}`;
    link.closest('li, p').hidden = !email;
  }
  const wa = digitsOnly(getPath(data, 'contact.whatsapp'));
  $('whatsappItem').hidden = wa.length < 6;
  if (wa.length >= 6) $('whatsappLink').href = `https://wa.me/${wa}`;

  $('socialLinks').replaceChildren(...arr(data.social).slice(0, 12).map((s) => {
    const url = safeExternalUrl(s && s.url);
    if (!url) return null;
    return el('li', {}, [el('a', {
      href: url, target: '_blank', rel: 'noopener noreferrer', text: str(s.label, 40) || 'Link',
    })]);
  }).filter(Boolean));
}

function render(data) {
  bindText(data);
  renderStats($('heroStats'), getPath(data, 'hero.stats'));
  renderStats($('aboutStats'), getPath(data, 'hero.stats'));
  renderProjects(data.projects);
  renderSkills(getPath(data, 'about.skills'));
  renderServices(data.services);
  renderTestimonials(data.testimonials);
  renderContact(data);
  setupFeaturedModel(getPath(data, 'viewer.featuredModel'));
}

/* ---------------- Project dialog ---------------- */

const dialog = $('projectDialog');

function openProject(p) {
  const title = str(p.title, 120);
  $('dialogTitle').textContent = title;
  const images = arr(p.images).map((src) => safeAssetPath(src)).filter(Boolean);
  $('dialogImages').replaceChildren(...(images.length
    ? images.map((src, i) => el('img', { src, alt: `${title}, image ${i + 1} of ${images.length}`, loading: 'lazy', decoding: 'async' }))
    : [el('p', { className: 'empty-note', text: 'No images yet.' })]));
  $('dialogText').textContent = str(p.details || p.summary, 3000);
  const client = str(p.client, 120);
  $('dialogClient').replaceChildren(...(client ? [el('strong', { text: 'Client: ' }), client] : []));
  $('dialogClient').hidden = !client;
  const tags = arr(p.tags).map((t) => str(t, 30)).filter(Boolean);
  $('dialogTags').replaceChildren(...(tags.length ? [el('strong', { text: 'Tools: ' }), tags.join(', ')] : []));
  $('dialogTags').hidden = !tags.length;

  document.documentElement.classList.remove('has-cursor');
  document.body.classList.add('dialog-open');
  dialog.scrollTop = 0;
  dialog.showModal();
}

dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  if (cursorEnabled) document.documentElement.classList.add('has-cursor');
});
$('dialogClose').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => {
  if (e.target === dialog || e.target.classList.contains('container')) dialog.close();
});

/* ---------------- Navigation ---------------- */

const menuToggle = $('menuToggle');
const navLinks = $('navLinks');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.querySelector('.sr-only').textContent = open ? 'Close menu' : 'Open menu';
  navLinks.classList.toggle('is-open', open);
}
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
navLinks.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navLinks.classList.contains('is-open')) { setMenu(false); menuToggle.focus(); }
});
document.addEventListener('click', (e) => {
  if (navLinks.classList.contains('is-open') && !e.target.closest('.nav')) setMenu(false);
});
window.matchMedia('(min-width: 861px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

function setupActiveNav() {
  if (!('IntersectionObserver' in window)) return;
  const links = [...navLinks.querySelectorAll('a[href^="#"]:not(.nav-cta)')];
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['work', 'viewer', 'about', 'services', 'contact'].forEach((id) => { const s = $(id); if (s) io.observe(s); });
}

/* ---------------- Visual effects ---------------- */

let cursorEnabled = false;

function setupCursor() {
  if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
  const dot = $('cursorDot');
  const ring = $('cursorRing');
  let x = -100; let y = -100; let rx = -100; let ry = -100; let raf = 0;
  const loop = () => {
    rx += (x - rx) * 0.2; ry += (y - ry) * 0.2;
    dot.style.transform = `translate(${x}px, ${y}px)`;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.5 ? requestAnimationFrame(loop) : 0;
  };
  window.addEventListener('mousemove', (e) => {
    if (!cursorEnabled) {
      cursorEnabled = true;
      if (!dialog.open) document.documentElement.classList.add('has-cursor');
    }
    x = e.clientX; y = e.clientY;
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });
  document.addEventListener('mouseover', (e) => {
    ring.classList.toggle('is-hover', Boolean(e.target.closest('a, button, label, .project-open')));
  });
  document.documentElement.addEventListener('mouseleave', () => { x = -100; y = -100; if (!raf) raf = requestAnimationFrame(loop); });
}

function setupParticles() {
  if (reducedMotion) return;
  const box = $('particles');
  const count = window.innerWidth < 600 ? 12 : 22;
  for (let i = 0; i < count; i += 1) {
    const p = document.createElement('span');
    p.className = 'particle';
    const size = 2 + Math.random() * 3;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${9 + Math.random() * 13}s`;
    p.style.animationDelay = `${-Math.random() * 20}s`;
    box.append(p);
  }
}

function setupProgressBar() {
  const bar = $('progressBar');
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

function setupReveal() {
  const nodes = document.querySelectorAll('.reveal');
  const fills = document.querySelectorAll('.skill-fill');
  const showFill = (f) => { f.style.transform = `scaleX(${Number(f.dataset.level) / 100})`; };
  if (reducedMotion || !('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-visible'));
    fills.forEach(showFill);
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (entry.target.classList.contains('skill-fill')) showFill(entry.target);
      else entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  nodes.forEach((n) => io.observe(n));
  fills.forEach((f) => io.observe(f));
}

/* ---------------- Contact form (EmailJS) ---------------- */

const COOLDOWN_MS = 30_000;
const MAX_PER_HOUR = 5;

function setStatus(text, kind) {
  const s = $('cfStatus');
  s.textContent = text;
  s.className = `form-status${kind ? ` is-${kind}` : ''}`;
}

function recentSends() {
  try {
    const list = JSON.parse(storage.get('cf_sends') || '[]');
    return Array.isArray(list) ? list.filter((t) => typeof t === 'number' && Date.now() - t < 3_600_000) : [];
  } catch { return []; }
}

function fallbackEmailText() {
  const email = isValidEmail(getPath(content, 'contact.email')) ? content.contact.email : '';
  return email ? ` You can also email me directly at ${email}.` : '';
}

function setupContactForm() {
  const form = $('contactForm');
  const fields = {
    first: $('cfFirst'), last: $('cfLast'), email: $('cfEmail'), subject: $('cfSubject'), message: $('cfMessage'),
  };
  let sending = false;

  const markInvalid = (input, invalid) => {
    if (invalid) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  };
  Object.values(fields).forEach((input) => input.addEventListener('input', () => markInvalid(input, false)));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;

    const first = fields.first.value.trim();
    const last = fields.last.value.trim();
    const email = fields.email.value.trim();
    const subject = fields.subject.value.trim();
    const message = fields.message.value.trim();

    const errors = [];
    if (!first) { errors.push('your first name'); markInvalid(fields.first, true); }
    if (!isValidEmail(email)) { errors.push('a valid email address'); markInvalid(fields.email, true); }
    if (message.length < 10) { errors.push('a message of at least 10 characters'); markInvalid(fields.message, true); }
    if (errors.length) {
      setStatus(`Please enter ${errors.join(', ')}.`, 'error');
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }

    // Bot traps: hidden honeypot field and instant submissions are silently ignored.
    if ($('cfWebsite').value || Date.now() - pageLoadedAt < 2500) {
      setStatus('Thank you! Your message has been sent.', 'success');
      form.reset();
      return;
    }

    const sends = recentSends();
    const last1 = sends.length ? Math.max(...sends) : 0;
    if (Date.now() - last1 < COOLDOWN_MS) {
      setStatus(`Please wait ${Math.ceil((COOLDOWN_MS - (Date.now() - last1)) / 1000)} seconds before sending another message.`, 'error');
      return;
    }
    if (sends.length >= MAX_PER_HOUR) {
      setStatus(`You have sent several messages already. Please try again later.${fallbackEmailText()}`, 'error');
      return;
    }

    const cfg = (content && content.emailjs) || {};
    const publicKey = str(cfg.publicKey, 100).trim();
    const serviceId = str(cfg.serviceId, 100).trim();
    const templateId = str(cfg.templateId, 100).trim();
    if (!publicKey || !serviceId || !templateId) {
      setStatus(`The contact form is not available right now.${fallbackEmailText()}`, 'error');
      return;
    }

    sending = true;
    const button = $('cfSubmit');
    button.disabled = true;
    setStatus('Sending…');
    const fullName = `${first} ${last}`.trim();
    try {
      await emailjs.send(serviceId, templateId, {
        name: fullName,
        from_name: fullName,
        email,
        from_email: email,
        reply_to: email,
        title: subject || 'Portfolio contact',
        subject: subject || 'Portfolio contact',
        message,
        time: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }),
      }, { publicKey });
      storage.set('cf_sends', JSON.stringify([...sends, Date.now()]));
      form.reset();
      setStatus('Thank you! Your message has been sent. I will reply soon.', 'success');
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn('EmailJS error', err && (err.status || ''), err && (err.text || err.message || ''));
      setStatus(`Sorry, your message could not be sent. Please try again in a moment.${fallbackEmailText()}`, 'error');
    } finally {
      sending = false;
      button.disabled = false;
    }
  });
}

/* ---------------- 3D viewer shell (engine is lazy-loaded) ---------------- */

let viewerPromise = null;
let viewer = null;
let featuredUrl = null;
let autoRotate = true;
const MAX_MODEL_BYTES = 200 * 1024 * 1024;

function viewerUi(state, text) {
  $('viewerDrop').hidden = state !== 'empty';
  $('viewerLoading').hidden = state !== 'loading';
  $('viewerBar').hidden = state !== 'ready';
  if (text) $('viewerLoadingText').textContent = text;
}

function viewerProgress(fraction) {
  $('viewerProgress').style.transform = `scaleX(${Math.max(0, Math.min(1, fraction))})`;
}

let viewerErrorTimer = 0;
function viewerError(message) {
  const box = $('viewerError');
  box.textContent = message;
  box.hidden = !message;
  clearTimeout(viewerErrorTimer);
  if (message && viewer && viewer.hasModel()) viewerErrorTimer = setTimeout(() => { box.hidden = true; }, 8000);
}

async function getViewer() {
  if (!viewerPromise) {
    viewerPromise = import('./viewer.js').then((m) => m.createViewer($('viewerCanvas')));
    viewerPromise.catch(() => { viewerPromise = null; });
  }
  viewer = await viewerPromise;
  return viewer;
}

async function runLoad(task) {
  viewerError('');
  viewerUi('loading', 'Loading 3D engine…');
  viewerProgress(0.1);
  const hadModel = Boolean(viewer && viewer.hasModel());
  try {
    const v = await getViewer();
    $('viewerLoadingText').textContent = 'Loading model…';
    await task(v);
    v.setAutoRotate(autoRotate);
    viewerProgress(1);
    viewerUi('ready');
  } catch (err) {
    viewerUi(hadModel ? 'ready' : 'empty');
    viewerError(err && err.userMessage ? err.userMessage : 'This model could not be opened. Please try a different .glb or .gltf file.');
    // eslint-disable-next-line no-console
    console.warn('3D viewer:', err);
  }
}

function handleFiles(fileList) {
  const files = [...(fileList || [])];
  if (!files.length) return;
  const total = files.reduce((n, f) => n + f.size, 0);
  if (total > MAX_MODEL_BYTES) {
    viewerError('These files are too large (limit 200 MB).');
    return;
  }
  if (!files.some((f) => /\.(glb|gltf)$/i.test(f.name))) {
    viewerError('Please choose a .glb or .gltf file.');
    return;
  }
  runLoad((v) => v.loadFiles(files, (p) => viewerProgress(0.2 + p * 0.7)));
}

function setupViewer() {
  const box = $('viewerBox');
  for (const id of ['viewerFile', 'viewerFile2']) {
    $(id).addEventListener('change', (e) => { handleFiles(e.target.files); e.target.value = ''; });
  }
  box.addEventListener('dragover', (e) => { e.preventDefault(); box.classList.add('is-dragover'); });
  box.addEventListener('dragleave', (e) => { if (!box.contains(e.relatedTarget)) box.classList.remove('is-dragover'); });
  box.addEventListener('drop', (e) => {
    e.preventDefault();
    box.classList.remove('is-dragover');
    handleFiles(e.dataTransfer && e.dataTransfer.files);
  });
  $('viewerAuto').addEventListener('click', () => {
    autoRotate = !autoRotate;
    if (viewer) viewer.setAutoRotate(autoRotate);
    $('viewerAuto').setAttribute('aria-pressed', String(autoRotate));
    $('viewerAuto').classList.toggle('chip-active', autoRotate);
  });
  $('viewerReset').addEventListener('click', () => { if (viewer) viewer.reset(); });
  $('viewerFeatured').addEventListener('click', () => {
    if (featuredUrl) runLoad((v) => v.loadUrl(featuredUrl, (p) => viewerProgress(0.2 + p * 0.7)));
  });
}

function setupFeaturedModel(path) {
  featuredUrl = safeAssetPath(path, { allowHttps: false });
  $('viewerFeatured').hidden = !featuredUrl;
  if (!featuredUrl || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      io.disconnect();
      if (!viewer || !viewer.hasModel()) $('viewerFeatured').click();
    }
  }, { rootMargin: '200px 0px' });
  io.observe($('viewerBox'));
}

/* ---------------- Start ---------------- */

setupCursor();
setupParticles();
setupProgressBar();
setupActiveNav();
setupContactForm();
setupViewer();

loadContent()
  .then((data) => {
    content = data;
    render(data);
    setupReveal();
  })
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.warn('Content failed to load:', err);
    $('loadError').hidden = false;
  });
