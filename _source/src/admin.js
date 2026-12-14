// Admin panel. Authentication and storage are handled by GitHub: the admin signs in
// with a fine-grained token that can write to this repository, and every change is
// committed to the repository in one atomic commit. No secret lives in the site code.
import emailjs from '@emailjs/browser';
import {
  isValidEmail, safeAssetPath, safeExternalUrl, digitsOnly, str, arr, el, storage,
} from './lib.js';
import { buildSite, GENERATED_RE, SLUG_RE, slugify as makeSlug, thumbPath, youtubeId } from './pages.js';

// Refuse to run inside a frame (clickjacking protection; meta tags cannot set frame-ancestors).
if (window.top !== window.self) {
  document.documentElement.replaceChildren();
  throw new Error('Framed');
}

const $ = (id) => document.getElementById(id);
const API = 'https://api.github.com';
const CONTENT_PATH = 'data/content.json';
const MAX_IMAGE_INPUT = 25 * 1024 * 1024;
const MAX_MODEL = 50 * 1024 * 1024;
const MODEL_EXT = ['glb', 'stl', 'obj', 'fbx', '3mf', 'ply', 'step', 'stp', 'iges', 'igs'];
const UNITS = [['mm', 'Millimetres (mm)'], ['cm', 'Centimetres (cm)'], ['m', 'Metres (m)'], ['in', 'Inches']];
const LOGO_FILES = ['icon-512.png', 'icon-192.png', 'apple-touch-icon.png', 'favicon.ico'];

let session = null; // { owner, repo, branch, token }
let state = null; // content being edited
let originalJson = '';
let originalState = null;
let contentSha = '';
const pending = new Map(); // repo path -> { bytes: Uint8Array, url: string }
const previewUrls = new Map(); // repo path -> blob url (kept after publish until Pages redeploys)
let currentSection = 'general';
let publishing = false;
let uid = 0;
let reauth = false; // signing in again after the token expired, keeping unpublished edits

/* ---------------- Encoding helpers ---------------- */

function bytesToBase64(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}
const utf8ToBytes = (s) => new TextEncoder().encode(s);
async function gitBlobSha(bytes) {
  const head = utf8ToBytes(`blob ${bytes.length}\0`);
  const buf = new Uint8Array(head.length + bytes.length);
  buf.set(head, 0); buf.set(bytes, head.length);
  const d = new Uint8Array(await crypto.subtle.digest('SHA-1', buf));
  return [...d].map((x) => x.toString(16).padStart(2, '0')).join('');
}
function base64ToUtf8(b64) {
  const bin = atob(String(b64).replace(/\s+/g, ''));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
function randomId() {
  const b = new Uint8Array(4);
  crypto.getRandomValues(b);
  return [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
}
function slugify(s) {
  return str(s, 80).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'item';
}
function escapeAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* ---------------- GitHub API ---------------- */

class ApiError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

async function gh(path, { method = 'GET', body } = {}) {
  const headers = {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${session.token}`,
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (body) headers['Content-Type'] = 'application/json';
  let res;
  try {
    res = await fetch(`${API}${path}`, {
      method, headers, body: body ? JSON.stringify(body) : undefined, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer',
    });
  } catch {
    throw new ApiError(0, 'Could not reach GitHub. Check your internet connection.');
  }
  if (!res.ok) {
    let detail = '';
    try { detail = (await res.json()).message || ''; } catch { /* ignore */ }
    throw new ApiError(res.status, detail || `GitHub error ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}

const repoPath = () => `/repos/${encodeURIComponent(session.owner)}/${encodeURIComponent(session.repo)}`;
const encPath = (p) => p.split('/').map(encodeURIComponent).join('/');

async function getFile(path) {
  const data = await gh(`${repoPath()}/contents/${encPath(path)}?ref=${encodeURIComponent(session.branch)}`);
  if (!data || data.type !== 'file') throw new ApiError(404, `${path} was not found`);
  let text;
  if (data.content && data.encoding === 'base64') text = base64ToUtf8(data.content);
  else {
    const blob = await gh(`${repoPath()}/git/blobs/${data.sha}`);
    text = base64ToUtf8(blob.content);
  }
  return { text, sha: data.sha };
}

function friendlyApiError(err) {
  if (!(err instanceof ApiError)) return (err && err.message) || 'Something went wrong.';
  if (err.status === 401) return 'GitHub rejected the token. It may be wrong or expired.';
  if (err.status === 403) return 'This token is not allowed to change the repository. Give it "Contents: Read and write" permission for this repository.';
  if (err.status === 404) return 'Repository, branch or file not found, or the token cannot access it. Check the username, repository and branch.';
  if (err.status === 409 || err.status === 422) return `GitHub refused the change: ${err.message}`;
  return err.message;
}

/* ---------------- Session ---------------- */

function guessRepo() {
  const m = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
  const segs = location.pathname.split('/').filter(Boolean);
  const owner = m ? m[1] : '';
  let repo = '';
  if (m) repo = segs.length >= 2 ? segs[0] : `${owner}.github.io`;
  return { owner, repo };
}

function showLogin(message) {
  $('appView').hidden = true;
  $('loginView').hidden = false;
  let saved = {};
  try { saved = JSON.parse(storage.get('admin_repo') || '{}') || {}; } catch { saved = {}; }
  const guess = guessRepo();
  if (reauth && session) saved = { owner: session.owner, repo: session.repo, branch: session.branch };
  $('ghOwner').value = saved.owner || guess.owner;
  $('ghRepo').value = saved.repo || guess.repo;
  $('ghBranch').value = saved.branch || 'main';
  $('ghToken').value = '';
  setLoginStatus(message || '', message ? 'error' : '');
  ($('ghOwner').value ? $('ghToken') : $('ghOwner')).focus();
}

function setLoginStatus(text, kind) {
  const s = $('loginStatus');
  s.textContent = text;
  s.className = `status${kind ? ` is-${kind}` : ''}`;
}

async function signIn(creds, remember) {
  session = creds;
  const repo = await gh(repoPath());
  if (repo.permissions && repo.permissions.push === false) {
    throw new ApiError(403, 'no push');
  }
  const file = await getFile(CONTENT_PATH);
  let parsed;
  try { parsed = JSON.parse(file.text); } catch { throw new Error('data/content.json is not valid JSON.'); }
  if (!parsed || typeof parsed !== 'object') throw new Error('data/content.json has an unexpected format.');
  storage.set('admin_repo', JSON.stringify({ owner: creds.owner, repo: creds.repo, branch: creds.branch }));
  try {
    if (remember) sessionStorage.setItem('admin_session', JSON.stringify(creds));
    else sessionStorage.removeItem('admin_session');
  } catch { /* storage unavailable */ }
  loadState(parsed, file.sha);
  showApp();
}

function signOut(message) {
  session = null;
  state = null;
  pending.clear();
  try { sessionStorage.removeItem('admin_session'); } catch { /* ignore */ }
  showLogin(message);
}

/* ---------------- State ---------------- */

function normalize(c) {
  const o = c && typeof c === 'object' ? c : {};
  const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  o.site = obj(o.site); o.hero = obj(o.hero); o.about = obj(o.about); o.contact = obj(o.contact); o.emailjs = obj(o.emailjs);
  o.site.analytics = obj(o.site.analytics);
  o.hero.stats = arr(o.hero.stats);
  o.hero.orientation = { x: 0, y: 0, z: 0, ...obj(o.hero.orientation) };
  o.categories = arr(o.categories).map((k) => ({ id: '', label: '', ...obj(k) }));
  o.projects = arr(o.projects).map((p0) => {
    const p = obj(p0);
    return {
      ...p, tags: arr(p.tags), images: arr(p.images), beforeAfter: obj(p.beforeAfter),
      models: arr(p.models).map((m) => ({ ...obj(m), hotspots: arr(obj(m).hotspots) })),
    };
  });
  o.viewer = obj(o.viewer); o.viewer.models = arr(o.viewer.models).map((m) => ({ ...obj(m) }));
  o.industries = arr(o.industries); o.process = arr(o.process); o.faq = arr(o.faq);
  o.posts = arr(o.posts).map((x) => obj(x));
  o.about.skills = arr(o.about.skills);
  o.services = arr(o.services).map((x) => ({ ...obj(x), deliverables: arr(obj(x).deliverables) }));
  o.testimonials = arr(o.testimonials);
  o.social = arr(o.social);
  return o;
}

function loadState(parsed, sha) {
  state = normalize(parsed);
  originalJson = JSON.stringify(state);
  originalState = JSON.parse(originalJson);
  contentSha = sha;
  pending.clear();
}

function bodyImages(body) {
  const out = [];
  String(body || '').replace(/!\[[^\]]*\]\(([^)\s]+)\)/g, (m, u) => { out.push(u); return m; });
  return out;
}

function referencedFiles(s) {
  const set = new Set();
  const add = (p) => { const v = safeAssetPath(p, { allowHttps: false }); if (v) set.add(v); };
  for (const p of arr(s.projects)) {
    arr(p.images).forEach((img) => { add(img); add(thumbPath(img)); });
    add(p.thumb);
    arr(p.models).forEach((m) => add(m.file));
    add(p.beforeAfter && p.beforeAfter.before); add(p.beforeAfter && p.beforeAfter.after);
  }
  for (const x of arr(s.posts)) { add(x.cover); add(x.coverThumb); bodyImages(x.body).forEach(add); }
  add(s.hero && s.hero.model);
  arr(s.viewer && s.viewer.models).forEach((m) => add(m.file));
  add(s.site && s.site.shareImage);
  return set;
}

function isDirty() {
  return Boolean(state) && (JSON.stringify(state) !== originalJson || pending.size > 0);
}

function markDirty() {
  $('dirtyPill').hidden = !isDirty();
}

window.addEventListener('beforeunload', (e) => {
  if (isDirty()) { e.preventDefault(); e.returnValue = ''; }
});

function preview(path) {
  if (pending.has(path)) return pending.get(path).url;
  if (previewUrls.has(path)) return previewUrls.get(path);
  const safe = safeAssetPath(path, { allowHttps: false });
  return safe ? `../${safe}` : '';
}

/* ---------------- File processing ---------------- */

async function canvasBlob(canvas, type, quality) {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

async function encodeImage(bitmap, maxSide) {
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, 0, 0, w, h);
  let blob = await canvasBlob(canvas, 'image/webp', 0.86);
  let ext = 'webp';
  if (!blob || blob.type !== 'image/webp') { blob = await canvasBlob(canvas, 'image/jpeg', 0.88); ext = 'jpg'; }
  if (!blob) throw new Error('This image could not be processed.');
  return { bytes: new Uint8Array(await blob.arrayBuffer()), blob, ext };
}

async function readBitmap(file) {
  if (!/^image\/(png|jpeg|webp|gif|avif|bmp)$/.test(file.type)) throw new Error(`${file.name}: please use a PNG, JPG, WEBP or GIF image.`);
  if (file.size > MAX_IMAGE_INPUT) throw new Error(`${file.name} is larger than 25 MB.`);
  try { return await createImageBitmap(file); } catch { throw new Error(`${file.name} could not be read as an image.`); }
}

function addPending(path, bytes, blob) {
  const url = URL.createObjectURL(blob);
  pending.set(path, { bytes, url });
}

// Returns the repo path of the full-size image; a "-thumb" version is created next to it.
async function uploadImage(file, nameHint, { thumb = true } = {}) {
  const bitmap = await readBitmap(file);
  const full = await encodeImage(bitmap, 2400);
  const small = thumb ? await encodeImage(bitmap, 900) : null;
  bitmap.close();
  const base = `images/${slugify(nameHint)}-${randomId()}`;
  const fullPath = `${base}.${full.ext}`;
  addPending(fullPath, full.bytes, full.blob);
  if (small) addPending(thumbPath(fullPath), small.bytes, small.blob);
  return fullPath;
}

function pngBytesToIco(png, size) {
  const head = new Uint8Array(22);
  const v = new DataView(head.buffer);
  v.setUint16(0, 0, true); v.setUint16(2, 1, true); v.setUint16(4, 1, true);
  v.setUint8(6, size >= 256 ? 0 : size); v.setUint8(7, size >= 256 ? 0 : size);
  v.setUint8(8, 0); v.setUint8(9, 0); v.setUint16(10, 1, true); v.setUint16(12, 32, true);
  v.setUint32(14, png.length, true); v.setUint32(18, 22, true);
  const out = new Uint8Array(22 + png.length);
  out.set(head, 0); out.set(png, 22);
  return out;
}

async function uploadLogo(file) {
  const bitmap = await readBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const sx = (bitmap.width - side) / 2;
  const sy = (bitmap.height - side) / 2;
  const make = async (size) => {
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bitmap, sx, sy, side, side, 0, 0, size, size);
    const blob = await canvasBlob(c, 'image/png');
    return { blob, bytes: new Uint8Array(await blob.arrayBuffer()) };
  };
  const [i512, i192, i180, i48] = await Promise.all([make(512), make(192), make(180), make(48)]);
  bitmap.close();
  for (const p of LOGO_FILES) pending.delete(p);
  addPending('icon-512.png', i512.bytes, i512.blob);
  addPending('icon-192.png', i192.bytes, i192.blob);
  addPending('apple-touch-icon.png', i180.bytes, i180.blob);
  const ico = pngBytesToIco(i48.bytes, 48);
  addPending('favicon.ico', ico, new Blob([ico], { type: 'image/x-icon' }));
  state.site.logoVersion = Date.now();
}

async function uploadModel(file) {
  const ext = (file.name.toLowerCase().match(/\.([a-z0-9]+)$/) || [])[1] || '';
  if (ext === 'gltf') throw new Error('Please export the model as a single .glb file (a .gltf needs extra files).');
  if (!MODEL_EXT.includes(ext)) throw new Error('Supported files: GLB, STL, OBJ, FBX, 3MF, PLY, STEP, IGES.');
  if (file.size > MAX_MODEL) throw new Error(`${file.name} is larger than 50 MB. Please compress or simplify it first.`);
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (ext === 'glb' && String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]) !== 'glTF') throw new Error(`${file.name} is not a valid .glb model.`);
  const path = `models/${slugify(file.name.replace(/\.[^.]+$/, ''))}-${randomId()}.${ext}`;
  addPending(path, bytes, new Blob([bytes], { type: 'application/octet-stream' }));
  return path;
}

/* ---------------- Validation ---------------- */

function validate(s) {
  const errors = [];
  const req = (v, label) => { if (!str(v).trim()) errors.push(`${label} is required.`); };
  req(s.site.name, 'General: Site name');
  req(s.site.title, 'General: Browser tab title');
  if (s.site.url && !/^https:\/\//i.test(String(s.site.url).trim())) errors.push('General: Website address must start with https://');
  if (s.site.url && !safeExternalUrl(s.site.url)) errors.push('General: Website address is not a valid URL.');
  if (str(s.site.googleVerification).trim() && !/^[A-Za-z0-9_-]{10,100}$/.test(str(s.site.googleVerification).trim())) errors.push('General: Google verification code should only be the code (letters, numbers, - and _), not the whole tag.');
  if (str(s.site.analytics.goatcounter).trim() && !/^[a-z0-9-]{2,50}$/.test(str(s.site.analytics.goatcounter).trim())) errors.push('General: GoatCounter code should be only the name part, e.g. "axelnova" (lowercase letters, numbers, -).');
  const catIds = new Set();
  s.categories.forEach((k, i) => {
    req(k.label, `Categories: Category ${i + 1} name`);
    const id = str(k.id).trim() || makeSlug(k.label);
    if (catIds.has(id)) errors.push(`Categories: "${str(k.label)}" is used twice.`);
    catIds.add(id);
  });
  const slugs = new Set();
  s.projects.forEach((p, i) => {
    const name = str(p.title).trim() || `Project ${i + 1}`;
    req(p.title, `Projects: Project ${i + 1} title`);
    if (!arr(p.images).length && !arr(p.models).length) errors.push(`Projects: "${name}" needs at least one image or 3D model.`);
    const slug = str(p.slug).trim();
    if (slug && !SLUG_RE.test(slug)) errors.push(`Projects: "${name}" page address may only use lowercase letters, numbers and dashes.`);
    if (slug && slugs.has(slug)) errors.push(`Projects: page address "${slug}" is used by two projects.`);
    slugs.add(slug);
    if (str(p.video).trim() && !youtubeId(p.video)) errors.push(`Projects: "${name}" video must be a YouTube link.`);
    const ba = p.beforeAfter || {};
    if (Boolean(ba.before) !== Boolean(ba.after)) errors.push(`Projects: "${name}" needs both a "before" and an "after" image, or neither.`);
    arr(p.models).forEach((m, j) => req(m.title, `Projects: "${name}" model ${j + 1} name`));
  });
  const postSlugs = new Set();
  s.posts.forEach((x, i) => {
    const name = str(x.title).trim() || `Post ${i + 1}`;
    req(x.title, `Blog: Post ${i + 1} title`);
    const slug = str(x.slug).trim();
    if (slug && !SLUG_RE.test(slug)) errors.push(`Blog: "${name}" page address may only use lowercase letters, numbers and dashes.`);
    if (slug && postSlugs.has(slug)) errors.push(`Blog: page address "${slug}" is used by two posts.`);
    postSlugs.add(slug);
    if (x.date && !/^\d{4}-\d{2}-\d{2}$/.test(x.date)) errors.push(`Blog: "${name}" date is not valid.`);
    if (!str(x.body).trim()) errors.push(`Blog: "${name}" needs some text.`);
  });
  s.about.skills.forEach((k, i) => {
    req(k.name, `About: Skill ${i + 1} name`);
    const n = Number(k.level);
    if (!Number.isFinite(n) || n < 0 || n > 100) errors.push(`About: Skill "${str(k.name) || i + 1}" level must be 0–100.`);
  });
  s.services.forEach((x, i) => req(x.title, `Services: Service ${i + 1} title`));
  s.viewer.models.forEach((m, i) => req(m.title, `3D Viewer: model ${i + 1} name`));
  s.industries.forEach((x, i) => req(x.title, `Industries: Item ${i + 1} title`));
  s.process.forEach((x, i) => req(x.title, `Process: Step ${i + 1} title`));
  s.faq.forEach((x, i) => { req(x.q, `FAQ: Question ${i + 1}`); req(x.a, `FAQ: Answer ${i + 1}`); });
  s.testimonials.forEach((t, i) => { req(t.quote, `Testimonials: Testimonial ${i + 1} quote`); req(t.name, `Testimonials: Testimonial ${i + 1} name`); });
  if (s.contact.email && !isValidEmail(s.contact.email)) errors.push('Contact: Email address is not valid.');
  if (s.contact.whatsapp && digitsOnly(s.contact.whatsapp).length < 8) errors.push('Contact: WhatsApp number should include the country code, e.g. 8801XXXXXXXXX.');
  s.social.forEach((x, i) => {
    req(x.label, `Contact: Social link ${i + 1} name`);
    if (!safeExternalUrl(x.url)) errors.push(`Contact: Social link "${str(x.label) || i + 1}" must be a full address starting with https://`);
  });
  const ej = s.emailjs;
  const filled = [ej.publicKey, ej.serviceId, ej.templateId].filter((v) => str(v).trim()).length;
  if (filled > 0 && filled < 3) errors.push('Email: fill in all three EmailJS values (Public key, Service ID and Template ID) or leave all empty.');
  for (const [k, label] of [['publicKey', 'Public key'], ['serviceId', 'Service ID'], ['templateId', 'Template ID']]) {
    if (str(ej[k]).trim() && !/^[A-Za-z0-9_-]{3,100}$/.test(str(ej[k]).trim())) errors.push(`Email: ${label} contains invalid characters.`);
  }
  return errors;
}

/* ---------------- Publish (one atomic commit via the Git Data API) ---------------- */

function toast(text, kind = '', ms = 6000) {
  const t = $('toast');
  t.textContent = text;
  t.className = `toast${kind ? ` is-${kind}` : ''}`;
  t.hidden = false;
  clearTimeout(toast.timer);
  if (ms) toast.timer = setTimeout(() => { t.hidden = true; }, ms);
}

function uniqueSlug(base, taken) {
  let slug = base; let n = 2;
  while (taken.has(slug)) { slug = `${base}-${n}`; n += 1; }
  taken.add(slug);
  return slug;
}

function trimState(s) {
  const clean = JSON.parse(JSON.stringify(s));
  const trimStrings = (o) => {
    for (const [k, v] of Object.entries(o)) {
      if (typeof v === 'string') o[k] = k === 'body' ? v.replace(/\s+$/, '') : v.trim();
      else if (v && typeof v === 'object') trimStrings(v);
    }
  };
  trimStrings(clean);
  clean.version = 2;
  for (const a of ['x', 'y', 'z']) clean.hero.orientation[a] = Math.round(Math.min(180, Math.max(-180, Number(clean.hero.orientation[a]) || 0)));
  clean.contact.whatsapp = digitsOnly(clean.contact.whatsapp);
  clean.about.skills.forEach((k) => { k.level = Math.round(Math.min(100, Math.max(0, Number(k.level) || 0))); });
  const cats = new Set();
  clean.categories.forEach((k) => { k.id = uniqueSlug(SLUG_RE.test(k.id) ? k.id : (makeSlug(k.label) || 'category'), cats); });
  const taken = new Set(clean.projects.map((p) => p.slug).filter((x) => SLUG_RE.test(x || '')));
  const seen = new Set();
  clean.projects.forEach((p) => {
    p.tags = arr(p.tags).map((t) => str(t).trim()).filter(Boolean);
    if (!SLUG_RE.test(p.slug || '')) p.slug = uniqueSlug(makeSlug(p.title), taken);
    seen.add(p.slug);
    if (!cats.has(p.category)) p.category = clean.categories.length ? clean.categories[0].id : '';
    if (!(p.beforeAfter && p.beforeAfter.before && p.beforeAfter.after)) p.beforeAfter = {};
    p.models = arr(p.models).filter((m) => m.file);
    delete p.id; delete p.details;
  });
  const ptaken = new Set(clean.posts.map((x) => x.slug).filter((x) => SLUG_RE.test(x || '')));
  clean.posts.forEach((x) => {
    if (!SLUG_RE.test(x.slug || '')) x.slug = uniqueSlug(makeSlug(x.title), ptaken);
    if (!x.date) x.date = new Date().toISOString().slice(0, 10);
  });
  clean.services.forEach((x) => { x.deliverables = arr(x.deliverables).map((t) => str(t).trim()).filter(Boolean); });
  clean.viewer.models = arr(clean.viewer.models).filter((m) => m.file);
  return clean;
}

async function publish() {
  if (publishing) return;
  const errors = validate(state);
  if (errors.length) {
    renderErrors(errors);
    toast('Please fix the highlighted problems before publishing.', 'error');
    return;
  }
  renderErrors([]);
  publishing = true;
  const btn = $('publishBtn');
  btn.disabled = true;
  btn.textContent = 'Publishing…';
  try {
    const next = trimState(state);

    const ref = await gh(`${repoPath()}/git/ref/heads/${encPath(session.branch)}`);
    const headSha = ref.object.sha;
    const headCommit = await gh(`${repoPath()}/git/commits/${headSha}`);
    const tree = await gh(`${repoPath()}/git/trees/${headCommit.tree.sha}?recursive=1`);
    const blobs = arr(tree.tree).filter((t) => t.type === 'blob');
    const existing = new Set(blobs.map((t) => t.path));

    // Make sure nobody else changed the content since it was loaded (checked in the exact
    // commit we build on, so a change made in between cannot be overwritten).
    const headContent = blobs.find((t) => t.path === CONTENT_PATH);
    if (!headContent || headContent.sha !== contentSha) {
      throw new Error('The website content was changed somewhere else since you opened the admin panel. Copy any text you need, then reload this page.');
    }

    // Use a generated thumbnail only if it really exists; otherwise the card uses the full image.
    const hasFile = (path) => existing.has(path) || pending.has(path);
    for (const p of next.projects) {
      const candidate = p.images.length ? thumbPath(p.images[0]) : '';
      if (candidate && hasFile(candidate)) p.thumb = candidate;
      else if (!(p.thumb && existing.has(p.thumb))) p.thumb = '';
    }
    for (const x of next.posts) {
      const candidate = x.cover ? thumbPath(x.cover) : '';
      x.coverThumb = candidate && hasFile(candidate) ? candidate : '';
    }

    // Every page is generated here with the same code used at build time.
    const used = referencedFiles(next);
    const files = new Map(); // path -> bytes
    for (const [path, f] of pending) {
      if (used.has(path) || LOGO_FILES.includes(path)) files.set(path, f.bytes);
    }
    files.set(CONTENT_PATH, utf8ToBytes(`${JSON.stringify(next, null, 2)}\n`));
    const generated = buildSite(next);
    for (const [path, text] of generated) files.set(path, utf8ToBytes(text));

    // Pages and files that are no longer used are removed.
    const staleGenerated = blobs.map((t) => t.path).filter((path) => GENERATED_RE.test(path) && !generated.has(path));
    if (!generated.has('sitemap.xml') && existing.has('sitemap.xml')) staleGenerated.push('sitemap.xml');
    const removed = [...referencedFiles(originalState)].filter((path) => !used.has(path) && existing.has(path)).concat(staleGenerated);

    const entries = [];
    const treeSha = new Map(blobs.map((t) => [t.path, t.sha]));
    for (const [path, bytes] of files) {
      if (treeSha.get(path) === await gitBlobSha(bytes)) continue; // unchanged
      const blob = await gh(`${repoPath()}/git/blobs`, { method: 'POST', body: { content: bytesToBase64(bytes), encoding: 'base64' } });
      entries.push({ path, mode: '100644', type: 'blob', sha: blob.sha });
    }
    for (const path of removed) entries.push({ path, mode: '100644', type: 'blob', sha: null });
    if (!entries.length) { toast('Everything is already up to date. Nothing to publish.', 'success'); return; }

    const newTree = await gh(`${repoPath()}/git/trees`, { method: 'POST', body: { base_tree: headCommit.tree.sha, tree: entries } });
    const commit = await gh(`${repoPath()}/git/commits`, {
      method: 'POST',
      body: { message: `Update website content from admin panel (${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC)`, tree: newTree.sha, parents: [headSha] },
    });
    await gh(`${repoPath()}/git/refs/heads/${encPath(session.branch)}`, { method: 'PATCH', body: { sha: commit.sha, force: false } });

    for (const [path, f] of pending) previewUrls.set(path, f.url);
    const saved = await gh(`${repoPath()}/contents/${encPath(CONTENT_PATH)}?ref=${encodeURIComponent(commit.sha)}`);
    loadState(next, saved.sha);
    markDirty();
    renderSection(currentSection);
    toast('Published! Your website will update in about 1–2 minutes.', 'success', 9000);
  } catch (err) {
    if (err instanceof ApiError && err.status === 401) {
      reauth = true;
      showLogin('Your access token expired or was revoked. Enter a new token to continue. Your unpublished changes are kept.');
      return;
    }
    toast(friendlyApiError(err), 'error', 0);
  } finally {
    publishing = false;
    btn.disabled = false;
    btn.textContent = 'Publish changes';
  }
}

/* ---------------- Form building helpers ---------------- */

function field(label, input, hint) {
  const id = `f${(uid += 1)}`;
  input.id = id;
  return el('div', { className: 'field' }, [
    el('label', { for: id, text: label }),
    input,
    hint ? el('p', { className: 'hint', text: hint }) : null,
  ]);
}

function text(obj, key, label, opts = {}) {
  const input = el(opts.multiline ? 'textarea' : 'input', {
    className: 'input', maxlength: String(opts.max || 300), spellcheck: opts.spellcheck === false ? 'false' : 'true',
  });
  if (!opts.multiline) input.type = opts.type || 'text';
  if (opts.type === 'number') { input.min = '0'; input.max = '100'; input.step = '1'; }
  if (opts.placeholder) input.placeholder = opts.placeholder;
  input.value = obj[key] === undefined || obj[key] === null ? '' : String(obj[key]);
  input.addEventListener('input', () => {
    obj[key] = opts.type === 'number' ? (input.value === '' ? '' : Number(input.value)) : input.value;
    if (opts.onInput) opts.onInput(input.value);
    markDirty();
  });
  return field(label, input, opts.hint);
}

function tagsField(obj, key, label, hint) {
  const input = el('input', { className: 'input', maxlength: '300' });
  input.value = arr(obj[key]).join(', ');
  input.addEventListener('input', () => {
    obj[key] = input.value.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 12);
    markDirty();
  });
  return field(label, input, hint);
}

function fileButton(label, accept, onFiles, multiple = false) {
  const input = el('input', { type: 'file', accept });
  input.multiple = multiple;
  input.setAttribute('aria-label', label);
  input.addEventListener('change', async () => {
    const files = [...input.files];
    input.value = '';
    if (!files.length) return;
    try {
      toast('Processing…', '', 0);
      await onFiles(files);
      toast('Added. Click "Publish changes" to save it to the website.', 'success');
    } catch (err) {
      toast(err.message || 'That file could not be used.', 'error', 0);
    }
    markDirty();
    renderSection(currentSection);
  });
  return el('label', { className: 'btn btn-ghost btn-small file-label' }, [label, input]);
}

function listEditor({ items, itemLabel, render, create, max = 50, addLabel }) {
  const wrap = el('div', { className: 'group' });
  items.forEach((item, i) => {
    const move = (delta) => {
      const j = i + delta;
      if (j < 0 || j >= items.length) return;
      [items[i], items[j]] = [items[j], items[i]];
      markDirty();
      renderSection(currentSection);
    };
    const name = itemLabel(item, i);
    wrap.append(el('div', { className: 'list-item' }, [
      el('div', { className: 'list-item-head' }, [
        el('span', { className: 'list-item-title', text: name }),
        el('div', { className: 'list-item-actions' }, [
          el('button', { className: 'btn btn-ghost btn-icon', type: 'button', 'aria-label': `Move ${name} up`, text: '↑', disabled: i === 0, onclick: () => move(-1) }),
          el('button', { className: 'btn btn-ghost btn-icon', type: 'button', 'aria-label': `Move ${name} down`, text: '↓', disabled: i === items.length - 1, onclick: () => move(1) }),
          el('button', {
            className: 'btn btn-danger btn-icon', type: 'button', 'aria-label': `Remove ${name}`, text: '✕',
            onclick: () => {
              if (!window.confirm(`Remove "${name}"?`)) return;
              items.splice(i, 1);
              markDirty();
              renderSection(currentSection);
            },
          }),
        ]),
      ]),
      ...render(item, i),
    ]));
  });
  if (items.length < max) {
    wrap.append(el('button', {
      className: 'btn btn-ghost btn-small', type: 'button', text: `+ ${addLabel}`,
      onclick: () => { items.push(create()); markDirty(); renderSection(currentSection); },
    }));
  }
  return wrap;
}


function selectField(obj, key, label, options, hint) {
  const input = el('select', { className: 'input' }, options.map(([v, t]) => el('option', { value: v, text: t })));
  input.value = obj[key] === undefined ? options[0][0] : String(obj[key]);
  if (input.value !== String(obj[key])) { obj[key] = input.value; }
  input.addEventListener('change', () => { obj[key] = input.value; markDirty(); });
  return field(label, input, hint);
}

// One image with preview, upload and remove. `opts.thumb` creates a small version too.
function imageSlot(obj, key, label, hint, opts = {}) {
  const src = obj[key] ? preview(obj[key]) : '';
  const drop = () => { if (obj[key] && pending.has(obj[key])) { pending.delete(obj[key]); pending.delete(thumbPath(obj[key])); } };
  return el('div', { className: 'group' }, [
    el('p', { className: 'field-label', text: label }),
    src ? el('div', { className: 'thumbs' }, [el('div', { className: 'thumb' }, [el('img', { src, alt: label })])]) : null,
    el('div', { className: 'list-item-actions' }, [
      fileButton(src ? 'Replace image' : 'Upload image', 'image/*', async (files) => {
        const next = await uploadImage(files[0], opts.name || label, { thumb: Boolean(opts.thumb) });
        drop();
        obj[key] = next;
      }),
      src ? el('button', { className: 'btn btn-danger btn-small', type: 'button', text: 'Remove', onclick: () => { drop(); obj[key] = ''; markDirty(); renderSection(currentSection); } }) : null,
    ]),
    hint ? el('p', { className: 'hint', text: hint }) : null,
  ]);
}

function modelFormat(path) {
  return (String(path).toLowerCase().match(/\.([a-z0-9]+)$/) || [])[1] || '';
}

async function openHotspotEditor(model) {
  const dlg = el('dialog', { className: 'hs-dialog', 'aria-label': 'Hotspot editor' });
  const canvas = el('canvas', { className: 'hs-canvas', role: 'img', 'aria-label': '3D model preview' });
  const layer = el('div', { className: 'hotspot-layer' });
  const list = el('div', { className: 'hs-list' });
  const status = el('p', { className: 'hint', text: 'Loading the model…' });
  const stage = el('div', { className: 'hs-stage' }, [canvas, layer]);
  let viewer = null;
  const close = () => { dlg.close(); };
  dlg.append(
    el('div', { className: 'hs-head' }, [
      el('h3', { text: `Hotspots: ${str(model.title) || 'model'}` }),
      el('button', { className: 'btn btn-primary btn-small', type: 'button', text: 'Done', onclick: close }),
    ]),
    el('p', { className: 'hint', text: 'Click on the model to add a numbered hotspot. Visitors can click a number to read your note. Drag to rotate, scroll to zoom.' }),
    stage, status, list,
  );
  dlg.addEventListener('close', () => { if (viewer) viewer.dispose(); dlg.remove(); markDirty(); renderSection(currentSection); });
  document.body.append(dlg);
  dlg.showModal();

  const redraw = () => {
    if (!viewer) return;
    viewer.setHotspots(model.hotspots, layer, () => {});
    list.replaceChildren(...model.hotspots.map((h, i) => el('div', { className: 'list-item' }, [
      el('div', { className: 'list-item-head' }, [
        el('span', { className: 'list-item-title', text: `Hotspot ${i + 1}` }),
        el('button', { className: 'btn btn-danger btn-icon', type: 'button', text: '✕', 'aria-label': `Remove hotspot ${i + 1}`, onclick: () => { model.hotspots.splice(i, 1); markDirty(); redraw(); } }),
      ]),
      text(h, 'label', 'Title', { max: 60 }),
      text(h, 'text', 'Note', { multiline: true, max: 300 }),
    ])));
  };
  try {
    const mod = await import('./viewer.js');
    viewer = mod.createViewer(canvas, { base: '../' });
    const url = model.file && pending.has(model.file) ? pending.get(model.file).url : `../${safeAssetPath(model.file) || ''}`;
    await viewer.loadUrl(url, { format: modelFormat(model.file), unit: model.unit });
    viewer.setAutoRotate(false);
    status.textContent = '';
    viewer.setPicking(({ position, normal }) => {
      if (model.hotspots.length >= 20) { status.textContent = 'Up to 20 hotspots per model.'; return; }
      model.hotspots.push({ label: `Detail ${model.hotspots.length + 1}`, text: '', position, normal });
      markDirty(); redraw();
    });
    redraw();
  } catch (err) {
    status.textContent = (err && err.userMessage) || 'The model could not be shown.';
  }
}


async function openHeroAngle(h) {
  const dlg = el('dialog', { className: 'hs-dialog', 'aria-label': 'Hero model angle' });
  const canvas = el('canvas', { className: 'hs-canvas', role: 'img', 'aria-label': 'Hero model preview' });
  const stage = el('div', { className: 'hs-stage' }, [canvas]);
  const status = el('p', { className: 'hint', text: 'Loading the model…' });
  const o = h.orientation;
  let viewer = null;
  const rows = [['x', 'Tilt forward / back'], ['y', 'Turn left / right'], ['z', 'Lean sideways']].map(([a, label]) => {
    const range = el('input', { type: 'range', min: '-180', max: '180', step: '1', value: String(o[a] || 0), 'aria-label': label });
    const num = el('input', { type: 'number', className: 'input', min: '-180', max: '180', step: '1', value: String(o[a] || 0), 'aria-label': `${label} in degrees` });
    const set = (v) => {
      const n = Math.max(-180, Math.min(180, Math.round(Number(v) || 0)));
      o[a] = n; range.value = String(n); num.value = String(n);
      if (viewer) viewer.setOrientation(o);
      markDirty();
    };
    range.addEventListener('input', () => set(range.value));
    num.addEventListener('change', () => set(num.value));
    return el('div', { className: 'angle-row' }, [el('span', { className: 'angle-label', text: label }), range, num]);
  });
  const reset = () => { ['x', 'y', 'z'].forEach((a) => { o[a] = 0; }); rows.forEach((r) => { r.querySelectorAll('input').forEach((i) => { i.value = '0'; }); }); if (viewer) viewer.setOrientation(o); markDirty(); };
  dlg.append(
    el('div', { className: 'hs-head' }, [
      el('h3', { text: 'Hero model angle' }),
      el('button', { className: 'btn btn-primary btn-small', type: 'button', text: 'Done', onclick: () => dlg.close() }),
    ]),
    el('p', { className: 'hint', text: 'Move the sliders until the model looks right. On the real page the model keeps slowly turning around, so choose how it stands. Remember to press "Publish changes".' }),
    stage, status, ...rows,
    el('button', { className: 'btn btn-ghost btn-small', type: 'button', text: 'Reset angle', onclick: reset }),
  );
  dlg.addEventListener('close', () => { if (viewer) viewer.dispose(); dlg.remove(); renderSection(currentSection); });
  document.body.append(dlg);
  dlg.showModal();
  try {
    const mod = await import('./viewer.js');
    viewer = mod.createViewer(canvas, { base: '../', hero: true, orientation: o });
    const url = pending.has(h.model) ? pending.get(h.model).url : `../${safeAssetPath(h.model) || ''}`;
    await viewer.loadUrl(url, { format: modelFormat(h.model), unit: h.modelUnit });
    viewer.setAutoRotate(false);
    status.textContent = '';
  } catch (err) {
    status.textContent = (err && err.userMessage) || 'The model could not be shown.';
  }
}

function modelEditor(p) {
  return el('div', { className: 'group' }, [
    el('p', { className: 'field-label', text: '3D models (visitors can rotate them on the project page)' }),
    listEditor({
      items: p.models, max: p.models.length, addLabel: '',
      itemLabel: (m, i) => str(m.title) || `Model ${i + 1}`,
      create: () => ({}),
      render: (m) => [
        el('p', { className: 'hint', text: `File: ${str(m.file).split('/').pop()}` }),
        el('div', { className: 'grid-2' }, [
          text(m, 'title', 'Name shown on the tab', { max: 60 }),
          selectField(m, 'unit', 'Units used in this file', UNITS, 'Used to show the real size in mm. STL/STEP are usually mm; GLB is usually metres.'),
        ]),
        el('div', { className: 'list-item-actions' }, [
          el('button', { className: 'btn btn-ghost btn-small', type: 'button', text: `Edit hotspots (${m.hotspots.length})`, onclick: () => openHotspotEditor(m) }),
          fileButton('Replace file', '.glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs', async (files) => {
            const old = m.file;
            m.file = await uploadModel(files[0]);
            const ext = modelFormat(m.file);
            m.unit = ext === 'glb' ? 'm' : ext === 'fbx' ? 'cm' : 'mm';
            if (old && pending.has(old)) pending.delete(old);
          }),
        ]),
      ],
    }),
    fileButton('Add 3D model file', '.glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs', async (files) => {
      for (const f of files.slice(0, 6)) {
        const file = await uploadModel(f);
        const ext = modelFormat(file);
        p.models.push({ title: f.name.replace(/\.[^.]+$/, '').slice(0, 60), file, unit: ext === 'glb' ? 'm' : ext === 'fbx' ? 'cm' : 'mm', hotspots: [] });
      }
    }, true),
    el('p', { className: 'hint', text: 'GLB, STL, OBJ, FBX, 3MF, PLY, STEP or IGES, up to 50 MB each. For Android AR use an uncompressed .glb (no Draco/Meshopt). Everything on the website is public, so never upload final production files you want to keep private.' }),
  ]);
}

/* ---------------- Sections ---------------- */

const sections = [
  {
    id: 'general', label: 'General & SEO',
    intro: 'Site name, logo, and how the site appears in Google and when shared on Facebook or WhatsApp.',
    render: () => {
      const s = state.site;
      const v = Number(s.logoVersion) > 0;
      const logoSrc = pending.has('icon-192.png') ? pending.get('icon-192.png').url : (v ? `../icon-192.png?v=${Number(s.logoVersion)}` : '../favicon.svg');
      const shareSrc = s.shareImage ? preview(s.shareImage) : '';
      return [
        el('div', { className: 'grid-3' }, [
          text(s, 'name', 'Site name', { max: 60 }),
          text(s, 'logoAccent', 'Logo text (green part)', { max: 20 }),
          text(s, 'logoRest', 'Logo text (white part)', { max: 40 }),
        ]),
        el('div', { className: 'group' }, [
          el('p', { className: 'field-label', text: 'Logo / browser tab icon' }),
          el('div', { className: 'logo-preview' }, [
            el('img', { src: logoSrc, alt: 'Current logo' }),
            el('div', {}, [
              fileButton('Upload new logo', 'image/png,image/jpeg,image/webp', (files) => uploadLogo(files[0])),
              el('p', { className: 'hint', text: 'Use a square PNG, at least 512 × 512 px. It is used as the browser tab icon, phone home-screen icon and the logo in the menu bar.' }),
            ]),
          ]),
        ]),
        text(s, 'title', 'Browser tab title', { max: 120, hint: 'Shown in the browser tab and as the Google result title.' }),
        text(s, 'description', 'Description', { multiline: true, max: 300, hint: 'One or two sentences for Google and link previews.' }),
        text(s, 'url', 'Website address', { max: 200, spellcheck: false, placeholder: 'https://username.github.io/repository/' }),
        el('div', { className: 'group' }, [
          el('p', { className: 'field-label', text: 'Share image (shown when the link is shared)' }),
          shareSrc ? el('div', { className: 'thumbs' }, [el('div', { className: 'thumb' }, [el('img', { src: shareSrc, alt: 'Share image' })])]) : null,
          fileButton('Upload share image', 'image/*', async (files) => { s.shareImage = await uploadImage(files[0], 'share'); }),
        ]),
        text(s, 'footerText', 'Footer text', { max: 120 }),
        el('h3', { className: 'group-title', text: 'Google & visitor statistics' }),
        text(s, 'googleVerification', 'Google Search Console verification code', { max: 100, spellcheck: false, hint: 'Optional. In Search Console choose "HTML tag" and paste only the content="…" value here.' }),
        text(s.analytics, 'goatcounter', 'GoatCounter site code', { max: 50, spellcheck: false, hint: 'Optional. Free, cookie-free visitor statistics. Create a site at goatcounter.com and enter only the name, e.g. axelnova.' }),
      ];
    },
  },
  {
    id: 'hero', label: 'Hero (top)',
    intro: 'The first screen visitors see.',
    render: () => {
      const h = state.hero;
      return [
        text(h, 'badge', 'Small badge text', { max: 60 }),
        el('div', { className: 'grid-3' }, [
          text(h, 'line1', 'Heading line 1', { max: 30 }),
          text(h, 'highlight', 'Heading line 2 (green)', { max: 30 }),
          text(h, 'line3', 'Heading line 3', { max: 30 }),
        ]),
        text(h, 'subtitle', 'Subtitle', { multiline: true, max: 300 }),
        el('div', { className: 'grid-2' }, [
          text(h, 'primaryButton', 'Main button text', { max: 30 }),
          text(h, 'secondaryButton', 'Second button text', { max: 30 }),
        ]),
        el('h3', { className: 'group-title', text: 'Rotating 3D model in the hero' }),
        el('p', { className: 'hint', text: h.model ? `Model: ${h.model.split('/').pop()}` : 'No model: an animated shape is shown instead.' }),
        el('div', { className: 'list-item-actions' }, [
          fileButton(h.model ? 'Replace model' : 'Upload model', '.glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs', async (files) => {
            const old = h.model;
            h.model = await uploadModel(files[0]);
            h.modelUnit = modelFormat(h.model) === 'glb' ? 'm' : modelFormat(h.model) === 'fbx' ? 'cm' : 'mm';
            if (old && pending.has(old)) pending.delete(old);
          }),
          h.model ? el('button', { className: 'btn btn-danger btn-small', type: 'button', text: 'Remove model', onclick: () => { if (pending.has(h.model)) pending.delete(h.model); h.model = ''; markDirty(); renderSection(currentSection); } }) : null,
        ]),
        h.model ? selectField(h, 'modelUnit', 'Units used in this file', UNITS) : null,
        h.model ? el('button', { className: 'btn btn-ghost btn-small', type: 'button', text: 'Adjust model angle (preview)', onclick: () => openHeroAngle(h) }) : null,
        el('p', { className: 'hint', text: 'Keep it small (under 5 MB) so the home page stays fast. Phones and slow connections skip loading it automatically.' }),
        el('h3', { className: 'group-title', text: 'Numbers' }),
        listEditor({
          items: h.stats, max: 6, addLabel: 'Add number',
          itemLabel: (x, i) => `${str(x.value) || '?'} ${str(x.label) || `Number ${i + 1}`}`,
          create: () => ({ value: '', label: '' }),
          render: (x) => [el('div', { className: 'grid-2' }, [text(x, 'value', 'Value (e.g. 12+)', { max: 10 }), text(x, 'label', 'Label (e.g. Years)', { max: 30 })])],
        }),
      ];
    },
  },
  {
    id: 'categories', label: 'Categories',
    intro: 'Groups used for the filter buttons above your projects (e.g. 3D Print, CNC & Molds).',
    render: () => [listEditor({
      items: state.categories, max: 12, addLabel: 'Add category',
      itemLabel: (k, i) => str(k.label) || `Category ${i + 1}`,
      create: () => ({ id: '', label: '' }),
      render: (k) => [text(k, 'label', 'Name', { max: 40 })],
    })],
  },
  {
    id: 'projects', label: 'Projects',
    intro: 'Each project gets its own page with the 3D viewer, story, before/after slider and gallery. The first image is the card cover.',
    render: () => [listEditor({
      items: state.projects, max: 60, addLabel: 'Add project',
      itemLabel: (p, i) => str(p.title) || `Project ${i + 1}`,
      create: () => ({ slug: '', title: '', category: state.categories[0] ? state.categories[0].id : '', summary: '', client: '', year: String(new Date().getFullYear()), tags: [], images: [], thumb: '', challenge: '', solution: '', result: '', beforeAfter: {}, models: [], video: '' }),
      render: (p) => {
        const imgs = arr(p.images);
        const ba = p.beforeAfter;
        return [
          text(p, 'title', 'Title', { max: 80 }),
          el('div', { className: 'grid-2' }, [
            selectField(p, 'category', 'Category', state.categories.length ? state.categories.map((k) => [k.id || makeSlug(k.label), k.label || '(unnamed)']) : [['', 'No categories yet']]),
            text(p, 'slug', 'Page address', { max: 60, spellcheck: false, placeholder: 'leave empty to create automatically', hint: 'Becomes …/projects/<this>/ . Lowercase letters, numbers and dashes.' }),
          ]),
          text(p, 'summary', 'Short summary (card and Google)', { max: 160 }),
          el('div', { className: 'grid-2' }, [text(p, 'client', 'Client (optional)', { max: 80 }), text(p, 'year', 'Year', { max: 10 })]),
          tagsField(p, 'tags', 'Tools / tags', 'Separate with commas, e.g. Blender, ZBrush, CNC'),
          text(p, 'challenge', 'The challenge', { multiline: true, max: 1500 }),
          text(p, 'solution', 'The solution', { multiline: true, max: 1500 }),
          text(p, 'result', 'The result', { multiline: true, max: 1500 }),
          el('p', { className: 'field-label', text: 'Images' }),
          el('div', { className: 'thumbs' }, imgs.map((src, i) => el('div', { className: 'thumb' }, [
            i === 0 ? el('span', { className: 'thumb-badge', text: 'Cover' }) : null,
            el('img', { src: preview(src), alt: `Image ${i + 1}` }),
            el('div', { className: 'thumb-actions' }, [
              el('button', {
                className: 'btn btn-ghost btn-icon', type: 'button', text: '←', 'aria-label': `Move image ${i + 1} left`, disabled: i === 0,
                onclick: () => { [imgs[i - 1], imgs[i]] = [imgs[i], imgs[i - 1]]; markDirty(); renderSection(currentSection); },
              }),
              el('button', {
                className: 'btn btn-danger btn-icon', type: 'button', text: '✕', 'aria-label': `Remove image ${i + 1}`,
                onclick: () => {
                  imgs.splice(i, 1);
                  if (pending.has(src)) { pending.delete(src); pending.delete(thumbPath(src)); }
                  markDirty(); renderSection(currentSection);
                },
              }),
            ]),
          ]))),
          fileButton('Add images', 'image/*', async (files) => {
            for (const f of files.slice(0, 12)) imgs.push(await uploadImage(f, p.title || 'project'));
          }, true),
          modelEditor(p),
          el('h3', { className: 'group-title', text: 'Before / after slider (optional)' }),
          text(ba, 'title', 'Heading', { max: 60, placeholder: 'Clay model vs final render' }),
          el('div', { className: 'grid-2' }, [text(ba, 'beforeLabel', 'Left label', { max: 30, placeholder: 'Before' }), text(ba, 'afterLabel', 'Right label', { max: 30, placeholder: 'After' })]),
          el('div', { className: 'grid-2' }, [
            imageSlot(ba, 'before', 'Before image', 'Use the same size and angle for both images.', { name: 'before' }),
            imageSlot(ba, 'after', 'After image', '', { name: 'after' }),
          ]),
          text(p, 'video', 'YouTube video link (optional)', { max: 200, spellcheck: false, placeholder: 'https://www.youtube.com/watch?v=…', hint: 'Loads only when a visitor clicks play.' }),
        ];
      },
    })],
  },
  {
    id: 'viewer', label: '3D Viewer',
    intro: 'The "3D Viewer" section on the home page. Visitors can open their own files there, and the sample models below appear as "Or try a sample" buttons.',
    render: () => {
      const v = state.viewer;
      return [
        text(v, 'title', 'Section heading', { max: 60, placeholder: '3D Viewer' }),
        text(v, 'intro', 'Short text under the heading', { multiline: true, max: 300 }),
        el('h3', { className: 'group-title', text: 'Sample models' }),
        listEditor({
          items: v.models, max: v.models.length, addLabel: '',
          itemLabel: (m, i) => str(m.title) || `Model ${i + 1}`,
          create: () => ({}),
          render: (m) => [
            el('p', { className: 'hint', text: `File: ${str(m.file).split('/').pop()}` }),
            el('div', { className: 'grid-2' }, [
              text(m, 'title', 'Button name', { max: 60 }),
              selectField(m, 'unit', 'Units used in this file', UNITS),
            ]),
            fileButton('Replace file', '.glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs', async (files) => {
              const old = m.file;
              m.file = await uploadModel(files[0]);
              const ext = modelFormat(m.file);
              m.unit = ext === 'glb' ? 'm' : ext === 'fbx' ? 'cm' : 'mm';
              if (old && pending.has(old)) pending.delete(old);
            }),
          ],
        }),
        fileButton('Add sample model', '.glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs', async (files) => {
          for (const f of files.slice(0, 6)) {
            if (v.models.length >= 8) break;
            const file = await uploadModel(f);
            const ext = modelFormat(file);
            v.models.push({ title: f.name.replace(/\.[^.]+$/, '').slice(0, 60), file, unit: ext === 'glb' ? 'm' : ext === 'fbx' ? 'cm' : 'mm' });
          }
        }, true),
        el('p', { className: 'hint', text: 'Up to 8 models. Remove all to show only the "open your file" box. Everything on the website is public.' }),
      ];
    },
  },
  {
    id: 'industries', label: 'Who I Work With',
    intro: 'Client types shown on the home page, so visitors quickly see you work with people like them.',
    render: () => [listEditor({
      items: state.industries, max: 12, addLabel: 'Add client type',
      itemLabel: (x, i) => str(x.title) || `Client type ${i + 1}`,
      create: () => ({ icon: '◈', title: '', text: '' }),
      render: (x) => [
        el('div', { className: 'grid-2' }, [text(x, 'title', 'Title', { max: 60 }), text(x, 'icon', 'Icon (emoji or symbol)', { max: 4 })]),
        text(x, 'text', 'Description', { multiline: true, max: 300 }),
      ],
    })],
  },
  {
    id: 'process', label: 'Process',
    intro: 'The steps from first message to delivered files.',
    render: () => [listEditor({
      items: state.process, max: 8, addLabel: 'Add step',
      itemLabel: (x, i) => `${i + 1}. ${str(x.title) || 'Step'}`,
      create: () => ({ title: '', text: '' }),
      render: (x) => [text(x, 'title', 'Title', { max: 60 }), text(x, 'text', 'Description', { multiline: true, max: 300 })],
    })],
  },
  {
    id: 'faq', label: 'FAQ',
    intro: 'Answers to questions clients ask before hiring you. Remove all to hide the section.',
    render: () => [listEditor({
      items: state.faq, max: 30, addLabel: 'Add question',
      itemLabel: (x, i) => str(x.q) || `Question ${i + 1}`,
      create: () => ({ q: '', a: '' }),
      render: (x) => [text(x, 'q', 'Question', { max: 200 }), text(x, 'a', 'Answer', { multiline: true, max: 1500 })],
    })],
  },
  {
    id: 'blog', label: 'Blog',
    intro: 'Helpful articles bring clients from Google. Formatting: ## Heading, ### Subheading, - bullet, 1. number, **bold**, [text](https://link), and use "Insert image" for pictures.',
    render: () => [listEditor({
      items: state.posts, max: 100, addLabel: 'Add article',
      itemLabel: (x, i) => str(x.title) || `Article ${i + 1}`,
      create: () => ({ slug: '', title: '', date: new Date().toISOString().slice(0, 10), excerpt: '', cover: '', coverThumb: '', body: '' }),
      render: (x) => [
        text(x, 'title', 'Title', { max: 120 }),
        el('div', { className: 'grid-2' }, [
          text(x, 'date', 'Date', { type: 'date', max: 10 }),
          text(x, 'slug', 'Page address', { max: 60, spellcheck: false, placeholder: 'leave empty to create automatically' }),
        ]),
        text(x, 'excerpt', 'Short summary (list and Google)', { multiline: true, max: 300 }),
        imageSlot(x, 'cover', 'Cover image', '', { name: 'cover', thumb: true }),
        text(x, 'body', 'Article text', { multiline: true, max: 30000 }),
        fileButton('Insert image into text', 'image/*', async (files) => {
          const path = await uploadImage(files[0], 'blog', { thumb: false });
          x.body = `${str(x.body).replace(/\s+$/, '')}\n\n![Describe the image](${path})\n`;
        }),
      ],
    })],
  },
  {
    id: 'about', label: 'About & Skills',
    intro: 'Your introduction and software skills.',
    render: () => {
      const a = state.about;
      return [
        el('div', { className: 'grid-2' }, [text(a, 'firstName', 'First name', { max: 40 }), text(a, 'lastName', 'Last name (green)', { max: 40 })]),
        text(a, 'bio', 'Bio', { multiline: true, max: 1000 }),
        text(a, 'location', 'Location', { max: 80 }),
        text(a, 'skillsTitle', 'Skills heading', { max: 60 }),
        listEditor({
          items: a.skills, max: 20, addLabel: 'Add skill',
          itemLabel: (k, i) => str(k.name) || `Skill ${i + 1}`,
          create: () => ({ name: '', level: 80 }),
          render: (k) => [el('div', { className: 'grid-2' }, [text(k, 'name', 'Software', { max: 40 }), text(k, 'level', 'Level (0–100)', { type: 'number', max: 3 })])],
        }),
      ];
    },
  },
  {
    id: 'services', label: 'Services',
    intro: 'What you offer.',
    render: () => [listEditor({
      items: state.services, max: 12, addLabel: 'Add service',
      itemLabel: (x, i) => str(x.title) || `Service ${i + 1}`,
      create: () => ({ icon: '◈', title: '', text: '', deliverables: [] }),
      render: (x) => [
        el('div', { className: 'grid-2' }, [text(x, 'title', 'Title', { max: 60 }), text(x, 'icon', 'Icon symbol', { max: 4, hint: 'One symbol, e.g. ◈ ◉ ◍ ◇ ★' })]),
        text(x, 'text', 'Description', { multiline: true, max: 400 }),
        tagsField(x, 'deliverables', 'What the client receives (optional)', 'Separate with commas, e.g. STL, 3MF, OBJ'),
      ],
    })],
  },
  {
    id: 'testimonials', label: 'Testimonials',
    intro: 'Only publish real reviews from real clients. Remove all of them to hide this section.',
    render: () => [listEditor({
      items: state.testimonials, max: 12, addLabel: 'Add testimonial',
      itemLabel: (t, i) => str(t.name) || `Testimonial ${i + 1}`,
      create: () => ({ quote: '', name: '', role: '' }),
      render: (t) => [
        text(t, 'quote', 'Quote', { multiline: true, max: 600 }),
        el('div', { className: 'grid-2' }, [text(t, 'name', 'Name', { max: 60 }), text(t, 'role', 'Role and company', { max: 100 })]),
      ],
    })],
  },
  {
    id: 'contact', label: 'Contact & Social',
    intro: 'Contact details and social media links.',
    render: () => {
      const c = state.contact;
      return [
        el('div', { className: 'grid-3' }, [
          text(c, 'heading1', 'Heading line 1', { max: 30 }),
          text(c, 'heading2', 'Heading line 2 (green)', { max: 30 }),
          text(c, 'heading3', 'Heading line 3', { max: 30 }),
        ]),
        text(c, 'intro', 'Short intro above the form', { multiline: true, max: 400 }),
        el('div', { className: 'grid-2' }, [
          text(c, 'email', 'Email address', { type: 'email', max: 254, spellcheck: false }),
          text(c, 'location', 'Location', { max: 80 }),
        ]),
        text(c, 'whatsapp', 'WhatsApp number', { max: 20, spellcheck: false, hint: 'With country code, digits only, e.g. 8801XXXXXXXXX. Leave empty to hide.' }),
        el('h3', { className: 'group-title', text: 'Social links' }),
        listEditor({
          items: state.social, max: 12, addLabel: 'Add link',
          itemLabel: (x, i) => str(x.label) || `Link ${i + 1}`,
          create: () => ({ label: '', url: 'https://' }),
          render: (x) => [el('div', { className: 'grid-2' }, [text(x, 'label', 'Name', { max: 30 }), text(x, 'url', 'Full address', { max: 300, spellcheck: false, placeholder: 'https://' })])],
        }),
      ];
    },
  },
  {
    id: 'email', label: 'Email (EmailJS)',
    intro: 'Messages from the contact form are delivered to your inbox through EmailJS.',
    render: () => {
      const e = state.emailjs;
      const status = el('p', { className: 'status', role: 'status', 'aria-live': 'polite' });
      const testBtn = el('button', {
        className: 'btn btn-ghost btn-small', type: 'button', text: 'Send a test email',
        onclick: async () => {
          const pk = str(e.publicKey).trim(); const sid = str(e.serviceId).trim(); const tid = str(e.templateId).trim();
          if (!pk || !sid || !tid) { status.textContent = 'Fill in all three values first.'; status.className = 'status is-error'; return; }
          testBtn.disabled = true;
          status.textContent = 'Sending test…'; status.className = 'status';
          try {
            const to = isValidEmail(state.contact.email) ? state.contact.email : 'admin@example.com';
            await emailjs.send(sid, tid, {
              name: 'Admin panel test', from_name: 'Admin panel test', email: to, from_email: to, reply_to: to,
              title: 'Test message', subject: 'Test message', project_type: 'Test', budget: '-', deadline: '-', reference: '-', page: '/admin/', message: 'This is a test message from your website admin panel. If you received it, the contact form works.',
              time: new Date().toLocaleString('en-GB'),
            }, { publicKey: pk });
            status.textContent = 'Test email sent! Check your inbox (and spam folder). Remember to publish your changes.';
            status.className = 'status is-success';
          } catch (err) {
            const detail = (err && (err.text || err.message)) || 'Unknown error';
            status.textContent = `EmailJS returned an error: ${detail}. Check the three values and your EmailJS settings.`;
            status.className = 'status is-error';
          } finally { testBtn.disabled = false; }
        },
      });
      return [
        el('div', { className: 'notice notice-info' }, [
          el('strong', { text: 'Setup (one time):' }),
          el('ol', {}, [
            el('li', { text: 'Create a free account at emailjs.com and add an Email Service (e.g. Gmail). Copy its Service ID.' }),
            el('li', { text: 'Create an Email Template. Use {{name}}, {{email}}, {{title}}, {{project_type}}, {{budget}}, {{deadline}}, {{reference}}, {{message}} and {{time}} in it, and set "Reply To" to {{email}}. Copy its Template ID.' }),
            el('li', { text: 'Open Account → General and copy your Public Key.' }),
            el('li', { text: 'Open Account → Security and add your website domain to the allowed list, so nobody else can use your keys.' }),
          ]),
        ]),
        text(e, 'publicKey', 'Public key', { max: 100, spellcheck: false }),
        el('div', { className: 'grid-2' }, [
          text(e, 'serviceId', 'Service ID', { max: 100, spellcheck: false, placeholder: 'service_xxxxxxx' }),
          text(e, 'templateId', 'Template ID', { max: 100, spellcheck: false, placeholder: 'template_xxxxxxx' }),
        ]),
        el('p', { className: 'hint', text: 'These three values are public by design (EmailJS is made for websites). Never paste your EmailJS Private Key here.' }),
        testBtn,
        status,
      ];
    },
  },
];

const ORDER = ['general', 'hero', 'categories', 'projects', 'viewer', 'industries', 'services', 'process', 'blog', 'faq', 'about', 'testimonials', 'contact', 'email'];
sections.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

function renderErrors(errors) {
  const old = document.getElementById('errorBox');
  if (old) old.remove();
  if (!errors.length) return;
  const box = el('div', { className: 'notice notice-error', id: 'errorBox', role: 'alert' }, [
    el('strong', { text: 'Please fix these before publishing:' }),
    el('ul', {}, errors.map((e) => el('li', { text: `• ${e}` }))),
  ]);
  $('editor').prepend(box);
  box.scrollIntoView({ block: 'start' });
}

function renderSection(id) {
  const section = sections.find((s) => s.id === id) || sections[0];
  currentSection = section.id;
  const editor = $('editor');
  const scroll = window.scrollY;
  editor.replaceChildren(
    el('h2', { text: section.label }),
    el('p', { className: 'section-intro', text: section.intro }),
    ...section.render().filter(Boolean),
  );
  document.querySelectorAll('#sectionNav button').forEach((b) => {
    if (b.dataset.id === section.id) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
  window.scrollTo(0, scroll);
}

function showApp() {
  $('loginView').hidden = true;
  $('appView').hidden = false;
  $('sectionNav').replaceChildren(...sections.map((s) => el('li', {}, [el('button', {
    type: 'button', text: s.label, dataset: { id: s.id },
    onclick: () => { renderSection(s.id); window.scrollTo(0, 0); $('editor').focus(); },
  })])));
  renderSection('general');
  markDirty();
}

/* ---------------- Start ---------------- */

$('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const creds = {
    owner: $('ghOwner').value.trim(),
    repo: $('ghRepo').value.trim(),
    branch: $('ghBranch').value.trim() || 'main',
    token: $('ghToken').value.trim(),
  };
  if (!/^[A-Za-z0-9-]{1,39}$/.test(creds.owner)) { setLoginStatus('Enter a valid GitHub username.', 'error'); return; }
  if (!/^[A-Za-z0-9._-]{1,100}$/.test(creds.repo) || creds.repo.includes('..')) { setLoginStatus('Enter a valid repository name.', 'error'); return; }
  if (!/^[A-Za-z0-9._\-/]{1,200}$/.test(creds.branch) || creds.branch.includes('..')) { setLoginStatus('Enter a valid branch name.', 'error'); return; }
  if (!/^[A-Za-z0-9_]{20,255}$/.test(creds.token)) { setLoginStatus('Enter your GitHub access token.', 'error'); return; }
  const btn = $('loginBtn');
  btn.disabled = true;
  setLoginStatus('Signing in…');
  try {
    if (reauth && state) {
      if (!session || creds.owner !== session.owner || creds.repo !== session.repo || creds.branch !== session.branch) {
        setLoginStatus(`To keep your unpublished changes, sign in to ${session.owner}/${session.repo} (${session.branch}) again.`, 'error');
        return;
      }
      session = creds;
      await gh(repoPath());
      try {
        if ($('ghRemember').checked) sessionStorage.setItem('admin_session', JSON.stringify(creds));
      } catch { /* storage unavailable */ }
      reauth = false;
      $('loginView').hidden = true;
      $('appView').hidden = false;
      toast('Signed in again. You can publish now.', 'success');
    } else {
      await signIn(creds, $('ghRemember').checked);
    }
    $('ghToken').value = '';
  } catch (err) {
    session = null;
    setLoginStatus(friendlyApiError(err), 'error');
  } finally {
    btn.disabled = false;
  }
});

$('publishBtn').addEventListener('click', publish);
$('logoutBtn').addEventListener('click', () => {
  if (isDirty() && !window.confirm('You have unpublished changes. Sign out anyway?')) return;
  pending.clear();
  state = null;
  signOut();
});

(async () => {
  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem('admin_session') || 'null'); } catch { saved = null; }
  if (saved && saved.token) {
    try { await signIn(saved, true); return; } catch (err) { session = null; showLogin(friendlyApiError(err)); return; }
  }
  showLogin();
})();
