// 3D viewer engine, loaded on demand. Supports GLB/GLTF (incl. Draco + Meshopt), STL, OBJ(+MTL),
// FBX, 3MF, PLY and STEP/IGES (via OpenCascade WASM, loaded only when needed).
import {
  WebGLRenderer, Scene, Color, PerspectiveCamera, DirectionalLight, HemisphereLight, Mesh, Points,
  PlaneGeometry, ShadowMaterial, Box3, Vector3, Sphere, AnimationMixer, Timer, LoadingManager, Group,
  PMREMGenerator, ACESFilmicToneMapping, PCFShadowMap, SRGBColorSpace, MeshStandardMaterial, MeshBasicMaterial,
  PointsMaterial, BufferGeometry, Float32BufferAttribute, Uint32BufferAttribute, Raycaster, Vector2, Matrix3,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { ThreeMFLoader } from 'three/addons/loaders/3MFLoader.js';
import { PLYLoader } from 'three/addons/loaders/PLYLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const FORMATS = ['glb', 'gltf', 'stl', 'obj', 'fbx', '3mf', 'ply', 'step', 'stp', 'iges', 'igs'];
const Z_UP = new Set(['stl', '3mf', 'step', 'stp', 'iges', 'igs']);
export const UNIT_TO_MM = { mm: 1, cm: 10, m: 1000, in: 25.4 };
export function defaultUnit(format) {
  if (format === 'glb' || format === 'gltf') return 'm';
  if (format === 'fbx') return 'cm';
  return 'mm';
}
export function formatOf(name) {
  const m = String(name || '').toLowerCase().split(/[?#]/)[0].match(/\.([a-z0-9]+)$/);
  return m && FORMATS.includes(m[1]) ? m[1] : '';
}

function userError(message, cause) {
  const err = new Error(message);
  err.userMessage = message;
  err.cause = cause;
  return err;
}

function explain(err) {
  if (err && err.userMessage) return err;
  const msg = String((err && err.message) || err || '');
  if (/KTX2|Basis/i.test(msg)) return userError('This model uses KTX2 textures, which are not supported here. Please export it with PNG or JPEG textures.', err);
  if (/Unsupported asset|glTF versions/i.test(msg)) return userError('Only glTF 2.0 files are supported.', err);
  if (/Failed to load buffer|Failed to fetch|404|ERR_|missing/i.test(msg)) return userError('Some files used by this model are missing. Select the model together with its .bin, .mtl and texture files.', err);
  if (/FBX version|THREE\.FBXLoader/i.test(msg)) return userError('This FBX file could not be read. Please export it as binary FBX 7.x, or as GLB.', err);
  return userError('This model could not be opened. Please try a different file or format.', err);
}

const baseName = (url) => decodeURIComponent(String(url).split(/[?#]/)[0]).split('/').pop().toLowerCase();

function disposeObject(root) {
  root.traverse((node) => {
    if (node.geometry) node.geometry.dispose();
    const mats = [].concat(node.material || [], node.userData.originalMaterial || []);
    for (const m of mats) {
      for (const value of Object.values(m)) if (value && value.isTexture) value.dispose();
      m.dispose();
    }
  });
}

// STEP/IGES reading uses OpenCascade (WebAssembly). Its runtime needs eval, so it runs inside a
// sandboxed iframe with no access to this page, cookies or storage. Only bytes go in and meshes come out.
function readCad(base, fmt, buffer) {
  return new Promise((resolve, reject) => {
    const dir = `${base}assets/vendor/occt/`;
    const frame = document.createElement('iframe');
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    frame.hidden = true;
    const id = Math.random().toString(36).slice(2);
    let done = false;
    const finish = (fn, value) => {
      if (done) return;
      done = true;
      window.removeEventListener('message', onMessage);
      clearTimeout(timer);
      frame.remove();
      fn(value);
    };
    const onMessage = (e) => {
      if (e.source !== frame.contentWindow || !e.data || e.data.id !== id) return;
      if (e.data.type === 'result') finish(resolve, e.data.result);
      else finish(reject, userError('This STEP/IGES file could not be read.'));
    };
    const timer = setTimeout(() => finish(reject, userError('Reading this STEP/IGES file took too long. Try a smaller file.')), 180000);
    window.addEventListener('message', onMessage);
    frame.addEventListener('load', async () => {
      try {
        const wasm = await (await fetch(`${dir}occt-import-js.wasm`)).arrayBuffer();
        frame.contentWindow.postMessage({ type: 'read', id, fmt, bytes: buffer.slice(0), wasm }, '*');
      } catch {
        finish(reject, userError('The STEP/IGES reader could not be loaded. Please check your connection.'));
      }
    });
    frame.src = `${dir}sandbox.html`;
    document.body.append(frame);
  });
}

async function fetchWithProgress(url, onProgress) {
  const res = await fetch(url, { credentials: 'same-origin' });
  if (!res.ok) throw userError(`The model file could not be downloaded (error ${res.status}).`);
  const total = Number(res.headers.get('content-length')) || 0;
  if (!res.body || !total) return res.arrayBuffer();
  const reader = res.body.getReader();
  const chunks = [];
  let loaded = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    loaded += value.length;
    onProgress(Math.min(1, loaded / total));
  }
  const out = new Uint8Array(loaded);
  let o = 0;
  for (const c of chunks) { out.set(c, o); o += c.length; }
  return out.buffer;
}

export function createViewer(canvas, opts = {}) {
  const base = opts.base || '';
  const hero = Boolean(opts.hero);
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: hero, powerPreference: 'high-performance' });
  } catch (err) {
    throw userError('Your browser or device does not support WebGL, so 3D models cannot be shown here.', err);
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, hero ? 1.5 : 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.shadowMap.enabled = !hero;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const backgrounds = { dark: new Color(0x0d0d12), light: new Color(0xe9eaec) };
  scene.background = hero ? null : backgrounds.dark;
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  scene.environmentIntensity = 0.8;

  const camera = new PerspectiveCamera(36, 1, 0.01, 1000);
  camera.position.set(3, 2, 5);

  const key = new DirectionalLight(0xffeedd, 2.2);
  key.castShadow = !hero;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.02;
  const rim = new DirectionalLight(0xaabbff, hero ? 1.4 : 0.8);
  // Soft light from below so the underside and the bottom of the model are never black.
  const under = new DirectionalLight(0xfff2e0, 0.9);
  under.position.set(0.3, -1, 0.5);
  const sky = new HemisphereLight(0x8899ff, 0x6b5a48, 0.45);
  scene.add(key, key.target, rim, under, sky);
  const lightBase = [[key, key.intensity], [rim, rim.intensity], [under, under.intensity], [sky, sky.intensity]];
  const envBase = 0.8;
  function setLights(on) {
    const k = on ? 1 : 0.12;
    lightBase.forEach(([l, v]) => { l.intensity = v * k; });
    scene.environmentIntensity = envBase * k;
    renderOnce();
  }

  const ground = new Mesh(new PlaneGeometry(1, 1), new ShadowMaterial({ opacity: 0.35 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  ground.visible = !hero;
  scene.add(ground);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.autoRotate = true;
  controls.autoRotateSpeed = hero ? 0.9 : 1.2;
  if (hero) {
    controls.enableZoom = false;
    controls.enablePan = false;
    if (window.matchMedia('(pointer: coarse)').matches) controls.enabled = false;
  } else {
    controls.addEventListener('start', () => { controls.autoRotate = false; });
  }

  const pivot = new Group();
  const tilt = new Group(); // orientation chosen by the site owner (used for the hero model)
  tilt.rotation.order = 'YXZ';
  if (opts.orientation) tilt.rotation.set(...['x', 'y', 'z'].map((a) => ((Number(opts.orientation[a]) || 0) * Math.PI) / 180));
  pivot.add(tilt);
  scene.add(pivot);
  let model = null;
  let mixer = null;
  let format = '';
  let unit = 'mm';
  let mode = 'standard';
  const timer = new Timer();
  timer.connect(document);
  let visible = true;
  let running = false;
  let hotspots = [];
  let hotspotLayer = null;
  let pickHandler = null;

  const clayMaterial = new MeshStandardMaterial({ color: 0xc4c2be, roughness: 0.55, metalness: 0 });
  const wireMaterial = new MeshBasicMaterial({ color: 0xb8ff4f, wireframe: true });

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w < 1 || h < 1) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (model && !running) renderOnce();
  }

  const tmp = new Vector3();
  const tmpN = new Vector3();
  const nMat = new Matrix3();
  function updateHotspots() {
    if (!hotspotLayer || !hotspots.length) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    nMat.getNormalMatrix(pivot.matrixWorld);
    for (const hs of hotspots) {
      tmp.fromArray(hs.position);
      pivot.localToWorld(tmp);
      let facing = true;
      if (hs.normal) {
        tmpN.fromArray(hs.normal).applyMatrix3(nMat).normalize();
        facing = tmpN.dot(camera.position.clone().sub(tmp)) > 0;
      }
      tmp.project(camera);
      const onScreen = tmp.z < 1 && Math.abs(tmp.x) <= 1.05 && Math.abs(tmp.y) <= 1.05;
      hs.el.style.transform = `translate(${((tmp.x + 1) / 2) * w}px, ${((1 - tmp.y) / 2) * h}px)`;
      hs.el.classList.toggle('is-hidden', !(onScreen && facing));
    }
  }

  function renderOnce() {
    controls.update();
    renderer.render(scene, camera);
    updateHotspots();
  }

  function frame(time) {
    timer.update(time);
    const dt = Math.min(timer.getDelta(), 0.1);
    if (mixer) mixer.update(dt);
    renderOnce();
  }

  function updateLoop() {
    const shouldRun = visible && Boolean(model) && !document.hidden;
    if (shouldRun === running) return;
    running = shouldRun;
    renderer.setAnimationLoop(running ? frame : null);
    if (running) timer.reset();
  }

  const ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(canvas); else window.addEventListener('resize', resize);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => { visible = entries.some((e) => e.isIntersecting); updateLoop(); }).observe(canvas);
  }
  document.addEventListener('visibilitychange', updateLoop);
  resize();

  function frameModel() {
    pivot.position.set(0, 0, 0);
    pivot.updateMatrixWorld(true);
    const box = new Box3().setFromObject(pivot);
    if (box.isEmpty()) throw userError('This model is empty, so there is nothing to show.');
    const center = box.getCenter(new Vector3());
    pivot.position.set(-center.x, -box.min.y, -center.z);
    pivot.updateMatrixWorld(true);
    const sphere = new Box3().setFromObject(pivot).getBoundingSphere(new Sphere());
    const fitBox = new Box3().setFromObject(pivot).getSize(new Vector3());
    // Fit the largest side (not the bounding sphere), so flat objects like coins fill the view.
    const r = Math.max(Math.max(fitBox.x, fitBox.y, fitBox.z) * 0.58, sphere.radius * 0.75, 1e-6);

    ground.scale.setScalar(r * 12);
    key.position.set(r * 2, r * 4, r * 3);
    key.target.position.set(0, r * 0.5, 0);
    const cam = key.shadow.camera;
    cam.left = -r * 2; cam.right = r * 2; cam.top = r * 2; cam.bottom = -r * 2;
    cam.near = r * 0.1; cam.far = r * 12;
    cam.updateProjectionMatrix();
    rim.position.set(-r * 3, r * 2, -r * 4);

    camera.near = r / 100;
    camera.far = r * 100;
    const dist = (r / Math.sin((camera.fov * Math.PI) / 360)) * (hero ? 1.05 : 1.15);
    const dir = new Vector3(0.55, hero ? 0.2 : 0.5, 0.8).normalize();
    camera.position.copy(sphere.center).addScaledVector(dir, dist);
    controls.target.copy(sphere.center);
    controls.minDistance = r * 0.15;
    controls.maxDistance = r * 20;
    camera.updateProjectionMatrix();
    controls.update();
    controls.saveState();
  }

  function applyMode() {
    if (!model) return;
    model.traverse((n) => {
      if (!n.isMesh) return;
      if (!n.userData.originalMaterial) n.userData.originalMaterial = n.material;
      n.material = mode === 'clay' ? clayMaterial : mode === 'wireframe' ? wireMaterial : n.userData.originalMaterial;
    });
  }

  function setModel(object, animations = []) {
    if (model) { tilt.remove(model); disposeObject(model); }
    if (mixer) { mixer.stopAllAction(); mixer = null; }
    model = object;
    if (Z_UP.has(format)) model.rotation.x = -Math.PI / 2;
    model.traverse((n) => {
      if (n.isMesh) { n.castShadow = true; n.receiveShadow = true; }
    });
    tilt.add(model);
    frameModel();
    if (animations && animations.length) {
      mixer = new AnimationMixer(model);
      animations.forEach((clip) => mixer.clipAction(clip).play());
    }
    applyMode();
    resize();
    updateLoop();
    renderOnce();
  }

  function meshFromGeometry(geometry) {
    if (!geometry.getAttribute('normal') && geometry.index) geometry.computeVertexNormals();
    else if (!geometry.getAttribute('normal')) geometry.computeVertexNormals();
    const hasColors = Boolean(geometry.getAttribute('color'));
    const isPoints = format === 'ply' && !geometry.index && geometry.getAttribute('position').count % 3 !== 0;
    if (isPoints) {
      return new Points(geometry, new PointsMaterial({ size: 0.01, vertexColors: hasColors, sizeAttenuation: true }));
    }
    return new Mesh(geometry, new MeshStandardMaterial({
      color: hasColors ? 0xffffff : 0xb9bcc2, vertexColors: hasColors, roughness: 0.5, metalness: 0.15,
    }));
  }

  function gltfLoader(manager) {
    const loader = new GLTFLoader(manager);
    const draco = new DRACOLoader(manager);
    draco.setDecoderPath(`${base}assets/vendor/draco/`);
    loader.setDRACOLoader(draco);
    loader.setMeshoptDecoder(MeshoptDecoder);
    return loader;
  }

  async function parse(buffer, fmt, manager, resourcePath) {
    format = fmt;
    switch (fmt) {
      case 'glb':
      case 'gltf': {
        const data = fmt === 'gltf' ? new TextDecoder().decode(buffer) : buffer;
        const gltf = await gltfLoader(manager).parseAsync(data, resourcePath);
        const root = gltf.scene || (gltf.scenes && gltf.scenes[0]);
        if (!root) throw userError('This file does not contain a 3D scene.');
        return { object: root, animations: gltf.animations };
      }
      case 'stl':
        return { object: meshFromGeometry(new STLLoader(manager).parse(buffer)) };
      case 'ply':
        return { object: meshFromGeometry(new PLYLoader(manager).parse(buffer)) };
      case 'obj': {
        const loader = new OBJLoader(manager);
        if (manager.mtl) loader.setMaterials(manager.mtl);
        const object = loader.parse(new TextDecoder().decode(buffer));
        if (!manager.mtl) object.traverse((n) => { if (n.isMesh) n.material = new MeshStandardMaterial({ color: 0xb9bcc2, roughness: 0.5, metalness: 0.1 }); });
        return { object };
      }
      case 'fbx': {
        const object = new FBXLoader(manager).parse(buffer, resourcePath || '');
        return { object, animations: object.animations };
      }
      case '3mf':
        return { object: new ThreeMFLoader(manager).parse(buffer) };
      case 'step': case 'stp': case 'iges': case 'igs': {
        const result = await readCad(base, /^st/.test(fmt) ? 'step' : 'iges', buffer);
        if (!result || !result.success || !result.meshes || !result.meshes.length) throw userError('This STEP/IGES file could not be read.');
        const group = new Group();
        for (const m of result.meshes.slice(0, 5000)) {
          if (!m || !m.attributes || !m.attributes.position || !Array.isArray(m.attributes.position.array)) continue;
          const g = new BufferGeometry();
          g.setAttribute('position', new Float32BufferAttribute(m.attributes.position.array, 3));
          if (m.attributes.normal) g.setAttribute('normal', new Float32BufferAttribute(m.attributes.normal.array, 3));
          if (m.index) g.setIndex(new Uint32BufferAttribute(Uint32Array.from(m.index.array), 1));
          if (!m.attributes.normal) g.computeVertexNormals();
          const c = m.color ? new Color(m.color[0], m.color[1], m.color[2]) : new Color(0xb9bcc2);
          group.add(new Mesh(g, new MeshStandardMaterial({ color: c, roughness: 0.45, metalness: 0.2 })));
        }
        return { object: group };
      }
      default:
        throw userError('This file type is not supported. Use GLB, GLTF, STL, OBJ, FBX, 3MF, PLY, STEP or IGES.');
    }
  }

  // Local files chosen by the visitor (never uploaded anywhere).
  async function loadFiles(files, onProgress = () => {}) {
    const list = [...files];
    const main = list.find((f) => formatOf(f.name) && !['bin'].includes(formatOf(f.name)));
    if (!main) throw userError('Please choose a 3D model file (GLB, GLTF, STL, OBJ, FBX, 3MF, PLY, STEP or IGES).');
    const fmt = formatOf(main.name);
    const urls = new Map();
    for (const f of list) urls.set(f.name.toLowerCase(), URL.createObjectURL(f));
    const ours = new Set(urls.values());
    const manager = new LoadingManager();
    manager.setURLModifier((url) => {
      if (ours.has(url) || url.startsWith('data:')) return url;
      const mapped = urls.get(baseName(url));
      if (mapped) return mapped;
      return url.startsWith('blob:') ? url : 'data:,';
    });
    try {
      onProgress(0.1);
      const mtlFile = list.find((f) => /\.mtl$/i.test(f.name));
      if (fmt === 'obj' && mtlFile) {
        const mtl = new MTLLoader(manager).parse(await mtlFile.text(), '');
        mtl.preload();
        manager.mtl = mtl;
      }
      const buffer = await main.arrayBuffer();
      onProgress(0.4);
      const { object, animations } = await parse(buffer, fmt, manager, '').catch((e) => { throw explain(e); });
      unit = defaultUnit(fmt);
      setModel(object, animations);
      onProgress(1);
      return { format: fmt, unit };
    } finally {
      setTimeout(() => urls.forEach((u) => URL.revokeObjectURL(u)), 10000);
    }
  }

  // Files hosted on this website (or blob: previews in the admin panel).
  async function loadUrl(url, { format: fmt, unit: u, onProgress = () => {} } = {}) {
    const f = fmt || formatOf(url);
    if (!f) throw userError('Unknown model format.');
    const buffer = await fetchWithProgress(url, (p) => onProgress(p * 0.85)).catch((e) => { throw explain(e); });
    const dir = url.startsWith('blob:') ? '' : url.slice(0, url.lastIndexOf('/') + 1);
    const { object, animations } = await parse(buffer, f, new LoadingManager(), dir).catch((e) => { throw explain(e); });
    unit = UNIT_TO_MM[u] ? u : defaultUnit(f);
    setModel(object, animations);
    onProgress(1);
    return { format: f, unit };
  }

  function getDimensions() {
    if (!model) return null;
    const size = new Box3().setFromObject(model).getSize(new Vector3());
    const k = UNIT_TO_MM[unit] || 1;
    return { x: size.x * k, y: size.z * k, z: size.y * k, unit };
  }

  // Hotspots: [{ label, text, position: [x,y,z], normal: [x,y,z] }] in model (pivot) space.
  function setHotspots(list, layer, onSelect) {
    hotspotLayer = layer;
    hotspots.forEach((h) => h.el.remove());
    hotspots = (list || []).filter((h) => Array.isArray(h.position) && h.position.length === 3 && h.position.every(Number.isFinite)).map((h, i) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'hotspot';
      el.textContent = String(i + 1);
      el.setAttribute('aria-label', `Detail ${i + 1}: ${h.label || ''}`);
      el.addEventListener('click', (e) => { e.stopPropagation(); if (onSelect) onSelect(i, el); });
      layer.append(el);
      return { ...h, el };
    });
    if (model) renderOnce();
  }

  const raycaster = new Raycaster();
  let downAt = null;
  canvas.addEventListener('pointerdown', (e) => { downAt = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener('pointerup', (e) => {
    if (!pickHandler || !model || !downAt) return;
    if (Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 5) return;
    const rect = canvas.getBoundingClientRect();
    const ndc = new Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObject(model, true).find((h) => h.object.isMesh);
    if (!hit) return;
    const p = pivot.worldToLocal(hit.point.clone());
    let n = [0, 1, 0];
    if (hit.face) {
      const nm = new Matrix3().getNormalMatrix(hit.object.matrixWorld);
      const wn = hit.face.normal.clone().applyMatrix3(nm).normalize();
      const inv = new Matrix3().getNormalMatrix(pivot.matrixWorld).invert();
      n = wn.applyMatrix3(inv).normalize().toArray();
    }
    const round = (v) => Math.round(v * 1e6) / 1e6;
    pickHandler({ position: p.toArray().map(round), normal: n.map(round) });
  });

  return {
    loadFiles,
    loadUrl,
    hasModel: () => Boolean(model),
    setAutoRotate(on) { controls.autoRotate = Boolean(on); },
    reset() { controls.reset(); },
    setMode(m) { mode = ['clay', 'wireframe'].includes(m) ? m : 'standard'; applyMode(); renderOnce(); },
    setLights,
    setOrientation(o) {
      tilt.rotation.set(...['x', 'y', 'z'].map((a) => (((o && Number(o[a])) || 0) * Math.PI) / 180));
      if (model) { frameModel(); renderOnce(); }
    },
    setBackground(b) { if (!hero) { scene.background = backgrounds[b] || backgrounds.dark; renderOnce(); } },
    setUnit(u) { if (UNIT_TO_MM[u]) unit = u; },
    getDimensions,
    setHotspots,
    setPicking(handler) { pickHandler = typeof handler === 'function' ? handler : null; canvas.classList.toggle('is-picking', Boolean(pickHandler)); },
    resize,
    dispose() {
      if (model) { tilt.remove(model); disposeObject(model); model = null; }
      renderer.setAnimationLoop(null);
      renderer.dispose();
      renderer.forceContextLoss();
    },
    screenshot() {
      renderOnce();
      return canvas.toDataURL('image/png');
    },
    async exportUSDZ() {
      if (!model) throw userError('Load a model first.');
      const { USDZExporter } = await import('three/addons/exporters/USDZExporter.js');
      const holder = new Scene();
      const clone = model.clone(true);
      clone.position.set(0, 0, 0);
      const wrap = new Group();
      wrap.add(clone);
      const s = (UNIT_TO_MM[unit] || 1) / 1000;
      wrap.scale.setScalar(s);
      wrap.position.copy(pivot.position).multiplyScalar(s);
      holder.add(wrap);
      const data = await new USDZExporter().parseAsync(holder, { quickLookCompatible: true, maxTextureSize: 1024 });
      return data;
    },
  };
}
