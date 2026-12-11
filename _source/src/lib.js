// Shared, dependency-free helpers used by the public site and the admin panel.
// All rendering goes through textContent / DOM APIs: no innerHTML with data.

// Based on the WHATWG HTML email rule, but a dot in the domain is required and
// ? & % = are not allowed (they could add extra fields to a mailto: link).
export const EMAIL_RE = /^[A-Za-z0-9.!#$'*+/^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

export function isValidEmail(value) {
  const v = String(value || '').trim();
  return v.length <= 254 && EMAIL_RE.test(v);
}

// Relative asset paths inside this repository only (no "..", no protocol).
const ASSET_RE = /^(images|models)\/[A-Za-z0-9][A-Za-z0-9._\-/]*$/;

export function safeAssetPath(value, { allowHttps = false } = {}) {
  const v = String(value || '').trim();
  if (!v) return null;
  if (ASSET_RE.test(v) && !v.includes('..') && !v.includes('//')) return v;
  if (allowHttps) {
    try {
      const u = new URL(v);
      if (u.protocol === 'https:') return u.href;
    } catch { /* not a URL */ }
  }
  return null;
}

export function safeExternalUrl(value) {
  const v = String(value || '').trim();
  if (!v) return null;
  try {
    const u = new URL(v);
    if (u.protocol === 'https:' || u.protocol === 'http:') return u.href;
  } catch { /* not a URL */ }
  return null;
}

export function digitsOnly(value) {
  return String(value || '').replace(/\D+/g, '').slice(0, 20);
}

export function str(value, max = 5000) {
  if (value === null || value === undefined) return '';
  return String(value).slice(0, max);
}

export function arr(value) {
  return Array.isArray(value) ? value : [];
}

export function clampNumber(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function getPath(obj, path) {
  return path.split('.').reduce((o, k) => (o && typeof o === 'object' ? o[k] : undefined), obj);
}

// el('a', { className: 'x', href: '...' }, [children])
export function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, val] of Object.entries(props)) {
    if (val === null || val === undefined || val === false) continue;
    if (key === 'className') node.className = val;
    else if (key === 'text') node.textContent = val;
    else if (key === 'dataset') Object.assign(node.dataset, val);
    else if (key.startsWith('on') && typeof val === 'function') node.addEventListener(key.slice(2), val);
    else if (key in node && typeof val !== 'string') node[key] = val;
    else node.setAttribute(key, val === true ? '' : String(val));
  }
  for (const child of [].concat(children)) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

export function initials(name) {
  return str(name, 100)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('') || '•';
}

export const storage = {
  get(key) {
    try { return window.localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { window.localStorage.setItem(key, value); } catch { /* storage unavailable */ }
  },
};
