// Runs inside a sandboxed iframe (no same-origin access). Receives a CAD file as bytes and
// returns triangle meshes. It never touches the network: the WebAssembly binary is passed in.
let occt = null;
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error('reader script failed to load'));
    document.head.append(s);
  });
}
window.addEventListener('message', async (e) => {
  const d = e.data;
  if (!d || d.type !== 'read' || typeof d.id !== 'string') return;
  try {
    if (!occt) {
      await loadScript('occt-import-js.js');
      occt = await window.occtimportjs({ wasmBinary: d.wasm });
    }
    const bytes = new Uint8Array(d.bytes);
    const result = d.fmt === 'iges' ? occt.ReadIgesFile(bytes, null) : occt.ReadStepFile(bytes, null);
    e.source.postMessage({ type: 'result', id: d.id, result }, '*');
  } catch (err) {
    e.source.postMessage({ type: 'error', id: d.id, message: String((err && err.message) || err) }, '*');
  }
});
