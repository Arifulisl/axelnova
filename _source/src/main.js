// Interactivity for the statically generated pages. All content is already in the HTML;
// this script only adds behaviour. Data comes from <script type="application/json" id="pageData">.
import emailjs from '@emailjs/browser';
import { isValidEmail, safeExternalUrl, storage, el } from './lib.js';

const $ = (id) => document.getElementById(id);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pageLoadedAt = Date.now();

let data = {};
try { data = JSON.parse(($('pageData') || {}).textContent || '{}') || {}; } catch { data = {}; }
const ROOT = typeof data.root === 'string' ? data.root : '';

/* ---------------- Navigation ---------------- */

function setupMenu() {
  const toggle = $('menuToggle');
  const links = $('navLinks');
  if (!toggle || !links) return;
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.sr-only').textContent = open ? 'Close menu' : 'Open menu';
    links.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && links.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (links.classList.contains('is-open') && !e.target.closest('.nav')) setMenu(false);
  });
  window.matchMedia('(min-width: 861px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  if (!('IntersectionObserver' in window)) return;
  const anchors = [...links.querySelectorAll('a[href^="#"]:not(.nav-cta)')];
  if (!anchors.length) return;
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      anchors.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  anchors.forEach((a) => { const s = $(a.getAttribute('href').slice(1)); if (s) io.observe(s); });
}

/* ---------------- Visual effects ---------------- */

function setupCursor() {
  const dot = $('cursorDot');
  const ring = $('cursorRing');
  if (!dot || reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
  let enabled = false;
  let x = -100; let y = -100; let rx = -100; let ry = -100; let raf = 0;
  const loop = () => {
    rx += (x - rx) * 0.2; ry += (y - ry) * 0.2;
    dot.style.transform = `translate(${x}px, ${y}px)`;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.5 ? requestAnimationFrame(loop) : 0;
  };
  window.addEventListener('mousemove', (e) => {
    if (!enabled) { enabled = true; if (!document.querySelector('dialog[open]')) document.documentElement.classList.add('has-cursor'); }
    x = e.clientX; y = e.clientY;
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });
  document.addEventListener('mouseover', (e) => {
    ring.classList.toggle('is-hover', Boolean(e.target.closest('a, button, label, summary')));
  });
  document.documentElement.addEventListener('mouseleave', () => { x = -100; y = -100; if (!raf) raf = requestAnimationFrame(loop); });
  // The custom cursor is hidden while a modal dialog is open (dialogs live in the top layer).
  new MutationObserver(() => {
    document.documentElement.classList.toggle('has-cursor', enabled && !document.querySelector('dialog[open]'));
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
}

function setupParticles() {
  const box = $('particles');
  if (!box || reducedMotion) return;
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
  if (!bar) return;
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
  const showFill = (f) => { f.style.transform = `scaleX(${Math.min(100, Math.max(0, Number(f.dataset.level) || 0)) / 100})`; };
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

/* ---------------- Project filters ---------------- */

function setupFilters() {
  const chips = [...document.querySelectorAll('[data-filter]')];
  const items = [...document.querySelectorAll('.project-item')];
  if (!chips.length) return;
  const apply = (id) => {
    chips.forEach((c) => {
      const on = c.dataset.filter === id;
      c.classList.toggle('chip-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    let shown = 0;
    items.forEach((it) => {
      const vis = id === 'all' || it.dataset.category === id;
      it.hidden = !vis;
      if (vis) { shown += 1; const card = it.querySelector('.reveal'); if (card) card.classList.add('is-visible'); }
    });
    const empty = $('filterEmpty');
    if (empty) empty.hidden = shown > 0;
  };
  chips.forEach((c) => c.addEventListener('click', () => apply(c.dataset.filter)));
}

/* ---------------- Before / after slider ---------------- */

function setupCompare() {
  document.querySelectorAll('[data-compare]').forEach((box) => {
    const range = box.querySelector('.compare-range');
    const before = box.querySelector('.compare-before');
    const line = box.querySelector('.compare-line');
    const update = () => {
      const v = Math.min(100, Math.max(0, Number(range.value) || 0));
      before.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
      line.style.left = `${v}%`;
    };
    range.addEventListener('input', update);
    update();
  });
}

/* ---------------- Lite YouTube ---------------- */

function setupVideos() {
  document.querySelectorAll('[data-video]').forEach((box) => {
    const id = box.dataset.video;
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    box.querySelector('.video-play').addEventListener('click', () => {
      const frame = el('iframe', {
        src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
        title: 'Project video',
        allow: 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen',
        allowFullscreen: true,
        referrerPolicy: 'strict-origin-when-cross-origin',
      });
      box.replaceChildren(frame);
      box.classList.add('is-playing');
      frame.focus();
    });
  });
}

/* ---------------- Gallery lightbox ---------------- */

function setupLightbox() {
  const dlg = $('lightbox');
  const items = [...document.querySelectorAll('.gallery-item')];
  if (!dlg || !items.length) return;
  const img = dlg.querySelector('.lightbox-img');
  let index = 0;
  let opener = null;
  const show = (i) => {
    index = (i + items.length) % items.length;
    const src = items[index].dataset.full;
    img.src = src;
    img.alt = items[index].querySelector('img').alt;
  };
  const multi = items.length > 1;
  dlg.querySelectorAll('.lightbox-nav').forEach((b) => { b.hidden = !multi; });
  items.forEach((it, i) => it.addEventListener('click', () => {
    opener = it;
    show(i);
    dlg.showModal();
    document.body.classList.add('dialog-open');
  }));
  dlg.querySelector('.lightbox-prev').addEventListener('click', () => show(index - 1));
  dlg.querySelector('.lightbox-next').addEventListener('click', () => show(index + 1));
  dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', (e) => {
    if (!multi) return;
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  dlg.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    img.src = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
    if (opener) opener.focus();
  });
}

/* ---------------- Contact / quote form (EmailJS) ---------------- */

const COOLDOWN_MS = 30_000;
const MAX_PER_HOUR = 5;

function recentSends() {
  try {
    const list = JSON.parse(storage.get('cf_sends') || '[]');
    return Array.isArray(list) ? list.filter((t) => typeof t === 'number' && Date.now() - t < 3_600_000) : [];
  } catch { return []; }
}

function setupContactForm() {
  const form = $('contactForm');
  if (!form) return;
  const f = {
    first: $('cfFirst'), last: $('cfLast'), email: $('cfEmail'), type: $('cfType'), deadline: $('cfDeadline'),
    budget: $('cfBudget'), ref: $('cfRef'), message: $('cfMessage'),
  };
  const status = $('cfStatus');
  const button = $('cfSubmit');
  const setStatus = (text, kind) => { status.textContent = text; status.className = `form-status${kind ? ` is-${kind}` : ''}`; };
  const fallback = () => (isValidEmail(data.email) ? ` You can also email me directly at ${data.email}.` : '');
  const markInvalid = (input, invalid) => { if (invalid) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); };
  Object.values(f).forEach((input) => input.addEventListener('input', () => markInvalid(input, false)));
  const today = new Date();
  f.deadline.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  let sending = false;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    const first = f.first.value.trim();
    const last = f.last.value.trim();
    const email = f.email.value.trim();
    const type = f.type.value.trim();
    const deadline = /^\d{4}-\d{2}-\d{2}$/.test(f.deadline.value) ? f.deadline.value : '';
    const budget = f.budget.value.trim();
    const refRaw = f.ref.value.trim();
    const reference = refRaw ? safeExternalUrl(refRaw) : '';
    const message = f.message.value.trim();

    const errors = [];
    if (!first) { errors.push('your first name'); markInvalid(f.first, true); }
    if (!isValidEmail(email)) { errors.push('a valid email address'); markInvalid(f.email, true); }
    if (refRaw && !reference) { errors.push('a full reference link starting with https://'); markInvalid(f.ref, true); }
    if (message.length < 10) { errors.push('project details of at least 10 characters'); markInvalid(f.message, true); }
    if (errors.length) {
      setStatus(`Please enter ${errors.join(', ')}.`, 'error');
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }

    // Bot traps: hidden honeypot field and instant submissions are silently ignored.
    if ($('cfWebsite').value || Date.now() - pageLoadedAt < 2500) {
      setStatus('Thank you! Your request has been sent.', 'success');
      form.reset();
      return;
    }

    const sends = recentSends();
    const lastSend = sends.length ? Math.max(...sends) : 0;
    if (Date.now() - lastSend < COOLDOWN_MS) {
      setStatus(`Please wait ${Math.ceil((COOLDOWN_MS - (Date.now() - lastSend)) / 1000)} seconds before sending another message.`, 'error');
      return;
    }
    if (sends.length >= MAX_PER_HOUR) {
      setStatus(`You have sent several messages already. Please try again later.${fallback()}`, 'error');
      return;
    }

    const cfg = data.emailjs || {};
    if (!cfg.publicKey || !cfg.serviceId || !cfg.templateId) {
      setStatus(`The quote form is not available right now.${fallback()}`, 'error');
      return;
    }

    sending = true;
    button.disabled = true;
    setStatus('Sending…');
    const name = `${first} ${last}`.trim();
    const title = type ? `Quote request: ${type}` : 'Quote request';
    try {
      await emailjs.send(cfg.serviceId, cfg.templateId, {
        name, from_name: name, email, from_email: email, reply_to: email,
        title, subject: title,
        project_type: type || 'Not specified',
        budget: budget || 'Not specified',
        deadline: deadline || 'Not specified',
        reference: reference || 'None',
        message,
        page: window.location.pathname,
        time: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }),
      }, { publicKey: cfg.publicKey });
      storage.set('cf_sends', JSON.stringify([...sends, Date.now()]));
      form.reset();
      setStatus('Thank you! Your request has been sent. I will reply soon.', 'success');
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn('EmailJS error', err && (err.status || ''), err && (err.text || err.message || ''));
      setStatus(`Sorry, your request could not be sent. Please try again in a moment.${fallback()}`, 'error');
    } finally {
      sending = false;
      button.disabled = false;
    }
  });
}

/* ---------------- 3D viewers (engine lazy-loaded) ---------------- */

let enginePromise = null;
const engine = () => {
  if (!enginePromise) {
    enginePromise = import('./viewer.js');
    enginePromise.catch(() => { enginePromise = null; });
  }
  return enginePromise;
};
const MAX_MODEL_BYTES = 200 * 1024 * 1024;
const fmtNum = (n) => (n >= 100 ? n.toFixed(0) : n >= 10 ? n.toFixed(1) : n.toFixed(2));

const IS_IOS_AR = (() => { try { return document.createElement('a').relList.supports('ar'); } catch { return false; } })();
const IS_ANDROID = /Android/i.test(navigator.userAgent);

function setupViewer(box, cfg) {
  const canvas = box.querySelector('.viewer-canvas');
  const drop = box.querySelector('.viewer-drop');
  const loading = box.querySelector('.viewer-loading');
  const loadingText = box.querySelector('.viewer-loading-text');
  const bar = box.querySelector('.viewer-progress-bar');
  const top = box.querySelector('.viewer-top');
  const controls = box.querySelector('.viewer-bar');
  const errorBox = box.querySelector('.viewer-error');
  const tabs = box.querySelector('.model-tabs');
  const dims = box.querySelector('.viewer-dims');
  const layer = box.querySelector('.hotspot-layer');
  const card = box.querySelector('.hotspot-card');
  const arBtn = box.querySelector('[data-action="ar"]');
  const models = Array.isArray(cfg.models) ? cfg.models : [];
  let viewer = null;
  let current = null; // { model, local }
  let busy = false;
  let errorTimer = 0;

  const showError = (msg) => {
    errorBox.textContent = msg;
    errorBox.hidden = false;
    clearTimeout(errorTimer);
    if (viewer && viewer.hasModel()) errorTimer = setTimeout(() => { errorBox.hidden = true; }, 8000);
  };
  const progress = (p) => { bar.style.transform = `scaleX(${Math.max(0, Math.min(1, p))})`; };

  async function getViewer() {
    if (viewer) return viewer;
    const mod = await engine();
    viewer = mod.createViewer(canvas, { base: ROOT });
    return viewer;
  }

  let unitSelect = null;
  function showDims() {
    const d = viewer && viewer.getDimensions();
    if (!d) { dims.textContent = ''; return; }
    dims.textContent = `Size: ${fmtNum(d.x)} × ${fmtNum(d.y)} × ${fmtNum(d.z)} mm`;
  }
  function renderUnitSelect(unit) {
    if (unitSelect) { unitSelect.parentElement.remove(); unitSelect = null; }
    if (!current || !current.local) return;
    unitSelect = el('select', { className: 'unit-select', 'aria-label': 'Units used in this file', onchange: () => { viewer.setUnit(unitSelect.value); showDims(); } },
      [['mm', 'File units: mm'], ['cm', 'File units: cm'], ['m', 'File units: m'], ['in', 'File units: inch']].map(([v, t]) => el('option', { value: v, text: t })));
    unitSelect.value = unit;
    top.append(el('label', { className: 'unit-wrap' }, [unitSelect]));
  }

  function hideCard() { card.hidden = true; }
  card.querySelector('.hotspot-close').addEventListener('click', hideCard);
  function applyHotspots(list) {
    hideCard();
    viewer.setHotspots(list || [], layer, (i) => {
      const h = list[i];
      card.querySelector('.hotspot-title').textContent = `${i + 1}. ${h.label || ''}`;
      card.querySelector('.hotspot-text').textContent = h.text || '';
      card.hidden = false;
    });
  }

  function updateAr() {
    if (!arBtn) return;
    // Shown for every hosted model; devices without AR get a short explanation when it is pressed.
    arBtn.hidden = !(current && !current.local && current.model);
  }

  async function run(task, label) {
    if (busy) return;
    busy = true;
    errorBox.hidden = true;
    loading.hidden = false;
    loadingText.textContent = label || 'Loading…';
    progress(0);
    try {
      const v = await getViewer();
      const res = await task(v);
      if (drop) drop.hidden = true;
      top.hidden = false;
      controls.hidden = false;
      renderUnitSelect(res.unit);
      showDims();
      updateAr();
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn(err);
      showError((err && err.userMessage) || 'This model could not be opened. Please try a different file.');
    } finally {
      loading.hidden = true;
      busy = false;
    }
  }

  function loadHosted(m, tabBtn) {
    return run(async (v) => {
      const res = await v.loadUrl(m.url, { unit: m.unit, onProgress: progress });
      current = { model: m, local: false };
      applyHotspots(m.hotspots || []);
      if (tabs) {
        tabs.querySelectorAll('button').forEach((b) => { const on = b === tabBtn; b.classList.toggle('chip-active', on); b.setAttribute('aria-pressed', String(on)); });
      }
      return res;
    }, `Loading ${m.title || 'model'}…`);
  }

  function loadLocal(fileList) {
    const files = [...fileList];
    if (!files.length) return;
    const total = files.reduce((s, f) => s + f.size, 0);
    if (total > MAX_MODEL_BYTES) { showError('These files are too large (over 200 MB) to open in the browser.'); return; }
    run(async (v) => {
      const res = await v.loadFiles(files, progress);
      current = { model: null, local: true };
      applyHotspots([]);
      if (tabs) tabs.querySelectorAll('button').forEach((b) => { b.classList.remove('chip-active'); b.setAttribute('aria-pressed', 'false'); });
      return res;
    }, 'Opening your file…');
  }

  // Model tabs (project pages with several models) and sample buttons (home page).
  if (tabs) {
    if (models.length > 1) {
      models.forEach((m) => {
        const b = el('button', { type: 'button', className: 'chip', 'aria-pressed': 'false', text: m.title });
        b.addEventListener('click', () => loadHosted(m, b));
        tabs.append(b);
      });
    } else tabs.hidden = true;
  }
  const samplesBox = box.querySelector('[data-role="samples"]');
  if (samplesBox && Array.isArray(cfg.samples) && cfg.samples.length) {
    samplesBox.append(el('span', { className: 'samples-label', text: 'Or try a sample:' }));
    cfg.samples.forEach((m) => samplesBox.append(el('button', { type: 'button', className: 'chip', text: m.title, onclick: () => loadHosted(m, null) })));
    samplesBox.hidden = false;
  }

  // File input + drag & drop
  box.querySelectorAll('input[data-role="file"]').forEach((input) => input.addEventListener('change', () => {
    loadLocal(input.files);
    input.value = '';
  }));
  if (cfg.upload) {
    box.addEventListener('dragover', (e) => { e.preventDefault(); box.classList.add('is-dragover'); });
    box.addEventListener('dragleave', (e) => { if (!box.contains(e.relatedTarget)) box.classList.remove('is-dragover'); });
    box.addEventListener('drop', (e) => {
      e.preventDefault();
      box.classList.remove('is-dragover');
      if (e.dataTransfer && e.dataTransfer.files) loadLocal(e.dataTransfer.files);
    });
  }

  // Toolbar
  box.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
    if (!viewer) return;
    viewer.setMode(b.dataset.mode);
    box.querySelectorAll('[data-mode]').forEach((x) => { const on = x === b; x.classList.toggle('chip-active', on); x.setAttribute('aria-pressed', String(on)); });
  }));
  const act = (name, fn) => { const b = box.querySelector(`[data-action="${name}"]`); if (b) b.addEventListener('click', () => fn(b)); };
  act('rotate', (b) => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    b.classList.toggle('chip-active', on);
    if (viewer) viewer.setAutoRotate(on);
  });
  act('bg', (b) => {
    const light = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(light));
    b.classList.toggle('chip-active', light);
    box.classList.toggle('is-light', light);
    if (viewer) viewer.setBackground(light ? 'light' : 'dark');
  });
  act('light', (b) => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    b.classList.toggle('chip-active', on);
    if (viewer) viewer.setLights(on);
  });
  act('reset', () => { if (viewer) viewer.reset(); });
  act('shot', () => {
    if (!viewer || !viewer.hasModel()) return;
    const a = el('a', { href: viewer.screenshot(), download: `${((current && current.model && current.model.title) || 'model').replace(/[^A-Za-z0-9 _-]+/g, '').trim() || 'model'}.png` });
    document.body.append(a);
    a.click();
    a.remove();
  });
  const fullBtn = box.querySelector('[data-action="full"]');
  const setFullState = (on) => { fullBtn.setAttribute('aria-pressed', String(on)); fullBtn.classList.toggle('chip-active', on); };
  act('full', () => {
    const isNative = document.fullscreenElement === box;
    const isFallback = box.classList.contains('is-full');
    if (isNative) { document.exitFullscreen(); return; }
    if (isFallback) { box.classList.remove('is-full'); document.body.classList.remove('dialog-open'); setFullState(false); setTimeout(() => viewer && viewer.resize(), 50); return; }
    if (box.requestFullscreen) {
      box.requestFullscreen().catch(() => { box.classList.add('is-full'); document.body.classList.add('dialog-open'); setFullState(true); });
    } else { box.classList.add('is-full'); document.body.classList.add('dialog-open'); setFullState(true); }
  });
  document.addEventListener('fullscreenchange', () => { setFullState(document.fullscreenElement === box); setTimeout(() => viewer && viewer.resize(), 50); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && box.classList.contains('is-full')) { box.classList.remove('is-full'); document.body.classList.remove('dialog-open'); setFullState(false); setTimeout(() => viewer && viewer.resize(), 50); }
  });
  act('ar', async (b) => {
    const m = current && current.model;
    if (!m) return;
    if (!IS_IOS_AR && !IS_ANDROID) {
      showError('AR works on a phone. Open this page on your iPhone (Safari) or Android phone (Chrome) and tap "View in AR" to see the model in your room.');
      return;
    }
    if (IS_ANDROID && !/\.glb$/i.test(m.file || '')) {
      showError('AR on Android needs a GLB model. This model is available in AR on iPhone only.');
      return;
    }
    if (IS_IOS_AR) {
      b.disabled = true;
      try {
        const usdz = await viewer.exportUSDZ();
        const url = URL.createObjectURL(new Blob([usdz], { type: 'model/vnd.usdz+zip' }));
        const a = el('a', { rel: 'ar', href: url }, [el('img', { alt: '', src: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=' })]);
        document.body.append(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 60000);
      } catch (err) {
        showError((err && err.userMessage) || 'AR could not be started for this model.');
      } finally { b.disabled = false; }
      return;
    }
    const fileUrl = new URL(m.url, window.location.href);
    if (fileUrl.protocol !== 'https:') { showError('AR needs the website to be opened over https.'); return; }
    const fallback = window.location.href.split('#')[0];
    const intent = `intent://arvr.google.com/scene-viewer/1.2?file=${encodeURIComponent(fileUrl.href)}&mode=ar_preferred&title=${encodeURIComponent(m.title || '')}#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(fallback)};end;`;
    window.location.href = intent;
  });

  // Project pages: load the first model when the viewer scrolls near the screen.
  if (models.length) {
    const first = () => loadHosted(models[0], tabs ? tabs.querySelector('button') : null);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { io.disconnect(); first(); }
      }, { rootMargin: '300px 0px' });
      io.observe(box);
    } else first();
  }
}

function setupViewers() {
  const cfgs = (data && data.viewers) || {};
  document.querySelectorAll('[data-viewer]').forEach((box) => {
    const cfg = cfgs[box.dataset.viewer];
    if (cfg) setupViewer(box, cfg);
  });
}

/* ---------------- Hero 3D model ---------------- */

function setupHeroModel() {
  const canvas = $('heroCanvas');
  const m = data.hero;
  if (!canvas || !m || !m.url) return;
  const conn = navigator.connection;
  if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''))) { canvas.remove(); return; }
  const start = async () => {
    try {
      const mod = await engine();
      const v = mod.createViewer(canvas, { base: ROOT, hero: true, orientation: m.orientation });
      v.setAutoRotate(!reducedMotion);
      await v.loadUrl(m.url, { unit: m.unit });
      canvas.closest('.hero-visual').classList.add('has-model');
    } catch (err) {
      // The animated shape stays visible if the model cannot be shown.
      // eslint-disable-next-line no-console
      console.warn('Hero model not shown', err && err.message);
      canvas.remove();
    }
  };
  if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 2500 });
  else setTimeout(start, 800);
}

/* ---------------- Privacy-friendly analytics (GoatCounter, no cookies) ---------------- */

function setupAnalytics() {
  const code = data.goatcounter;
  if (!code || !/^[a-z0-9-]{2,50}$/.test(code)) return;
  if (!/^https:$/.test(window.location.protocol) || /^(localhost|127\.)/.test(window.location.hostname)) return;
  const send = () => {
    const ref = document.referrer && !document.referrer.startsWith(window.location.origin) ? document.referrer : '';
    const q = new URLSearchParams({ p: window.location.pathname, t: document.title, r: ref, s: `${window.screen.width}`, rnd: Math.random().toString(36).slice(2) });
    new Image().src = `https://${code}.goatcounter.com/count?${q}`;
  };
  if (document.visibilityState === 'visible') send();
  else document.addEventListener('visibilitychange', function once() { if (document.visibilityState === 'visible') { document.removeEventListener('visibilitychange', once); send(); } });
}

/* ---------------- Start ---------------- */

setupMenu();
setupCursor();
setupParticles();
setupProgressBar();
setupReveal();
setupFilters();
setupCompare();
setupVideos();
setupLightbox();
setupContactForm();
setupViewers();
setupHeroModel();
setupAnalytics();
const yearEl = $('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
