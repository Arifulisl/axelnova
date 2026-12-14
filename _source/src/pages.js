// Static page generator shared by the build script (Node) and the admin panel (browser).
// Every interpolated value is HTML-escaped by the `html` tag unless explicitly wrapped in raw().
import { ASSETS } from './asset-manifest.js';
import {
  isValidEmail, safeAssetPath, safeExternalUrl, digitsOnly, str, arr, clampNumber,
} from './lib.js';

/* ---------------- Escaping template ---------------- */

class Raw { constructor(s) { this.s = s; } toString() { return this.s; } }
const raw = (s) => new Raw(String(s));
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, (c) => ESC[c]);
function render(v) {
  if (v === null || v === undefined || v === false) return '';
  if (v instanceof Raw) return v.s;
  if (Array.isArray(v)) return v.map(render).join('');
  return esc(v);
}
function html(strings, ...vals) {
  let out = '';
  strings.forEach((s, i) => { out += s; if (i < vals.length) out += render(vals[i]); });
  return raw(out);
}
const jsonData = (obj) => raw(JSON.stringify(obj).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029'));

/* ---------------- Helpers ---------------- */

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export function slugify(s) {
  return str(s, 120).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'item';
}
export const thumbPath = (full) => String(full || '').replace(/\.(webp|jpg)$/i, '-thumb.$1');
const MODEL_RE = /\.(glb|gltf|stl|obj|fbx|3mf|ply|step|stp|iges|igs)$/i;

export function youtubeId(url) {
  const u = String(url || '').trim();
  const m = u.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/);
  return m ? m[1] : '';
}

function asset(root, p) {
  const v = safeAssetPath(p);
  return v ? root + v : '';
}

function modelEntry(root, m) {
  const file = safeAssetPath(m && m.file);
  if (!file || !MODEL_RE.test(file)) return null;
  const unit = ['mm', 'cm', 'm', 'in'].includes(m.unit) ? m.unit : '';
  return {
    title: str(m.title, 80) || file.split('/').pop(),
    url: root + file,
    file,
    unit,
    hotspots: arr(m.hotspots).slice(0, 20).map((h) => ({
      label: str(h && h.label, 80),
      text: str(h && h.text, 300),
      position: arr(h && h.position).slice(0, 3).map(Number),
      normal: arr(h && h.normal).slice(0, 3).map(Number),
    })).filter((h) => h.position.length === 3 && h.position.every(Number.isFinite)),
  };
}

function siteBase(c) {
  const url = safeExternalUrl(c.site && c.site.url);
  return url && /^https:/i.test(url) ? (url.endsWith('/') ? url : `${url}/`) : '';
}
function absPath(c) {
  const b = siteBase(c);
  if (!b) return '/';
  try { return new URL(b).pathname; } catch { return '/'; }
}

function formatDate(d) {
  const m = String(d || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return '';
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${Number(m[3])} ${months[Number(m[2]) - 1] || ''} ${m[1]}`;
}

export function sortedPosts(c) {
  return arr(c.posts).filter((p) => p && SLUG_RE.test(p.slug || '') && str(p.title)).slice()
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
}
export function validProjects(c) {
  return arr(c.projects).filter((p) => p && SLUG_RE.test(p.slug || '') && str(p.title));
}

/* ---------------- Simple, safe Markdown (blog posts) ---------------- */

function inline(text, root) {
  // Supports **bold**, *italic*, [link](https://…). Everything else is escaped text.
  const parts = [];
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0; let m;
  const s = String(text);
  while ((m = re.exec(s))) {
    parts.push(esc(s.slice(last, m.index)));
    if (m[1]) parts.push(`<strong>${esc(m[1])}</strong>`);
    else if (m[2]) parts.push(`<em>${esc(m[2])}</em>`);
    else {
      const url = safeExternalUrl(m[4]) || (m[4].startsWith('#') ? m[4] : '');
      parts.push(url ? `<a href="${esc(url)}"${url.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(m[3])}</a>` : esc(m[3]));
    }
    last = re.lastIndex;
  }
  parts.push(esc(s.slice(last)));
  return parts.join('');
}

export function markdown(text, root) {
  const lines = String(text || '').replace(/\r/g, '').split('\n');
  const out = [];
  let para = []; let list = null;
  const flushPara = () => { if (para.length) { out.push(`<p>${inline(para.join(' '), root)}</p>`); para = []; } };
  const flushList = () => { if (list) { out.push(`<${list.tag}>${list.items.map((i) => `<li>${inline(i, root)}</li>`).join('')}</${list.tag}>`); list = null; } };
  for (const line of lines) {
    const t = line.trim();
    let m;
    if (!t) { flushPara(); flushList(); continue; }
    if ((m = t.match(/^(#{2,3})\s+(.+)$/))) { flushPara(); flushList(); out.push(`<h${m[1].length}>${inline(m[2], root)}</h${m[1].length}>`); continue; }
    if ((m = t.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))) {
      flushPara(); flushList();
      const src = asset(root, m[2]);
      if (src) out.push(`<figure><img src="${esc(src)}" alt="${esc(m[1])}" loading="lazy" decoding="async"></figure>`);
      continue;
    }
    if ((m = t.match(/^[-*]\s+(.+)$/))) { flushPara(); if (!list || list.tag !== 'ul') { flushList(); list = { tag: 'ul', items: [] }; } list.items.push(m[1]); continue; }
    if ((m = t.match(/^\d+[.)]\s+(.+)$/))) { flushPara(); if (!list || list.tag !== 'ol') { flushList(); list = { tag: 'ol', items: [] }; } list.items.push(m[1]); continue; }
    flushList();
    para.push(t);
  }
  flushPara(); flushList();
  return raw(out.join('\n'));
}

/* ---------------- Shared layout ---------------- */

const CSP = "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self'; font-src 'self'; img-src 'self' data: blob: https://i.ytimg.com https://*.goatcounter.com; media-src 'self' blob:; connect-src 'self' blob: data: https://api.emailjs.com; frame-src 'self' https://www.youtube-nocookie.com; worker-src 'self' blob:; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests";

function head(c, { root, title, description, path, image, type = 'website', jsonLd }) {
  const site = c.site || {};
  const base = siteBase(c);
  const canonical = base ? base + (path || '') : '';
  const img = image && base ? base + image : '';
  const v = Math.floor(Number(site.logoVersion)) > 0 ? `?v=${Math.floor(Number(site.logoVersion))}` : '';
  const verify = /^[A-Za-z0-9_-]{10,100}$/.test(str(site.googleVerification)) ? site.googleVerification : '';
  return html`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#070809">
<title>${title}</title>
<meta name="description" content="${description}">
${canonical ? html`<link rel="canonical" href="${canonical}">\n` : ''}<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${str(site.name, 100)}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
${canonical ? html`<meta property="og:url" content="${canonical}">\n` : ''}${img ? html`<meta property="og:image" content="${img}">\n` : ''}<meta name="twitter:card" content="summary_large_image">
${verify ? html`<meta name="google-site-verification" content="${verify}">\n` : ''}<link rel="icon" href="${root}favicon.ico${v}" sizes="48x48">
${v ? html`<link rel="icon" href="${root}icon-192.png${v}" type="image/png" sizes="192x192">` : html`<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">`}
<link rel="apple-touch-icon" href="${root}apple-touch-icon.png${v}">
<link rel="manifest" href="${root}site.webmanifest">
<link rel="preload" href="${root}assets/fonts/syne-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}${ASSETS.css}">
<script type="module" src="${root}${ASSETS.main}"></script>
${jsonLd ? html`<script type="application/ld+json">${jsonData(jsonLd)}</script>\n` : ''}</head>`;
}

function header(c, root, home) {
  const site = c.site || {};
  const h = (id) => (home ? `#${id}` : `${root}#${id}`);
  const v = Math.floor(Number(site.logoVersion)) > 0;
  const mark = v ? `${root}icon-192.png?v=${Math.floor(Number(site.logoVersion))}` : `${root}favicon.svg`;
  const hasPosts = sortedPosts(c).length > 0;
  return html`
<a class="skip-link" href="#main">Skip to content</a>
<div class="progress-bar" id="progressBar" aria-hidden="true"></div>
<div class="cursor-dot" id="cursorDot" aria-hidden="true"></div>
<div class="cursor-ring" id="cursorRing" aria-hidden="true"></div>
<header class="site-header">
  <nav class="nav" aria-label="Main">
    <a class="brand" href="${home ? '#hero' : `${root}`}">
      <img class="brand-mark" src="${mark}" alt="" width="28" height="28">
      <span class="brand-text"><em>${str(site.logoAccent, 20)}</em>${str(site.logoRest, 40)}</span>
    </a>
    <button class="menu-toggle" id="menuToggle" type="button" aria-expanded="false" aria-controls="navLinks">
      <span class="sr-only">Open menu</span>
      <span class="menu-bar" aria-hidden="true"></span>
      <span class="menu-bar" aria-hidden="true"></span>
      <span class="menu-bar" aria-hidden="true"></span>
    </button>
    <ul class="nav-links" id="navLinks">
      <li><a href="${h('work')}">Work</a></li>
      <li><a href="${h('services')}">Services</a></li>
      <li><a href="${h('viewer')}">3D Viewer</a></li>
      <li><a href="${h('process')}">Process</a></li>
      ${hasPosts ? html`<li><a href="${root}blog/">Blog</a></li>` : ''}
      <li><a href="${h('faq')}">FAQ</a></li>
      <li class="nav-cta-item"><a class="nav-cta" href="${h('contact')}">Get a Quote</a></li>
    </ul>
  </nav>
</header>`;
}

function footer(c, root) {
  const site = c.site || {};
  const social = arr(c.social).map((s) => ({ url: safeExternalUrl(s && s.url), label: str(s && s.label, 40) })).filter((s) => s.url);
  const wa = digitsOnly(c.contact && c.contact.whatsapp);
  return html`
<footer class="site-footer">
  <div class="container footer-inner">
    <p class="brand-text footer-brand"><em>${str(site.logoAccent, 20)}</em>${str(site.logoRest, 40)}</p>
    <p class="footer-copy">© <span id="year">${new Date().getFullYear()}</span> ${str(site.name, 100)}. ${str(site.footerText, 200)}</p>
    <ul class="footer-links">${social.map((s) => html`<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label || 'Link'}</a></li>`)}</ul>
  </div>
${wa.length >= 8 ? html`<a class="wa-float" href="https://wa.me/${wa}?text=${encodeURIComponent(`Hi! I found your website and I'd like to discuss a 3D project.`)}" target="_blank" rel="noopener noreferrer">
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3C6.9 3 3 6.6 3 11.2c0 2.4 1.1 4.6 2.9 6.1L5 21l4.1-1.9c.9.3 1.9.4 2.9.4 5.1 0 9-3.6 9-8.2S17.1 3 12 3zm-4 9.4a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4zm4 0a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4zm4 0a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4z"/></svg>
  <span>WhatsApp</span>
</a>` : ''}
</footer>`;
}

function pageData(c, root, extra = {}) {
  const ej = c.emailjs || {};
  const gc = str(c.site && c.site.analytics && c.site.analytics.goatcounter, 60).trim();
  return html`<script type="application/json" id="pageData">${jsonData({
    root,
    email: isValidEmail(c.contact && c.contact.email) ? c.contact.email.trim() : '',
    emailjs: { publicKey: str(ej.publicKey, 100).trim(), serviceId: str(ej.serviceId, 100).trim(), templateId: str(ej.templateId, 100).trim() },
    goatcounter: /^[a-z0-9-]{2,50}$/.test(gc) ? gc : '',
    ...extra,
  })}</script>`;
}

function viewerBlock(id, { upload = false, title = '' } = {}) {
  return html`
<div class="viewer" id="${id}" data-viewer="${id}">
  <canvas class="viewer-canvas" role="img" aria-label="${title ? `3D model: ${title}` : '3D model preview'}"></canvas>
  <div class="hotspot-layer" aria-live="polite"></div>
  <div class="hotspot-card" role="dialog" aria-modal="false" hidden><button class="hotspot-close" type="button" aria-label="Close detail">✕</button><p class="hotspot-title"></p><p class="hotspot-text"></p></div>
  ${upload ? html`<div class="viewer-drop">
    <div class="viewer-icon" aria-hidden="true">⬡</div>
    <p class="viewer-drop-title">Open your 3D file</p>
    <p class="viewer-drop-text">GLB · GLTF · STL · OBJ · FBX · 3MF · PLY · STEP · IGES<br>Drag &amp; drop or click to choose. Files stay on your device.</p>
    <div class="viewer-drop-actions">
      <label class="btn btn-primary btn-small file-btn">Choose File<input class="file-input" type="file" data-role="file" multiple></label>
    </div>
    <div class="viewer-samples" data-role="samples" hidden></div>
  </div>` : ''}
  <div class="viewer-loading" hidden>
    <div class="spinner" aria-hidden="true"></div>
    <p class="viewer-loading-text" role="status">Loading…</p>
    <div class="viewer-progress"><div class="viewer-progress-bar"></div></div>
  </div>
  <div class="viewer-top" hidden>
    <div class="model-tabs" role="group" aria-label="Models"></div>
    <p class="viewer-dims" aria-live="polite"></p>
  </div>
  <div class="viewer-bar" hidden>
    <div class="viewer-actions">
      <div class="seg" role="group" aria-label="Display mode">
        <button class="chip chip-active" type="button" data-mode="standard" aria-pressed="true">Material</button>
        <button class="chip" type="button" data-mode="clay" aria-pressed="false">Clay</button>
        <button class="chip" type="button" data-mode="wireframe" aria-pressed="false">Wireframe</button>
      </div>
      <button class="chip chip-active" type="button" data-action="rotate" aria-pressed="true">⟳ Rotate</button>
      <button class="chip chip-active" type="button" data-action="light" aria-pressed="true">💡 Light</button>
      <button class="chip" type="button" data-action="bg" aria-pressed="false">◐ Light</button>
      <button class="chip" type="button" data-action="reset">↺ Reset</button>
    </div>
    <div class="viewer-actions">
      <button class="chip" type="button" data-action="shot">⤓ Screenshot</button>
      <button class="chip" type="button" data-action="full" aria-pressed="false">⛶ Fullscreen</button>
      <button class="chip chip-ar" type="button" data-action="ar" hidden>◎ View in AR</button>
      ${upload ? html`<label class="chip file-btn">Open file<input class="file-input" type="file" data-role="file" multiple></label>` : ''}
    </div>
  </div>
  <p class="viewer-error" role="alert" hidden></p>
</div>`;
}

const sectionLabel = (text) => html`<div class="section-label"><span class="section-line"></span><span class="section-tag">${text}</span></div>`;

function projectCard(c, p, root, index) {
  const cover = safeAssetPath(p.thumb) || safeAssetPath(arr(p.images)[0]);
  const cat = arr(c.categories).find((x) => x && x.id === p.category);
  return html`<li class="project-item" data-category="${str(p.category, 40)}">
  <a class="project-card reveal" href="${root}projects/${p.slug}/">
    <span class="project-thumb">${cover ? html`<img src="${root}${cover}" alt="" width="800" height="500" loading="${index < 3 ? 'eager' : 'lazy'}" decoding="async">` : ''}
      ${arr(p.models).some((m) => modelEntry(root, m)) ? html`<span class="badge-3d">3D</span>` : ''}
      <span class="project-overlay" aria-hidden="true"><span>View case study →</span></span></span>
    <span class="project-info">
      ${cat ? html`<span class="project-cat">${str(cat.label, 40)}</span>` : ''}
      <span class="project-title">${str(p.title, 120)}</span>
      <span class="project-summary">${str(p.summary, 300)}</span>
      <span class="tags">${arr(p.tags).slice(0, 6).map((t) => html`<span class="tag">${str(t, 30)}</span>`)}</span>
    </span>
  </a>
</li>`;
}

function postCard(p, root, prefix) {
  const cover = safeAssetPath(p.coverThumb) || safeAssetPath(p.cover);
  return html`<li><a class="post-card reveal" href="${prefix}${p.slug}/">
  ${cover ? html`<span class="post-cover"><img src="${root}${cover}" alt="" width="800" height="450" loading="lazy" decoding="async"></span>` : ''}
  <span class="post-info">
    ${p.date ? html`<time class="post-date" datetime="${p.date}">${formatDate(p.date)}</time>` : ''}
    <span class="post-title">${str(p.title, 140)}</span>
    <span class="post-excerpt">${str(p.excerpt, 300)}</span>
    <span class="post-more">Read more →</span>
  </span>
</a></li>`;
}

/* ---------------- Home ---------------- */

function homePage(c) {
  const root = '';
  const site = c.site || {};
  const hero = c.hero || {};
  const about = c.about || {};
  const contact = c.contact || {};
  const projects = validProjects(c);
  const cats = arr(c.categories).filter((k) => k && k.id && projects.some((p) => p.category === k.id));
  const posts = sortedPosts(c).slice(0, 3);
  const email = isValidEmail(contact.email) ? contact.email.trim() : '';
  const wa = digitsOnly(contact.whatsapp);
  const heroModel = modelEntry(root, { file: hero.model, unit: hero.modelUnit, title: 'Hero model' });
  if (heroModel) {
    const o = hero.orientation || {};
    heroModel.orientation = { x: clampNumber(o.x, -180, 180, 0), y: clampNumber(o.y, -180, 180, 0), z: clampNumber(o.z, -180, 180, 0) };
  }
  const samples = arr(c.viewer && c.viewer.models).map((m) => modelEntry(root, m)).filter(Boolean).slice(0, 8);
  const testimonials = arr(c.testimonials).filter((t) => t && str(t.quote));
  const types = arr(c.services).map((s) => str(s && s.title, 60)).filter(Boolean);
  const social = arr(c.social).map((s) => safeExternalUrl(s && s.url)).filter(Boolean);
  const base = siteBase(c);
  const share = safeAssetPath(site.shareImage);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: str(site.name, 100),
    description: str(site.description, 300),
    ...(base ? { url: base } : {}),
    ...(base && share ? { image: base + share } : {}),
    ...(email ? { email } : {}),
    ...(wa.length >= 8 ? { telephone: `+${wa}` } : {}),
    ...(contact.location ? { address: { '@type': 'PostalAddress', addressLocality: str(contact.location, 80) } } : {}),
    ...(social.length ? { sameAs: social } : {}),
    knowsAbout: types,
  };

  return html`${head(c, { root, title: str(site.title, 200) || str(site.name, 100), description: str(site.description, 300), path: '', image: share, jsonLd })}
<body data-page="home">
${header(c, root, true)}
<main id="main">
  <section class="hero" id="hero" aria-labelledby="heroTitle">
    <div class="particles" id="particles" aria-hidden="true"></div>
    <div class="container hero-grid">
      <div class="hero-copy">
        ${sectionLabel(str(hero.badge, 60))}
        <h1 class="hero-title" id="heroTitle">${str(hero.line1, 30)}<br><span class="accent">${str(hero.highlight, 30)}</span><br>${str(hero.line3, 30)}</h1>
        <p class="hero-sub">${str(hero.subtitle, 300)}</p>
        <div class="hero-buttons">
          <a class="btn btn-primary" href="#work">${str(hero.primaryButton, 30)} <span aria-hidden="true">↗</span></a>
          <a class="btn btn-ghost" href="#contact">${str(hero.secondaryButton, 30)} <span aria-hidden="true">→</span></a>
        </div>
        ${arr(hero.stats).length ? html`<dl class="stats">${arr(hero.stats).slice(0, 4).map((s) => html`<div><dt>${str(s && s.label, 40)}</dt><dd>${str(s && s.value, 20)}</dd></div>`)}</dl>` : ''}
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="hero-shape"><div class="shape"><div class="shape-outer"></div><div class="shape-ring"></div><div class="shape-core"></div></div></div>
        ${heroModel ? html`<canvas class="hero-canvas" id="heroCanvas"></canvas><p class="hero-hint">Drag to rotate</p>` : ''}
      </div>
    </div>
  </section>

  ${arr(c.industries).length ? html`<section class="section section-alt" id="industries" aria-labelledby="industriesTitle">
    <div class="container">
      ${sectionLabel('Who I Work With')}
      <h2 class="h2" id="industriesTitle">Built for <span class="accent">makers &amp; brands</span></h2>
      <ul class="card-grid">${arr(c.industries).slice(0, 12).map((x) => html`<li><div class="info-card reveal">
        <div class="info-icon" aria-hidden="true">${str(x && x.icon, 4) || '◈'}</div>
        <h3 class="info-title">${str(x && x.title, 80)}</h3>
        <p class="info-text">${str(x && x.text, 300)}</p></div></li>`)}</ul>
    </div>
  </section>` : ''}

  <section class="section" id="services" aria-labelledby="servicesTitle">
    <div class="container">
      ${sectionLabel('What I Do')}
      <h2 class="h2" id="servicesTitle">Services &amp; <span class="accent">Expertise</span></h2>
      <ul class="card-grid">${arr(c.services).slice(0, 12).map((s) => html`<li><div class="info-card service reveal">
        <div class="info-icon" aria-hidden="true">${str(s && s.icon, 4) || '◈'}</div>
        <h3 class="info-title">${str(s && s.title, 80)}</h3>
        <p class="info-text">${str(s && s.text, 400)}</p>
        ${arr(s && s.deliverables).length ? html`<p class="info-meta">${arr(s.deliverables).slice(0, 8).map((d) => str(d, 20)).join(' · ')}</p>` : ''}</div></li>`)}</ul>
    </div>
  </section>

  <section class="section section-alt" id="work" aria-labelledby="workTitle">
    <div class="container">
      ${sectionLabel('Selected Work')}
      <h2 class="h2" id="workTitle">Featured Projects</h2>
      ${cats.length > 1 ? html`<div class="filters" role="group" aria-label="Filter projects by category">
        <button class="chip chip-active" type="button" data-filter="all" aria-pressed="true">All</button>
        ${cats.map((k) => html`<button class="chip" type="button" data-filter="${str(k.id, 40)}" aria-pressed="false">${str(k.label, 40)}</button>`)}
      </div>` : ''}
      <ul class="project-grid" id="projectGrid">${projects.length ? projects.map((p, i) => projectCard(c, p, root, i)) : html`<li class="empty-note">New projects are coming soon.</li>`}</ul>
      <p class="filter-empty" id="filterEmpty" hidden>No projects in this category yet.</p>
    </div>
  </section>

  <section class="section" id="viewer" aria-labelledby="viewerTitle">
    <div class="container">
      ${sectionLabel('Interactive')}
      <h2 class="h2" id="viewerTitle">${str(c.viewer && c.viewer.title, 60) || '3D Viewer'}</h2>
      <p class="section-intro">${str(c.viewer && c.viewer.intro, 300) || 'Open your own 3D file right in the browser, from print-ready STL to CAD STEP files. Nothing is uploaded.'}</p>
      ${viewerBlock('viewerHome', { upload: true })}
    </div>
  </section>

  ${arr(c.process).length ? html`<section class="section section-alt" id="process" aria-labelledby="processTitle">
    <div class="container">
      ${sectionLabel('How It Works')}
      <h2 class="h2" id="processTitle">From idea to <span class="accent">ready files</span></h2>
      <ol class="process">${arr(c.process).slice(0, 8).map((s, i) => html`<li class="process-step reveal">
        <span class="process-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <h3 class="info-title">${str(s && s.title, 80)}</h3>
        <p class="info-text">${str(s && s.text, 300)}</p></li>`)}</ol>
    </div>
  </section>` : ''}

  <section class="section" id="about" aria-labelledby="aboutTitle">
    <div class="container two-col">
      <div>
        ${sectionLabel('About')}
        <h2 class="h2 h2-tight" id="aboutTitle">${str(about.firstName, 40)}<br><span class="accent">${str(about.lastName, 40)}</span></h2>
        <p class="about-bio">${str(about.bio, 1500)}</p>
        ${about.location ? html`<p class="about-meta"><span aria-hidden="true">📍</span> ${str(about.location, 80)}</p>` : ''}
        ${email ? html`<p class="about-meta"><span aria-hidden="true">✉</span> <a class="text-link" href="mailto:${encodeURI(email)}">${email}</a></p>` : ''}
      </div>
      <div>
        <h3 class="skills-title">${str(about.skillsTitle, 60)}</h3>
        <ul class="skills">${arr(about.skills).slice(0, 20).map((s) => {
          const level = clampNumber(s && s.level, 0, 100, 0);
          return html`<li class="skill"><div class="skill-head"><span>${str(s && s.name, 60)}</span><span class="skill-value">${level}%</span></div>
          <div class="skill-track" role="progressbar" aria-label="${str(s && s.name, 60)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${level}"><div class="skill-fill" data-level="${level}"></div></div></li>`;
        })}</ul>
      </div>
    </div>
  </section>

  ${testimonials.length ? html`<section class="section section-alt" id="testimonials" aria-labelledby="testimonialsTitle">
    <div class="container">
      ${sectionLabel('Client Love')}
      <h2 class="h2" id="testimonialsTitle">Testimonials</h2>
      <ul class="card-grid">${testimonials.slice(0, 12).map((t) => html`<li><figure class="testimonial reveal">
        <div class="testimonial-mark" aria-hidden="true">“</div>
        <blockquote class="testimonial-quote"><p>${str(t.quote, 600)}</p></blockquote>
        <figcaption class="testimonial-person"><span class="avatar" aria-hidden="true">${initialsOf(t.name)}</span>
          <span><span class="person-name">${str(t.name, 80)}</span><br><span class="person-role">${str(t.role, 120)}</span></span></figcaption>
      </figure></li>`)}</ul>
    </div>
  </section>` : ''}

  ${posts.length ? html`<section class="section" id="insights" aria-labelledby="insightsTitle">
    <div class="container">
      ${sectionLabel('Insights')}
      <h2 class="h2" id="insightsTitle">From the <span class="accent">Blog</span></h2>
      <ul class="post-grid">${posts.map((p) => postCard(p, root, 'blog/'))}</ul>
      <p class="more-link"><a class="btn btn-ghost" href="blog/">All articles →</a></p>
    </div>
  </section>` : ''}

  ${arr(c.faq).length ? html`<section class="section section-alt" id="faq" aria-labelledby="faqTitle">
    <div class="container faq-wrap">
      ${sectionLabel('FAQ')}
      <h2 class="h2" id="faqTitle">Questions &amp; <span class="accent">Answers</span></h2>
      <div class="faq">${arr(c.faq).slice(0, 30).map((f) => html`<details class="faq-item"><summary>${str(f && f.q, 200)}</summary><p>${str(f && f.a, 1500)}</p></details>`)}</div>
    </div>
  </section>` : ''}

  <section class="section" id="contact" aria-labelledby="contactTitle">
    <div class="container two-col">
      <div>
        ${sectionLabel('Get a Quote')}
        <h2 class="h2" id="contactTitle">${str(contact.heading1, 30)}<br><span class="accent">${str(contact.heading2, 30)}</span><br>${str(contact.heading3, 30)}</h2>
        <p class="contact-intro">${str(contact.intro, 400)}</p>
        <ul class="contact-list">
          ${email ? html`<li class="contact-item"><span class="contact-icon" aria-hidden="true">✉</span><div><p class="contact-label">Email</p><a class="contact-value text-link" href="mailto:${encodeURI(email)}">${email}</a></div></li>` : ''}
          ${contact.location ? html`<li class="contact-item"><span class="contact-icon" aria-hidden="true">📍</span><div><p class="contact-label">Location</p><p class="contact-value">${str(contact.location, 80)}</p></div></li>` : ''}
          ${wa.length >= 8 ? html`<li class="contact-item"><span class="contact-icon" aria-hidden="true">💬</span><div><p class="contact-label">WhatsApp</p><a class="contact-value accent-link" href="https://wa.me/${wa}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp →</a></div></li>` : ''}
        </ul>
      </div>
      <form class="contact-form glass" id="contactForm" novalidate>
        <div class="form-row">
          <div class="field"><label for="cfFirst">First name <span class="req" aria-hidden="true">*</span></label><input class="input" id="cfFirst" name="first_name" type="text" autocomplete="given-name" maxlength="60" required></div>
          <div class="field"><label for="cfLast">Last name</label><input class="input" id="cfLast" name="last_name" type="text" autocomplete="family-name" maxlength="60"></div>
        </div>
        <div class="field"><label for="cfEmail">Email address <span class="req" aria-hidden="true">*</span></label><input class="input" id="cfEmail" name="email" type="email" inputmode="email" autocomplete="email" maxlength="254" required></div>
        <div class="form-row">
          <div class="field"><label for="cfType">Project type</label><select class="input" id="cfType" name="project_type"><option value="">Choose…</option>${types.map((t) => html`<option>${t}</option>`)}<option>Other</option></select></div>
          <div class="field"><label for="cfDeadline">Deadline</label><input class="input" id="cfDeadline" name="deadline" type="date"></div>
        </div>
        <div class="form-row">
          <div class="field"><label for="cfBudget">Budget (optional)</label><input class="input" id="cfBudget" name="budget" type="text" maxlength="60" placeholder="e.g. 15,000 BDT"></div>
          <div class="field"><label for="cfRef">Reference link (optional)</label><input class="input" id="cfRef" name="reference" type="url" maxlength="300" placeholder="Google Drive, Pinterest…"></div>
        </div>
        <div class="field"><label for="cfMessage">Project details <span class="req" aria-hidden="true">*</span></label><textarea class="input textarea" id="cfMessage" name="message" maxlength="4000" required></textarea></div>
        <div class="hp-field" aria-hidden="true"><label for="cfWebsite">Leave this field empty</label><input id="cfWebsite" name="website" type="text" tabindex="-1" autocomplete="off"></div>
        <button class="btn btn-primary" type="submit" id="cfSubmit">Send Request <span aria-hidden="true">→</span></button>
        <p class="form-status" id="cfStatus" role="status" aria-live="polite"></p>
      </form>
    </div>
  </section>
</main>
${footer(c, root)}
${pageData(c, root, { hero: heroModel, viewers: { viewerHome: { models: [], samples, upload: true } } })}
</body>
</html>
`;
}

function initialsOf(name) {
  return str(name, 100).split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('') || '•';
}

/* ---------------- Project page ---------------- */

function projectPage(c, p, index, all) {
  const root = '../../';
  const cat = arr(c.categories).find((x) => x && x.id === p.category);
  const images = arr(p.images).map((i) => safeAssetPath(i)).filter(Boolean);
  const models = arr(p.models).map((m) => modelEntry(root, m)).filter(Boolean);
  const ba = p.beforeAfter || {};
  const before = safeAssetPath(ba.before);
  const after = safeAssetPath(ba.after);
  const vid = youtubeId(p.video);
  const prev = all[(index - 1 + all.length) % all.length];
  const next = all[(index + 1) % all.length];
  const title = `${str(p.title, 120)} | ${str(c.site && c.site.name, 100)}`;
  const desc = str(p.summary, 300) || str(c.site && c.site.description, 300);
  const caseParts = [['The Challenge', p.challenge], ['The Solution', p.solution], ['The Result', p.result]].filter(([, t]) => str(t).trim());
  const tags = arr(p.tags).map((t) => str(t, 30)).filter(Boolean);
  return html`${head(c, { root, title, description: desc, path: `projects/${p.slug}/`, image: images[0], type: 'article' })}
<body data-page="project">
${header(c, root, false)}
<main id="main">
  <article class="case">
    <div class="container case-head">
      <a class="back-link" href="${root}#work">← All projects</a>
      ${cat ? sectionLabel(str(cat.label, 40)) : ''}
      <h1 class="case-title">${str(p.title, 120)}</h1>
      <p class="case-lead">${str(p.summary, 300)}</p>
      <dl class="case-meta">
        ${p.client ? html`<div><dt>Client</dt><dd>${str(p.client, 80)}</dd></div>` : ''}
        ${p.year ? html`<div><dt>Year</dt><dd>${str(p.year, 10)}</dd></div>` : ''}
        ${tags.length ? html`<div><dt>Tools</dt><dd>${tags.join(', ')}</dd></div>` : ''}
      </dl>
    </div>
    ${models.length ? html`<div class="container case-block">${viewerBlock('viewerProject', { title: p.title })}</div>`
      : images[0] ? html`<div class="container case-block"><img class="case-cover" src="${root}${images[0]}" alt="${str(p.title, 120)}" width="1600" height="1000" decoding="async"></div>` : ''}
    ${caseParts.length ? html`<div class="container case-block"><div class="case-grid">${caseParts.map(([h, t]) => html`<section class="case-part reveal"><h2 class="case-h">${h}</h2><p>${str(t, 3000)}</p></section>`)}</div></div>` : ''}
    ${before && after ? html`<div class="container case-block">
      <h2 class="case-h">${str(ba.title, 80) || 'Before & After'}</h2>
      <div class="compare" data-compare>
        <img class="compare-after" src="${root}${after}" alt="${str(ba.afterLabel, 40) || 'After'}" loading="lazy" decoding="async">
        <div class="compare-before"><img src="${root}${before}" alt="${str(ba.beforeLabel, 40) || 'Before'}" loading="lazy" decoding="async"></div>
        <span class="compare-line" aria-hidden="true"><span class="compare-knob">⇔</span></span>
        <span class="compare-tag compare-tag-l" aria-hidden="true">${str(ba.beforeLabel, 40) || 'Before'}</span>
        <span class="compare-tag compare-tag-r" aria-hidden="true">${str(ba.afterLabel, 40) || 'After'}</span>
        <input class="compare-range" type="range" min="0" max="100" value="50" aria-label="Compare ${str(ba.beforeLabel, 40) || 'before'} and ${str(ba.afterLabel, 40) || 'after'}">
      </div>
    </div>` : ''}
    ${vid ? html`<div class="container case-block">
      <h2 class="case-h">Video</h2>
      <div class="video" data-video="${vid}">
        <img src="https://i.ytimg.com/vi/${vid}/hqdefault.jpg" alt="" loading="lazy" decoding="async">
        <button class="video-play" type="button" aria-label="Play video: ${str(p.title, 120)}"><span aria-hidden="true">▶</span></button>
      </div>
    </div>` : ''}
    ${images.length > (models.length ? 0 : 1) ? html`<div class="container case-block">
      <h2 class="case-h">Gallery</h2>
      <ul class="gallery">${images.slice(models.length ? 0 : 1).map((src, i) => html`<li><button class="gallery-item" type="button" data-full="${root}${src}" aria-label="Open image ${i + 1}"><img src="${root}${src}" alt="${str(p.title, 120)}, image ${i + 1}" loading="lazy" decoding="async"></button></li>`)}</ul>
    </div>` : ''}
    <div class="container case-block">
      <div class="cta-box">
        <div><h2 class="cta-title">Have a similar project?</h2><p class="cta-text">Tell me what you need. I usually reply within 24 hours.</p></div>
        <a class="btn btn-primary" href="${root}#contact">Get a Quote →</a>
      </div>
      ${all.length > 1 ? html`<nav class="pager" aria-label="More projects">
        <a class="pager-link" href="${root}projects/${prev.slug}/"><span class="pager-dir">← Previous</span><span class="pager-title">${str(prev.title, 80)}</span></a>
        <a class="pager-link pager-next" href="${root}projects/${next.slug}/"><span class="pager-dir">Next →</span><span class="pager-title">${str(next.title, 80)}</span></a>
      </nav>` : ''}
    </div>
  </article>
</main>
<dialog class="lightbox" id="lightbox" aria-label="Image viewer">
  <button class="dialog-close" type="button" data-close aria-label="Close image">✕</button>
  <img class="lightbox-img" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=">
  <button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous image">‹</button>
  <button class="lightbox-nav lightbox-next" type="button" aria-label="Next image">›</button>
</dialog>
${footer(c, root)}
${pageData(c, root, { viewers: models.length ? { viewerProject: { models, samples: [], upload: false } } : {} })}
</body>
</html>
`;
}

/* ---------------- Blog ---------------- */

function blogIndex(c) {
  const root = '../';
  const posts = sortedPosts(c);
  return html`${head(c, { root, title: `Blog | ${str(c.site && c.site.name, 100)}`, description: `Articles about 3D printing design, CNC relief, molds and 3D visualization from ${str(c.site && c.site.name, 100)}.`, path: 'blog/' })}
<body data-page="blog">
${header(c, root, false)}
<main id="main">
  <section class="section page-top" aria-labelledby="blogTitle">
    <div class="container">
      ${sectionLabel('Insights')}
      <h1 class="h2" id="blogTitle">Blog</h1>
      <ul class="post-grid">${posts.map((p) => postCard(p, root, ''))}</ul>
    </div>
  </section>
</main>
${footer(c, root)}
${pageData(c, root)}
</body>
</html>
`;
}

function postPage(c, p) {
  const root = '../../';
  const cover = safeAssetPath(p.cover);
  return html`${head(c, { root, title: `${str(p.title, 140)} | ${str(c.site && c.site.name, 100)}`, description: str(p.excerpt, 300), path: `blog/${p.slug}/`, image: cover, type: 'article' })}
<body data-page="post">
${header(c, root, false)}
<main id="main">
  <article class="post">
    <div class="container post-wrap">
      <a class="back-link" href="${root}blog/">← All articles</a>
      ${p.date ? html`<time class="post-date" datetime="${p.date}">${formatDate(p.date)}</time>` : ''}
      <h1 class="post-h1">${str(p.title, 140)}</h1>
      ${p.excerpt ? html`<p class="case-lead">${str(p.excerpt, 300)}</p>` : ''}
      ${cover ? html`<img class="post-hero" src="${root}${cover}" alt="" width="1600" height="900" decoding="async">` : ''}
      <div class="prose">${markdown(p.body, root)}</div>
      <div class="cta-box">
        <div><h2 class="cta-title">Need help with a 3D project?</h2><p class="cta-text">From print-ready files to CNC reliefs and animation.</p></div>
        <a class="btn btn-primary" href="${root}#contact">Get a Quote →</a>
      </div>
    </div>
  </article>
</main>
${footer(c, root)}
${pageData(c, root)}
</body>
</html>
`;
}

function notFound(c) {
  const root = absPath(c);
  return html`${head(c, { root, title: `Page not found | ${str(c.site && c.site.name, 100)}`, description: 'This page does not exist.', path: '' })}
<body data-page="404">
${header(c, root, false)}
<main id="main">
  <section class="section page-top notfound" aria-labelledby="nfTitle">
    <div class="container">
      <p class="nf-code" aria-hidden="true">404</p>
      <h1 class="h2" id="nfTitle">Page not found</h1>
      <p class="section-intro">The page you are looking for may have moved.</p>
      <a class="btn btn-primary" href="${root}">Back to home →</a>
    </div>
  </section>
</main>
${footer(c, root)}
${pageData(c, root)}
</body>
</html>
`;
}

function sitemap(c, today) {
  const base = siteBase(c);
  if (!base) return '';
  const urls = [{ loc: base, lastmod: today }];
  const posts = sortedPosts(c);
  if (posts.length) urls.push({ loc: `${base}blog/`, lastmod: today });
  for (const p of validProjects(c)) urls.push({ loc: `${base}projects/${p.slug}/`, lastmod: today });
  for (const p of posts) urls.push({ loc: `${base}blog/${p.slug}/`, lastmod: /^\d{4}-\d{2}-\d{2}$/.test(p.date || '') ? p.date : today });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`;
}

/* ---------------- Public API ---------------- */

// Returns Map<path, string> with every generated file.
export function buildSite(content, { today = new Date().toISOString().slice(0, 10) } = {}) {
  const c = content || {};
  const files = new Map();
  files.set('index.html', String(homePage(c)));
  const projects = validProjects(c);
  projects.forEach((p, i) => files.set(`projects/${p.slug}/index.html`, String(projectPage(c, p, i, projects))));
  const posts = sortedPosts(c);
  if (posts.length) files.set('blog/index.html', String(blogIndex(c)));
  posts.forEach((p) => files.set(`blog/${p.slug}/index.html`, String(postPage(c, p))));
  files.set('404.html', String(notFound(c)));
  const sm = sitemap(c, today);
  if (sm) files.set('sitemap.xml', sm);
  return files;
}

export const GENERATED_RE = /^(projects|blog)\/[a-z0-9-]+\/index\.html$|^blog\/index\.html$/;
