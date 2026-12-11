// 3D viewer engine. Loaded on demand by main.js, so three.js is only downloaded when needed.
import {
  WebGLRenderer, Scene, Color, PerspectiveCamera, DirectionalLight, HemisphereLight, Mesh,
  PlaneGeometry, ShadowMaterial, Box3, Vector3, Sphere, AnimationMixer, Timer, LoadingManager,
  PMREMGenerator, ACESFilmicToneMapping, PCFShadowMap, SRGBColorSpace,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function userError(message, cause) {
  const err = new Error(message);
  err.userMessage = message;
  err.cause = cause;
  return err;
}

function explain(err) {
  const msg = String((err && err.message) || err || '');
  if (/DRACO/i.test(msg)) return userError('This model uses Draco compression, which is not supported here. Please export it again without Draco compression.', err);
  if (/KTX2|Basis/i.test(msg)) return userError('This model uses KTX2 textures, which are not supported here. Please export it with PNG or JPEG textures.', err);
  if (/meshopt/i.test(msg)) return userError('This model uses Meshopt compression, which is not supported here.', err);
  if (/Unsupported asset|glTF versions/i.test(msg)) return userError('Only glTF 2.0 files (.glb / .gltf) are supported.', err);
  if (/Failed to load buffer|Failed to fetch|404|ERR_/i.test(msg)) return userError('Some files used by this .gltf are missing. Select the .gltf together with its .bin and texture files.', err);
  return userError('This model could not be opened. Please try a different .glb or .gltf file.', err);
}

function baseName(url) {
  const clean = decodeURIComponent(String(url).split(/[?#]/)[0]);
  return clean.split('/').pop().toLowerCase();
}

function disposeObject(root) {
  root.traverse((node) => {
    if (node.geometry) node.geometry.dispose();
    const mats = Array.isArray(node.material) ? node.material : node.material ? [node.material] : [];
    for (const m of mats) {
      for (const value of Object.values(m)) {
        if (value && value.isTexture) value.dispose();
      }
      m.dispose();
    }
  });
}

export function createViewer(canvas) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    throw userError('Your browser or device does not support WebGL, so 3D models cannot be shown here.', err);
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  scene.background = new Color(0x0d0d12);
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  scene.environmentIntensity = 0.75;

  const camera = new PerspectiveCamera(38, 1, 0.01, 1000);
  camera.position.set(3, 2, 5);

  const key = new DirectionalLight(0xffeedd, 2.2);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.02;
  scene.add(key, key.target);
  const rim = new DirectionalLight(0xaabbff, 0.8);
  scene.add(rim);
  scene.add(new HemisphereLight(0x8899ff, 0x221a10, 0.35));

  const ground = new Mesh(new PlaneGeometry(1, 1), new ShadowMaterial({ opacity: 0.35 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.2;
  controls.addEventListener('start', () => { controls.autoRotate = false; });

  let model = null;
  let mixer = null;
  const timer = new Timer();
  timer.connect(document);
  let visible = true;
  let running = false;

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w < 1 || h < 1) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function frame(time) {
    timer.update(time);
    const dt = Math.min(timer.getDelta(), 0.1);
    if (mixer) mixer.update(dt);
    controls.update();
    renderer.render(scene, camera);
  }

  function updateLoop() {
    const shouldRun = visible && Boolean(model) && !document.hidden;
    if (shouldRun === running) return;
    running = shouldRun;
    renderer.setAnimationLoop(running ? frame : null);
    if (running) timer.reset();
  }

  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize', resize);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => { visible = entries.some((e) => e.isIntersecting); updateLoop(); }).observe(canvas);
  }
  document.addEventListener('visibilitychange', updateLoop);
  resize();

  function frameModel(root) {
    const box = new Box3().setFromObject(root);
    if (box.isEmpty()) throw userError('This model is empty, so there is nothing to show.');
    const center = box.getCenter(new Vector3());
    root.position.sub(center);
    root.position.y += (box.max.y - box.min.y) / 2;
    const sphere = new Box3().setFromObject(root).getBoundingSphere(new Sphere());
    const r = Math.max(sphere.radius, 1e-4);

    ground.scale.setScalar(r * 12);
    ground.position.y = 0;
    key.position.set(r * 2, r * 4, r * 3);
    key.target.position.set(0, r * 0.5, 0);
    const cam = key.shadow.camera;
    cam.left = -r * 2; cam.right = r * 2; cam.top = r * 2; cam.bottom = -r * 2;
    cam.near = r * 0.1; cam.far = r * 12;
    cam.updateProjectionMatrix();
    rim.position.set(-r * 3, r * 2, -r * 4);

    camera.near = r / 100;
    camera.far = r * 100;
    const dist = r / Math.sin((camera.fov * Math.PI) / 360) * 1.15;
    camera.position.set(dist * 0.55, sphere.center.y + dist * 0.3, dist * 0.8);
    controls.target.copy(sphere.center);
    controls.minDistance = r * 0.2;
    controls.maxDistance = r * 20;
    camera.updateProjectionMatrix();
    controls.update();
    controls.saveState();
  }

  function setModel(gltf) {
    const root = gltf.scene || (gltf.scenes && gltf.scenes[0]);
    if (!root) throw userError('This file does not contain a 3D scene.');
    root.traverse((n) => {
      if (n.isMesh) { n.castShadow = true; n.receiveShadow = true; }
    });
    if (model) { scene.remove(model); disposeObject(model); }
    if (mixer) { mixer.stopAllAction(); mixer = null; }
    model = root;
    scene.add(root);
    frameModel(root);
    if (gltf.animations && gltf.animations.length) {
      mixer = new AnimationMixer(root);
      gltf.animations.forEach((clip) => mixer.clipAction(clip).play());
    }
    resize();
    updateLoop();
    frame();
  }

  function makeLoader(manager) {
    return new GLTFLoader(manager);
  }

  async function loadFiles(files, onProgress = () => {}) {
    const list = [...files];
    const main = list.find((f) => /\.glb$/i.test(f.name)) || list.find((f) => /\.gltf$/i.test(f.name));
    if (!main) throw userError('Please choose a .glb or .gltf file.');
    onProgress(0.1);

    if (/\.glb$/i.test(main.name)) {
      const buffer = await main.arrayBuffer();
      onProgress(0.5);
      const blocked = new LoadingManager();
      // A .glb is self-contained: never let it reach out to the network.
      blocked.setURLModifier((url) => (/^(blob:|data:)/.test(url) ? url : 'data:,'));
      const gltf = await new Promise((resolve, reject) => {
        makeLoader(blocked).parse(buffer, '', resolve, reject);
      }).catch((err) => { throw explain(err); });
      onProgress(0.9);
      setModel(gltf);
      return;
    }

    // .gltf with separate .bin / texture files chosen together.
    const urls = new Map();
    for (const f of list) urls.set(f.name.toLowerCase(), URL.createObjectURL(f));
    const ours = new Set(urls.values());
    const manager = new LoadingManager();
    manager.setURLModifier((url) => {
      if (ours.has(url) || url.startsWith('data:')) return url;
      // Relative references ("scene.bin") resolve against the blob: base, so map them by file name.
      const mapped = urls.get(baseName(url));
      if (mapped) return mapped;
      // Blob URLs created by the loader itself (embedded images) are allowed; the network is not.
      return url.startsWith('blob:') ? url : 'data:,';
    });
    try {
      const gltf = await new Promise((resolve, reject) => {
        makeLoader(manager).load(urls.get(main.name.toLowerCase()), resolve,
          (e) => { if (e && e.total) onProgress(0.1 + (e.loaded / e.total) * 0.8); }, reject);
      }).catch((err) => { throw explain(err); });
      setModel(gltf);
    } finally {
      setTimeout(() => urls.forEach((u) => URL.revokeObjectURL(u)), 5000);
    }
  }

  async function loadUrl(url, onProgress = () => {}) {
    const gltf = await new Promise((resolve, reject) => {
      makeLoader(new LoadingManager()).load(url, resolve,
        (e) => { if (e && e.total) onProgress(e.loaded / e.total); }, reject);
    }).catch((err) => { throw explain(err); });
    setModel(gltf);
  }

  return {
    loadFiles,
    loadUrl,
    hasModel: () => Boolean(model),
    setAutoRotate(on) { controls.autoRotate = Boolean(on); },
    reset() { controls.reset(); },
  };
}
