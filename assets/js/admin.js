import{a as ce}from"./chunks/chunk-XBJOCR7N.js";var D=class{constructor(t=0,a="Network Error"){this.status=t,this.text=a}};var ze=()=>{if(!(typeof localStorage>"u"))return{get:e=>Promise.resolve(localStorage.getItem(e)),set:(e,t)=>Promise.resolve(localStorage.setItem(e,t)),remove:e=>Promise.resolve(localStorage.removeItem(e))}};var k={origin:"https://api.emailjs.com",blockHeadless:!1,storageProvider:ze()};var Z=e=>e?typeof e=="string"?{publicKey:e}:e.toString()==="[object Object]"?e:{}:{};var Je=(e,t="https://api.emailjs.com")=>{if(!e)return;let a=Z(e);k.publicKey=a.publicKey,k.blockHeadless=a.blockHeadless,k.storageProvider=a.storageProvider,k.blockList=a.blockList,k.limitRate=a.limitRate,k.origin=a.origin||t};var de=async(e,t,a={})=>{let s=await fetch(k.origin+e,{method:"POST",headers:a,body:t}),i=await s.text(),o=new D(s.status,i);if(s.ok)return o;throw o};var me=(e,t,a)=>{if(!e||typeof e!="string")throw"The public key is required. Visit https://dashboard.emailjs.com/admin/account";if(!t||typeof t!="string")throw"The service ID is required. Visit https://dashboard.emailjs.com/admin";if(!a||typeof a!="string")throw"The template ID is required. Visit https://dashboard.emailjs.com/admin/templates"};var We=e=>{if(e&&e.toString()!=="[object Object]")throw"The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/"};var ue=e=>e.webdriver||!e.languages||e.languages.length===0;var pe=()=>new D(451,"Unavailable For Headless Browser");var Xe=(e,t)=>{if(!Array.isArray(e))throw"The BlockList list has to be an array";if(typeof t!="string")throw"The BlockList watchVariable has to be a string"};var Tt=e=>!e.list?.length||!e.watchVariable,Et=(e,t)=>e instanceof FormData?e.get(t):e[t],he=(e,t)=>{if(Tt(e))return!1;Xe(e.list,e.watchVariable);let a=Et(t,e.watchVariable);return typeof a!="string"?!1:e.list.includes(a)};var fe=()=>new D(403,"Forbidden");var Ke=(e,t)=>{if(typeof e!="number"||e<0)throw"The LimitRate throttle has to be a positive number";if(t&&typeof t!="string")throw"The LimitRate ID has to be a non-empty string"};var At=async(e,t,a)=>{let s=Number(await a.get(e)||0);return t-Date.now()+s},ge=async(e,t,a)=>{if(!t.throttle||!a)return!1;Ke(t.throttle,t.id);let s=t.id||e;return await At(s,t.throttle,a)>0?!0:(await a.set(s,Date.now().toString()),!1)};var be=()=>new D(429,"Too Many Requests");var Ye=async(e,t,a,s)=>{let i=Z(s),o=i.publicKey||k.publicKey,m=i.blockHeadless||k.blockHeadless,r=i.storageProvider||k.storageProvider,c={...k.blockList,...i.blockList},d={...k.limitRate,...i.limitRate};return m&&ue(navigator)?Promise.reject(pe()):(me(o,e,t),We(a),a&&he(c,a)?Promise.reject(fe()):await ge(location.pathname,d,r)?Promise.reject(be()):de("/api/v1.0/email/send",JSON.stringify({lib_version:"5.0.3",user_id:o,service_id:e,template_id:t,template_params:a}),{"Content-type":"application/json"}))};var Ze=e=>{if(!e||e.nodeName!=="FORM")throw"The 3rd parameter is expected to be the HTML form element or the style selector of the form"};var Lt=e=>typeof e=="string"?document.querySelector(e):e,Qe=async(e,t,a,s)=>{let i=Z(s),o=i.publicKey||k.publicKey,m=i.blockHeadless||k.blockHeadless,r=k.storageProvider||i.storageProvider,c={...k.blockList,...i.blockList},d={...k.limitRate,...i.limitRate};if(m&&ue(navigator))return Promise.reject(pe());let h=Lt(a);me(o,e,t),Ze(h);let b=new FormData(h);return he(c,b)?Promise.reject(fe()):await ge(location.pathname,d,r)?Promise.reject(be()):(b.append("lib_version","5.0.3"),b.append("service_id",e),b.append("template_id",t),b.append("user_id",o),de("/api/v1.0/email/send-form",b))};var et={init:Je,send:Ye,sendForm:Qe,EmailJSResponseStatus:D};var jt=/^[A-Za-z0-9.!#$'*+/^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;function Q(e){let t=String(e||"").trim();return t.length<=254&&jt.test(t)}var Pt=/^(images|models)\/[A-Za-z0-9][A-Za-z0-9._\-/]*$/;function A(e,{allowHttps:t=!1}={}){let a=String(e||"").trim();if(!a)return null;if(Pt.test(a)&&!a.includes("..")&&!a.includes("//"))return a;if(t)try{let s=new URL(a);if(s.protocol==="https:")return s.href}catch{}return null}function z(e){let t=String(e||"").trim();if(!t)return null;try{let a=new URL(t);if(a.protocol==="https:"||a.protocol==="http:")return a.href}catch{}return null}function ee(e){return String(e||"").replace(/\D+/g,"").slice(0,20)}function n(e,t=5e3){return e==null?"":String(e).slice(0,t)}function g(e){return Array.isArray(e)?e:[]}function ae(e,t,a,s){let i=Number(e);return Number.isFinite(i)?Math.min(a,Math.max(t,i)):s}function l(e,t={},a=[]){let s=document.createElement(e);for(let[i,o]of Object.entries(t))o==null||o===!1||(i==="className"?s.className=o:i==="text"?s.textContent=o:i==="dataset"?Object.assign(s.dataset,o):i.startsWith("on")&&typeof o=="function"?s.addEventListener(i.slice(2),o):i in s&&typeof o!="string"?s[i]=o:s.setAttribute(i,o===!0?"":String(o)));for(let i of[].concat(a))i==null||i===!1||s.append(i instanceof Node?i:document.createTextNode(String(i)));return s}var Ae={get(e){try{return window.localStorage.getItem(e)}catch{return null}},set(e,t){try{window.localStorage.setItem(e,t)}catch{}}};var Le={main:"assets/js/main.js?v=7a1f53843c",css:"assets/css/site.css?v=e00d23cfbb"};var ve=class{constructor(t){this.s=t}toString(){return this.s}},Pe=e=>new ve(String(e)),Ct={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},F=e=>String(e??"").replace(/[&<>"']/g,t=>Ct[t]);function it(e){return e==null||e===!1?"":e instanceof ve?e.s:Array.isArray(e)?e.map(it).join(""):F(e)}function f(e,...t){let a="";return e.forEach((s,i)=>{a+=s,i<t.length&&(a+=it(t[i]))}),Pe(a)}var ot=e=>Pe(JSON.stringify(e).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")),_=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;function te(e){return n(e,120).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)||"item"}var K=e=>String(e||"").replace(/\.(webp|jpg)$/i,"-thumb.$1"),Bt=/\.(glb|gltf|stl|obj|fbx|3mf|ply|step|stp|iges|igs)$/i;function Ce(e){let a=String(e||"").trim().match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/);return a?a[1]:""}function It(e,t){let a=A(t);return a?e+a:""}function ye(e,t){let a=A(t&&t.file);if(!a||!Bt.test(a))return null;let s=["mm","cm","m","in"].includes(t.unit)?t.unit:"";return{title:n(t.title,80)||a.split("/").pop(),url:e+a,file:a,unit:s,hotspots:g(t.hotspots).slice(0,20).map(i=>({label:n(i&&i.label,80),text:n(i&&i.text,300),position:g(i&&i.position).slice(0,3).map(Number),normal:g(i&&i.normal).slice(0,3).map(Number)})).filter(i=>i.position.length===3&&i.position.every(Number.isFinite))}}function $e(e){let t=z(e.site&&e.site.url);return t&&/^https:/i.test(t)?t.endsWith("/")?t:`${t}/`:""}function Rt(e){let t=$e(e);if(!t)return"/";try{return new URL(t).pathname}catch{return"/"}}function nt(e){let t=String(e||"").match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!t)return"";let a=["January","February","March","April","May","June","July","August","September","October","November","December"];return`${Number(t[3])} ${a[Number(t[2])-1]||""} ${t[1]}`}function se(e){return g(e.posts).filter(t=>t&&_.test(t.slug||"")&&n(t.title)).slice().sort((t,a)=>String(a.date||"").localeCompare(String(t.date||"")))}function Be(e){return g(e.projects).filter(t=>t&&_.test(t.slug||"")&&n(t.title))}function je(e,t){let a=[],s=/\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g,i=0,o,m=String(e);for(;o=s.exec(m);){if(a.push(F(m.slice(i,o.index))),o[1])a.push(`<strong>${F(o[1])}</strong>`);else if(o[2])a.push(`<em>${F(o[2])}</em>`);else{let r=z(o[4])||(o[4].startsWith("#")?o[4]:"");a.push(r?`<a href="${F(r)}"${r.startsWith("http")?' target="_blank" rel="noopener noreferrer"':""}>${F(o[3])}</a>`:F(o[3]))}i=s.lastIndex}return a.push(F(m.slice(i))),a.join("")}function Dt(e,t){let a=String(e||"").replace(/\r/g,"").split(`
`),s=[],i=[],o=null,m=()=>{i.length&&(s.push(`<p>${je(i.join(" "),t)}</p>`),i=[])},r=()=>{o&&(s.push(`<${o.tag}>${o.items.map(c=>`<li>${je(c,t)}</li>`).join("")}</${o.tag}>`),o=null)};for(let c of a){let d=c.trim(),h;if(!d){m(),r();continue}if(h=d.match(/^(#{2,3})\s+(.+)$/)){m(),r(),s.push(`<h${h[1].length}>${je(h[2],t)}</h${h[1].length}>`);continue}if(h=d.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/)){m(),r();let b=It(t,h[2]);b&&s.push(`<figure><img src="${F(b)}" alt="${F(h[1])}" loading="lazy" decoding="async"></figure>`);continue}if(h=d.match(/^[-*]\s+(.+)$/)){m(),(!o||o.tag!=="ul")&&(r(),o={tag:"ul",items:[]}),o.items.push(h[1]);continue}if(h=d.match(/^\d+[.)]\s+(.+)$/)){m(),(!o||o.tag!=="ol")&&(r(),o={tag:"ol",items:[]}),o.items.push(h[1]);continue}r(),i.push(d)}return m(),r(),Pe(s.join(`
`))}var Ot="default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self'; font-src 'self'; img-src 'self' data: blob: https://i.ytimg.com https://*.goatcounter.com; media-src 'self' blob:; connect-src 'self' blob: data: https://api.emailjs.com; frame-src 'self' https://www.youtube-nocookie.com; worker-src 'self' blob:; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests",tt,at;function ie(e,{root:t,title:a,description:s,path:i,image:o,type:m="website",jsonLd:r}){let c=e.site||{},d=$e(e),h=d?d+(i||""):"",b=o&&d?d+o:"",y=Math.floor(Number(c.logoVersion))>0?`?v=${Math.floor(Number(c.logoVersion))}`:"",S=/^[A-Za-z0-9_-]{10,100}$/.test(n(c.googleVerification))?c.googleVerification:"";return f(at||(at=ce([`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="`,`">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#070809">
<title>`,`</title>
<meta name="description" content="`,`">
`,'<meta property="og:type" content="',`">
<meta property="og:site_name" content="`,`">
<meta property="og:title" content="`,`">
<meta property="og:description" content="`,`">
`,"",`<meta name="twitter:card" content="summary_large_image">
`,'<link rel="icon" href="',"favicon.ico",`" sizes="48x48">
`,`
<link rel="apple-touch-icon" href="`,"apple-touch-icon.png",`">
<link rel="manifest" href="`,`site.webmanifest">
<link rel="preload" href="`,`assets/fonts/syne-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="`,"",`">
<script type="module" src="`,"",`"><\/script>
`,"</head>"])),Ot,a,s,h?f`<link rel="canonical" href="${h}">\n`:"",m,n(c.name,100),a,s,h?f`<meta property="og:url" content="${h}">\n`:"",b?f`<meta property="og:image" content="${b}">\n`:"",S?f`<meta name="google-site-verification" content="${S}">\n`:"",t,y,y?f`<link rel="icon" href="${t}icon-192.png${y}" type="image/png" sizes="192x192">`:f`<link rel="icon" href="${t}favicon.svg" type="image/svg+xml">`,t,y,t,t,t,Le.css,t,Le.main,r?f(tt||(tt=ce(['<script type="application/ld+json">',`<\/script>
`],['<script type="application/ld+json">',"<\/script>\\n"])),ot(r)):"")}function oe(e,t,a){let s=e.site||{},i=c=>a?`#${c}`:`${t}#${c}`,m=Math.floor(Number(s.logoVersion))>0?`${t}icon-192.png?v=${Math.floor(Number(s.logoVersion))}`:`${t}favicon.svg`,r=se(e).length>0;return f`
<a class="skip-link" href="#main">Skip to content</a>
<div class="progress-bar" id="progressBar" aria-hidden="true"></div>
<div class="cursor-dot" id="cursorDot" aria-hidden="true"></div>
<div class="cursor-ring" id="cursorRing" aria-hidden="true"></div>
<header class="site-header">
  <nav class="nav" aria-label="Main">
    <a class="brand" href="${a?"#hero":`${t}`}">
      <img class="brand-mark" src="${m}" alt="" width="28" height="28">
      <span class="brand-text"><em>${n(s.logoAccent,20)}</em>${n(s.logoRest,40)}</span>
    </a>
    <button class="menu-toggle" id="menuToggle" type="button" aria-expanded="false" aria-controls="navLinks">
      <span class="sr-only">Open menu</span>
      <span class="menu-bar" aria-hidden="true"></span>
      <span class="menu-bar" aria-hidden="true"></span>
      <span class="menu-bar" aria-hidden="true"></span>
    </button>
    <ul class="nav-links" id="navLinks">
      <li><a href="${i("work")}">Work</a></li>
      <li><a href="${i("services")}">Services</a></li>
      <li><a href="${i("viewer")}">3D Viewer</a></li>
      <li><a href="${i("process")}">Process</a></li>
      ${r?f`<li><a href="${t}blog/">Blog</a></li>`:""}
      <li><a href="${i("faq")}">FAQ</a></li>
      <li class="nav-cta-item"><a class="nav-cta" href="${i("contact")}">Get a Quote</a></li>
    </ul>
  </nav>
</header>`}function ne(e,t){let a=e.site||{},s=g(e.social).map(o=>({url:z(o&&o.url),label:n(o&&o.label,40)})).filter(o=>o.url),i=ee(e.contact&&e.contact.whatsapp);return f`
<footer class="site-footer">
  <div class="container footer-inner">
    <p class="brand-text footer-brand"><em>${n(a.logoAccent,20)}</em>${n(a.logoRest,40)}</p>
    <p class="footer-copy">© <span id="year">${new Date().getFullYear()}</span> ${n(a.name,100)}. ${n(a.footerText,200)}</p>
    <ul class="footer-links">${s.map(o=>f`<li><a href="${o.url}" target="_blank" rel="noopener noreferrer">${o.label||"Link"}</a></li>`)}</ul>
  </div>
${i.length>=8?f`<a class="wa-float" href="https://wa.me/${i}?text=${encodeURIComponent("Hi! I found your website and I'd like to discuss a 3D project.")}" target="_blank" rel="noopener noreferrer">
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3C6.9 3 3 6.6 3 11.2c0 2.4 1.1 4.6 2.9 6.1L5 21l4.1-1.9c.9.3 1.9.4 2.9.4 5.1 0 9-3.6 9-8.2S17.1 3 12 3zm-4 9.4a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4zm4 0a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4zm4 0a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4z"/></svg>
  <span>WhatsApp</span>
</a>`:""}
</footer>`}var st;function le(e,t,a={}){let s=e.emailjs||{},i=n(e.site&&e.site.analytics&&e.site.analytics.goatcounter,60).trim();return f(st||(st=ce(['<script type="application/json" id="pageData">',"<\/script>"])),ot({root:t,email:Q(e.contact&&e.contact.email)?e.contact.email.trim():"",emailjs:{publicKey:n(s.publicKey,100).trim(),serviceId:n(s.serviceId,100).trim(),templateId:n(s.templateId,100).trim()},goatcounter:/^[a-z0-9-]{2,50}$/.test(i)?i:"",...a}))}function lt(e,{upload:t=!1,title:a=""}={}){return f`
<div class="viewer" id="${e}" data-viewer="${e}">
  <canvas class="viewer-canvas" role="img" aria-label="${a?`3D model: ${a}`:"3D model preview"}"></canvas>
  <div class="hotspot-layer" aria-live="polite"></div>
  <div class="hotspot-card" role="dialog" aria-modal="false" hidden><button class="hotspot-close" type="button" aria-label="Close detail">✕</button><p class="hotspot-title"></p><p class="hotspot-text"></p></div>
  ${t?f`<div class="viewer-drop">
    <div class="viewer-icon" aria-hidden="true">⬡</div>
    <p class="viewer-drop-title">Open your 3D file</p>
    <p class="viewer-drop-text">GLB · GLTF · STL · OBJ · FBX · 3MF · PLY · STEP · IGES<br>Drag &amp; drop or click to choose. Files stay on your device.</p>
    <div class="viewer-drop-actions">
      <label class="btn btn-primary btn-small file-btn">Choose File<input class="file-input" type="file" data-role="file" multiple></label>
    </div>
    <div class="viewer-samples" data-role="samples" hidden></div>
  </div>`:""}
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
      ${t?f`<label class="chip file-btn">Open file<input class="file-input" type="file" data-role="file" multiple></label>`:""}
    </div>
  </div>
  <p class="viewer-error" role="alert" hidden></p>
</div>`}var C=e=>f`<div class="section-label"><span class="section-line"></span><span class="section-tag">${e}</span></div>`;function Mt(e,t,a,s){let i=A(t.thumb)||A(g(t.images)[0]),o=g(e.categories).find(m=>m&&m.id===t.category);return f`<li class="project-item" data-category="${n(t.category,40)}">
  <a class="project-card reveal" href="${a}projects/${t.slug}/">
    <span class="project-thumb">${i?f`<img src="${a}${i}" alt="" width="800" height="500" loading="${s<3?"eager":"lazy"}" decoding="async">`:""}
      ${g(t.models).some(m=>ye(a,m))?f`<span class="badge-3d">3D</span>`:""}
      <span class="project-overlay" aria-hidden="true"><span>View case study →</span></span></span>
    <span class="project-info">
      ${o?f`<span class="project-cat">${n(o.label,40)}</span>`:""}
      <span class="project-title">${n(t.title,120)}</span>
      <span class="project-summary">${n(t.summary,300)}</span>
      <span class="tags">${g(t.tags).slice(0,6).map(m=>f`<span class="tag">${n(m,30)}</span>`)}</span>
    </span>
  </a>
</li>`}function rt(e,t,a){let s=A(e.coverThumb)||A(e.cover);return f`<li><a class="post-card reveal" href="${a}${e.slug}/">
  ${s?f`<span class="post-cover"><img src="${t}${s}" alt="" width="800" height="450" loading="lazy" decoding="async"></span>`:""}
  <span class="post-info">
    ${e.date?f`<time class="post-date" datetime="${e.date}">${nt(e.date)}</time>`:""}
    <span class="post-title">${n(e.title,140)}</span>
    <span class="post-excerpt">${n(e.excerpt,300)}</span>
    <span class="post-more">Read more →</span>
  </span>
</a></li>`}function Ut(e){let a=e.site||{},s=e.hero||{},i=e.about||{},o=e.contact||{},m=Be(e),r=g(e.categories).filter(u=>u&&u.id&&m.some(P=>P.category===u.id)),c=se(e).slice(0,3),d=Q(o.email)?o.email.trim():"",h=ee(o.whatsapp),b=ye("",{file:s.model,unit:s.modelUnit,title:"Hero model"});if(b){let u=s.orientation||{};b.orientation={x:ae(u.x,-180,180,0),y:ae(u.y,-180,180,0),z:ae(u.z,-180,180,0)}}let y=g(e.viewer&&e.viewer.models).map(u=>ye("",u)).filter(Boolean).slice(0,8),S=g(e.testimonials).filter(u=>u&&n(u.quote)),j=g(e.services).map(u=>n(u&&u.title,60)).filter(Boolean),G=g(e.social).map(u=>z(u&&u.url)).filter(Boolean),R=$e(e),V=A(a.shareImage),T={"@context":"https://schema.org","@type":"ProfessionalService",name:n(a.name,100),description:n(a.description,300),...R?{url:R}:{},...R&&V?{image:R+V}:{},...d?{email:d}:{},...h.length>=8?{telephone:`+${h}`}:{},...o.location?{address:{"@type":"PostalAddress",addressLocality:n(o.location,80)}}:{},...G.length?{sameAs:G}:{},knowsAbout:j};return f`${ie(e,{root:"",title:n(a.title,200)||n(a.name,100),description:n(a.description,300),path:"",image:V,jsonLd:T})}
<body data-page="home">
${oe(e,"",!0)}
<main id="main">
  <section class="hero" id="hero" aria-labelledby="heroTitle">
    <div class="particles" id="particles" aria-hidden="true"></div>
    <div class="container hero-grid">
      <div class="hero-copy">
        ${C(n(s.badge,60))}
        <h1 class="hero-title" id="heroTitle">${n(s.line1,30)}<br><span class="accent">${n(s.highlight,30)}</span><br>${n(s.line3,30)}</h1>
        <p class="hero-sub">${n(s.subtitle,300)}</p>
        <div class="hero-buttons">
          <a class="btn btn-primary" href="#work">${n(s.primaryButton,30)} <span aria-hidden="true">↗</span></a>
          <a class="btn btn-ghost" href="#contact">${n(s.secondaryButton,30)} <span aria-hidden="true">→</span></a>
        </div>
        ${g(s.stats).length?f`<dl class="stats">${g(s.stats).slice(0,4).map(u=>f`<div><dt>${n(u&&u.label,40)}</dt><dd>${n(u&&u.value,20)}</dd></div>`)}</dl>`:""}
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="hero-shape"><div class="shape"><div class="shape-outer"></div><div class="shape-ring"></div><div class="shape-core"></div></div></div>
        ${b?f`<canvas class="hero-canvas" id="heroCanvas"></canvas><p class="hero-hint">Drag to rotate</p>`:""}
      </div>
    </div>
  </section>

  ${g(e.industries).length?f`<section class="section section-alt" id="industries" aria-labelledby="industriesTitle">
    <div class="container">
      ${C("Who I Work With")}
      <h2 class="h2" id="industriesTitle">Built for <span class="accent">makers &amp; brands</span></h2>
      <ul class="card-grid">${g(e.industries).slice(0,12).map(u=>f`<li><div class="info-card reveal">
        <div class="info-icon" aria-hidden="true">${n(u&&u.icon,4)||"\u25C8"}</div>
        <h3 class="info-title">${n(u&&u.title,80)}</h3>
        <p class="info-text">${n(u&&u.text,300)}</p></div></li>`)}</ul>
    </div>
  </section>`:""}

  <section class="section" id="services" aria-labelledby="servicesTitle">
    <div class="container">
      ${C("What I Do")}
      <h2 class="h2" id="servicesTitle">Services &amp; <span class="accent">Expertise</span></h2>
      <ul class="card-grid">${g(e.services).slice(0,12).map(u=>f`<li><div class="info-card service reveal">
        <div class="info-icon" aria-hidden="true">${n(u&&u.icon,4)||"\u25C8"}</div>
        <h3 class="info-title">${n(u&&u.title,80)}</h3>
        <p class="info-text">${n(u&&u.text,400)}</p>
        ${g(u&&u.deliverables).length?f`<p class="info-meta">${g(u.deliverables).slice(0,8).map(P=>n(P,20)).join(" \xB7 ")}</p>`:""}</div></li>`)}</ul>
    </div>
  </section>

  <section class="section section-alt" id="work" aria-labelledby="workTitle">
    <div class="container">
      ${C("Selected Work")}
      <h2 class="h2" id="workTitle">Featured Projects</h2>
      ${r.length>1?f`<div class="filters" role="group" aria-label="Filter projects by category">
        <button class="chip chip-active" type="button" data-filter="all" aria-pressed="true">All</button>
        ${r.map(u=>f`<button class="chip" type="button" data-filter="${n(u.id,40)}" aria-pressed="false">${n(u.label,40)}</button>`)}
      </div>`:""}
      <ul class="project-grid" id="projectGrid">${m.length?m.map((u,P)=>Mt(e,u,"",P)):f`<li class="empty-note">New projects are coming soon.</li>`}</ul>
      <p class="filter-empty" id="filterEmpty" hidden>No projects in this category yet.</p>
    </div>
  </section>

  <section class="section" id="viewer" aria-labelledby="viewerTitle">
    <div class="container">
      ${C("Interactive")}
      <h2 class="h2" id="viewerTitle">${n(e.viewer&&e.viewer.title,60)||"3D Viewer"}</h2>
      <p class="section-intro">${n(e.viewer&&e.viewer.intro,300)||"Open your own 3D file right in the browser, from print-ready STL to CAD STEP files. Nothing is uploaded."}</p>
      ${lt("viewerHome",{upload:!0})}
    </div>
  </section>

  ${g(e.process).length?f`<section class="section section-alt" id="process" aria-labelledby="processTitle">
    <div class="container">
      ${C("How It Works")}
      <h2 class="h2" id="processTitle">From idea to <span class="accent">ready files</span></h2>
      <ol class="process">${g(e.process).slice(0,8).map((u,P)=>f`<li class="process-step reveal">
        <span class="process-num" aria-hidden="true">${String(P+1).padStart(2,"0")}</span>
        <h3 class="info-title">${n(u&&u.title,80)}</h3>
        <p class="info-text">${n(u&&u.text,300)}</p></li>`)}</ol>
    </div>
  </section>`:""}

  <section class="section" id="about" aria-labelledby="aboutTitle">
    <div class="container two-col">
      <div>
        ${C("About")}
        <h2 class="h2 h2-tight" id="aboutTitle">${n(i.firstName,40)}<br><span class="accent">${n(i.lastName,40)}</span></h2>
        <p class="about-bio">${n(i.bio,1500)}</p>
        ${i.location?f`<p class="about-meta"><span aria-hidden="true">📍</span> ${n(i.location,80)}</p>`:""}
        ${d?f`<p class="about-meta"><span aria-hidden="true">✉</span> <a class="text-link" href="mailto:${encodeURI(d)}">${d}</a></p>`:""}
      </div>
      <div>
        <h3 class="skills-title">${n(i.skillsTitle,60)}</h3>
        <ul class="skills">${g(i.skills).slice(0,20).map(u=>{let P=ae(u&&u.level,0,100,0);return f`<li class="skill"><div class="skill-head"><span>${n(u&&u.name,60)}</span><span class="skill-value">${P}%</span></div>
          <div class="skill-track" role="progressbar" aria-label="${n(u&&u.name,60)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${P}"><div class="skill-fill" data-level="${P}"></div></div></li>`})}</ul>
      </div>
    </div>
  </section>

  ${S.length?f`<section class="section section-alt" id="testimonials" aria-labelledby="testimonialsTitle">
    <div class="container">
      ${C("Client Love")}
      <h2 class="h2" id="testimonialsTitle">Testimonials</h2>
      <ul class="card-grid">${S.slice(0,12).map(u=>f`<li><figure class="testimonial reveal">
        <div class="testimonial-mark" aria-hidden="true">“</div>
        <blockquote class="testimonial-quote"><p>${n(u.quote,600)}</p></blockquote>
        <figcaption class="testimonial-person"><span class="avatar" aria-hidden="true">${Ft(u.name)}</span>
          <span><span class="person-name">${n(u.name,80)}</span><br><span class="person-role">${n(u.role,120)}</span></span></figcaption>
      </figure></li>`)}</ul>
    </div>
  </section>`:""}

  ${c.length?f`<section class="section" id="insights" aria-labelledby="insightsTitle">
    <div class="container">
      ${C("Insights")}
      <h2 class="h2" id="insightsTitle">From the <span class="accent">Blog</span></h2>
      <ul class="post-grid">${c.map(u=>rt(u,"","blog/"))}</ul>
      <p class="more-link"><a class="btn btn-ghost" href="blog/">All articles →</a></p>
    </div>
  </section>`:""}

  ${g(e.faq).length?f`<section class="section section-alt" id="faq" aria-labelledby="faqTitle">
    <div class="container faq-wrap">
      ${C("FAQ")}
      <h2 class="h2" id="faqTitle">Questions &amp; <span class="accent">Answers</span></h2>
      <div class="faq">${g(e.faq).slice(0,30).map(u=>f`<details class="faq-item"><summary>${n(u&&u.q,200)}</summary><p>${n(u&&u.a,1500)}</p></details>`)}</div>
    </div>
  </section>`:""}

  <section class="section" id="contact" aria-labelledby="contactTitle">
    <div class="container two-col">
      <div>
        ${C("Get a Quote")}
        <h2 class="h2" id="contactTitle">${n(o.heading1,30)}<br><span class="accent">${n(o.heading2,30)}</span><br>${n(o.heading3,30)}</h2>
        <p class="contact-intro">${n(o.intro,400)}</p>
        <ul class="contact-list">
          ${d?f`<li class="contact-item"><span class="contact-icon" aria-hidden="true">✉</span><div><p class="contact-label">Email</p><a class="contact-value text-link" href="mailto:${encodeURI(d)}">${d}</a></div></li>`:""}
          ${o.location?f`<li class="contact-item"><span class="contact-icon" aria-hidden="true">📍</span><div><p class="contact-label">Location</p><p class="contact-value">${n(o.location,80)}</p></div></li>`:""}
          ${h.length>=8?f`<li class="contact-item"><span class="contact-icon" aria-hidden="true">💬</span><div><p class="contact-label">WhatsApp</p><a class="contact-value accent-link" href="https://wa.me/${h}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp →</a></div></li>`:""}
        </ul>
      </div>
      <form class="contact-form glass" id="contactForm" novalidate>
        <div class="form-row">
          <div class="field"><label for="cfFirst">First name <span class="req" aria-hidden="true">*</span></label><input class="input" id="cfFirst" name="first_name" type="text" autocomplete="given-name" maxlength="60" required></div>
          <div class="field"><label for="cfLast">Last name</label><input class="input" id="cfLast" name="last_name" type="text" autocomplete="family-name" maxlength="60"></div>
        </div>
        <div class="field"><label for="cfEmail">Email address <span class="req" aria-hidden="true">*</span></label><input class="input" id="cfEmail" name="email" type="email" inputmode="email" autocomplete="email" maxlength="254" required></div>
        <div class="form-row">
          <div class="field"><label for="cfType">Project type</label><select class="input" id="cfType" name="project_type"><option value="">Choose…</option>${j.map(u=>f`<option>${u}</option>`)}<option>Other</option></select></div>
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
${ne(e,"")}
${le(e,"",{hero:b,viewers:{viewerHome:{models:[],samples:y,upload:!0}}})}
</body>
</html>
`}function Ft(e){return n(e,100).split(/\s+/).filter(Boolean).slice(0,2).map(t=>t[0].toUpperCase()).join("")||"\u2022"}function Gt(e,t,a,s){let i="../../",o=g(e.categories).find(T=>T&&T.id===t.category),m=g(t.images).map(T=>A(T)).filter(Boolean),r=g(t.models).map(T=>ye(i,T)).filter(Boolean),c=t.beforeAfter||{},d=A(c.before),h=A(c.after),b=Ce(t.video),y=s[(a-1+s.length)%s.length],S=s[(a+1)%s.length],j=`${n(t.title,120)} | ${n(e.site&&e.site.name,100)}`,G=n(t.summary,300)||n(e.site&&e.site.description,300),R=[["The Challenge",t.challenge],["The Solution",t.solution],["The Result",t.result]].filter(([,T])=>n(T).trim()),V=g(t.tags).map(T=>n(T,30)).filter(Boolean);return f`${ie(e,{root:i,title:j,description:G,path:`projects/${t.slug}/`,image:m[0],type:"article"})}
<body data-page="project">
${oe(e,i,!1)}
<main id="main">
  <article class="case">
    <div class="container case-head">
      <a class="back-link" href="${i}#work">← All projects</a>
      ${o?C(n(o.label,40)):""}
      <h1 class="case-title">${n(t.title,120)}</h1>
      <p class="case-lead">${n(t.summary,300)}</p>
      <dl class="case-meta">
        ${t.client?f`<div><dt>Client</dt><dd>${n(t.client,80)}</dd></div>`:""}
        ${t.year?f`<div><dt>Year</dt><dd>${n(t.year,10)}</dd></div>`:""}
        ${V.length?f`<div><dt>Tools</dt><dd>${V.join(", ")}</dd></div>`:""}
      </dl>
    </div>
    ${r.length?f`<div class="container case-block">${lt("viewerProject",{title:t.title})}</div>`:m[0]?f`<div class="container case-block"><img class="case-cover" src="${i}${m[0]}" alt="${n(t.title,120)}" width="1600" height="1000" decoding="async"></div>`:""}
    ${R.length?f`<div class="container case-block"><div class="case-grid">${R.map(([T,u])=>f`<section class="case-part reveal"><h2 class="case-h">${T}</h2><p>${n(u,3e3)}</p></section>`)}</div></div>`:""}
    ${d&&h?f`<div class="container case-block">
      <h2 class="case-h">${n(c.title,80)||"Before & After"}</h2>
      <div class="compare" data-compare>
        <img class="compare-after" src="${i}${h}" alt="${n(c.afterLabel,40)||"After"}" loading="lazy" decoding="async">
        <div class="compare-before"><img src="${i}${d}" alt="${n(c.beforeLabel,40)||"Before"}" loading="lazy" decoding="async"></div>
        <span class="compare-line" aria-hidden="true"><span class="compare-knob">⇔</span></span>
        <span class="compare-tag compare-tag-l" aria-hidden="true">${n(c.beforeLabel,40)||"Before"}</span>
        <span class="compare-tag compare-tag-r" aria-hidden="true">${n(c.afterLabel,40)||"After"}</span>
        <input class="compare-range" type="range" min="0" max="100" value="50" aria-label="Compare ${n(c.beforeLabel,40)||"before"} and ${n(c.afterLabel,40)||"after"}">
      </div>
    </div>`:""}
    ${b?f`<div class="container case-block">
      <h2 class="case-h">Video</h2>
      <div class="video" data-video="${b}">
        <img src="https://i.ytimg.com/vi/${b}/hqdefault.jpg" alt="" loading="lazy" decoding="async">
        <button class="video-play" type="button" aria-label="Play video: ${n(t.title,120)}"><span aria-hidden="true">▶</span></button>
      </div>
    </div>`:""}
    ${m.length>(r.length?0:1)?f`<div class="container case-block">
      <h2 class="case-h">Gallery</h2>
      <ul class="gallery">${m.slice(r.length?0:1).map((T,u)=>f`<li><button class="gallery-item" type="button" data-full="${i}${T}" aria-label="Open image ${u+1}"><img src="${i}${T}" alt="${n(t.title,120)}, image ${u+1}" loading="lazy" decoding="async"></button></li>`)}</ul>
    </div>`:""}
    <div class="container case-block">
      <div class="cta-box">
        <div><h2 class="cta-title">Have a similar project?</h2><p class="cta-text">Tell me what you need. I usually reply within 24 hours.</p></div>
        <a class="btn btn-primary" href="${i}#contact">Get a Quote →</a>
      </div>
      ${s.length>1?f`<nav class="pager" aria-label="More projects">
        <a class="pager-link" href="${i}projects/${y.slug}/"><span class="pager-dir">← Previous</span><span class="pager-title">${n(y.title,80)}</span></a>
        <a class="pager-link pager-next" href="${i}projects/${S.slug}/"><span class="pager-dir">Next →</span><span class="pager-title">${n(S.title,80)}</span></a>
      </nav>`:""}
    </div>
  </article>
</main>
<dialog class="lightbox" id="lightbox" aria-label="Image viewer">
  <button class="dialog-close" type="button" data-close aria-label="Close image">✕</button>
  <img class="lightbox-img" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=">
  <button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous image">‹</button>
  <button class="lightbox-nav lightbox-next" type="button" aria-label="Next image">›</button>
</dialog>
${ne(e,i)}
${le(e,i,{viewers:r.length?{viewerProject:{models:r,samples:[],upload:!1}}:{}})}
</body>
</html>
`}function _t(e){let a=se(e);return f`${ie(e,{root:"../",title:`Blog | ${n(e.site&&e.site.name,100)}`,description:`Articles about 3D printing design, CNC relief, molds and 3D visualization from ${n(e.site&&e.site.name,100)}.`,path:"blog/"})}
<body data-page="blog">
${oe(e,"../",!1)}
<main id="main">
  <section class="section page-top" aria-labelledby="blogTitle">
    <div class="container">
      ${C("Insights")}
      <h1 class="h2" id="blogTitle">Blog</h1>
      <ul class="post-grid">${a.map(s=>rt(s,"../",""))}</ul>
    </div>
  </section>
</main>
${ne(e,"../")}
${le(e,"../")}
</body>
</html>
`}function Ht(e,t){let a="../../",s=A(t.cover);return f`${ie(e,{root:a,title:`${n(t.title,140)} | ${n(e.site&&e.site.name,100)}`,description:n(t.excerpt,300),path:`blog/${t.slug}/`,image:s,type:"article"})}
<body data-page="post">
${oe(e,a,!1)}
<main id="main">
  <article class="post">
    <div class="container post-wrap">
      <a class="back-link" href="${a}blog/">← All articles</a>
      ${t.date?f`<time class="post-date" datetime="${t.date}">${nt(t.date)}</time>`:""}
      <h1 class="post-h1">${n(t.title,140)}</h1>
      ${t.excerpt?f`<p class="case-lead">${n(t.excerpt,300)}</p>`:""}
      ${s?f`<img class="post-hero" src="${a}${s}" alt="" width="1600" height="900" decoding="async">`:""}
      <div class="prose">${Dt(t.body,a)}</div>
      <div class="cta-box">
        <div><h2 class="cta-title">Need help with a 3D project?</h2><p class="cta-text">From print-ready files to CNC reliefs and animation.</p></div>
        <a class="btn btn-primary" href="${a}#contact">Get a Quote →</a>
      </div>
    </div>
  </article>
</main>
${ne(e,a)}
${le(e,a)}
</body>
</html>
`}function qt(e){let t=Rt(e);return f`${ie(e,{root:t,title:`Page not found | ${n(e.site&&e.site.name,100)}`,description:"This page does not exist.",path:""})}
<body data-page="404">
${oe(e,t,!1)}
<main id="main">
  <section class="section page-top notfound" aria-labelledby="nfTitle">
    <div class="container">
      <p class="nf-code" aria-hidden="true">404</p>
      <h1 class="h2" id="nfTitle">Page not found</h1>
      <p class="section-intro">The page you are looking for may have moved.</p>
      <a class="btn btn-primary" href="${t}">Back to home →</a>
    </div>
  </section>
</main>
${ne(e,t)}
${le(e,t)}
</body>
</html>
`}function Vt(e,t){let a=$e(e);if(!a)return"";let s=[{loc:a,lastmod:t}],i=se(e);i.length&&s.push({loc:`${a}blog/`,lastmod:t});for(let o of Be(e))s.push({loc:`${a}projects/${o.slug}/`,lastmod:t});for(let o of i)s.push({loc:`${a}blog/${o.slug}/`,lastmod:/^\d{4}-\d{2}-\d{2}$/.test(o.date||"")?o.date:t});return`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${s.map(o=>`  <url><loc>${F(o.loc)}</loc><lastmod>${o.lastmod}</lastmod></url>`).join(`
`)}
</urlset>
`}function ct(e,{today:t=new Date().toISOString().slice(0,10)}={}){let a=e||{},s=new Map;s.set("index.html",String(Ut(a)));let i=Be(a);i.forEach((r,c)=>s.set(`projects/${r.slug}/index.html`,String(Gt(a,r,c,i))));let o=se(a);o.length&&s.set("blog/index.html",String(_t(a))),o.forEach(r=>s.set(`blog/${r.slug}/index.html`,String(Ht(a,r)))),s.set("404.html",String(qt(a)));let m=Vt(a,t);return m&&s.set("sitemap.xml",m),s}var dt=/^(projects|blog)\/[a-z0-9-]+\/index\.html$|^blog\/index\.html$/;if(window.top!==window.self)throw document.documentElement.replaceChildren(),new Error("Framed");var $=e=>document.getElementById(e),zt="https://api.github.com",we="data/content.json",Jt=25*1024*1024,Wt=50*1024*1024,Xt=["glb","stl","obj","fbx","3mf","ply","step","stp","iges","igs"],Oe=[["mm","Millimetres (mm)"],["cm","Centimetres (cm)"],["m","Metres (m)"],["in","Inches"]],bt=["icon-512.png","icon-192.png","apple-touch-icon.png","favicon.ico"],N=null,w=null,Me="",vt=null,yt="",x=new Map,Ue=new Map,U="general",Ie=!1,Kt=0,ke=!1;function Yt(e){let t="";for(let a=0;a<e.length;a+=32768)t+=String.fromCharCode.apply(null,e.subarray(a,a+32768));return btoa(t)}var Fe=e=>new TextEncoder().encode(e);async function Zt(e){let t=Fe(`blob ${e.length}\0`),a=new Uint8Array(t.length+e.length);return a.set(t,0),a.set(e,t.length),[...new Uint8Array(await crypto.subtle.digest("SHA-1",a))].map(i=>i.toString(16).padStart(2,"0")).join("")}function mt(e){let t=atob(String(e).replace(/\s+/g,"")),a=new Uint8Array(t.length);for(let s=0;s<t.length;s+=1)a[s]=t.charCodeAt(s);return new TextDecoder().decode(a)}function $t(){let e=new Uint8Array(4);return crypto.getRandomValues(e),[...e].map(t=>t.toString(16).padStart(2,"0")).join("")}function wt(e){return n(e,80).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40)||"item"}var X=class extends Error{constructor(t,a){super(a),this.status=t}};async function O(e,{method:t="GET",body:a}={}){let s={Accept:"application/vnd.github+json",Authorization:`Bearer ${N.token}`,"X-GitHub-Api-Version":"2022-11-28"};a&&(s["Content-Type"]="application/json");let i;try{i=await fetch(`${zt}${e}`,{method:t,headers:s,body:a?JSON.stringify(a):void 0,cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer"})}catch{throw new X(0,"Could not reach GitHub. Check your internet connection.")}if(!i.ok){let o="";try{o=(await i.json()).message||""}catch{}throw new X(i.status,o||`GitHub error ${i.status}`)}return i.status===204?null:i.json()}var M=()=>`/repos/${encodeURIComponent(N.owner)}/${encodeURIComponent(N.repo)}`,xe=e=>e.split("/").map(encodeURIComponent).join("/");async function Qt(e){let t=await O(`${M()}/contents/${xe(e)}?ref=${encodeURIComponent(N.branch)}`);if(!t||t.type!=="file")throw new X(404,`${e} was not found`);let a;if(t.content&&t.encoding==="base64")a=mt(t.content);else{let s=await O(`${M()}/git/blobs/${t.sha}`);a=mt(s.content)}return{text:a,sha:t.sha}}function He(e){return e instanceof X?e.status===401?"GitHub rejected the token. It may be wrong or expired.":e.status===403?'This token is not allowed to change the repository. Give it "Contents: Read and write" permission for this repository.':e.status===404?"Repository, branch or file not found, or the token cannot access it. Check the username, repository and branch.":e.status===409||e.status===422?`GitHub refused the change: ${e.message}`:e.message:e&&e.message||"Something went wrong."}function ea(){let e=location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i),t=location.pathname.split("/").filter(Boolean),a=e?e[1]:"",s="";return e&&(s=t.length>=2?t[0]:`${a}.github.io`),{owner:a,repo:s}}function Te(e){$("appView").hidden=!0,$("loginView").hidden=!1;let t={};try{t=JSON.parse(Ae.get("admin_repo")||"{}")||{}}catch{t={}}let a=ea();ke&&N&&(t={owner:N.owner,repo:N.repo,branch:N.branch}),$("ghOwner").value=t.owner||a.owner,$("ghRepo").value=t.repo||a.repo,$("ghBranch").value=t.branch||"main",$("ghToken").value="",J(e||"",e?"error":""),($("ghOwner").value?$("ghToken"):$("ghOwner")).focus()}function J(e,t){let a=$("loginStatus");a.textContent=e,a.className=`status${t?` is-${t}`:""}`}async function xt(e,t){N=e;let a=await O(M());if(a.permissions&&a.permissions.push===!1)throw new X(403,"no push");let s=await Qt(we),i;try{i=JSON.parse(s.text)}catch{throw new Error("data/content.json is not valid JSON.")}if(!i||typeof i!="object")throw new Error("data/content.json has an unexpected format.");Ae.set("admin_repo",JSON.stringify({owner:e.owner,repo:e.repo,branch:e.branch}));try{t?sessionStorage.setItem("admin_session",JSON.stringify(e)):sessionStorage.removeItem("admin_session")}catch{}St(i,s.sha),ua()}function ta(e){N=null,w=null,x.clear();try{sessionStorage.removeItem("admin_session")}catch{}Te(e)}function aa(e){let t=e&&typeof e=="object"?e:{},a=s=>s&&typeof s=="object"&&!Array.isArray(s)?s:{};return t.site=a(t.site),t.hero=a(t.hero),t.about=a(t.about),t.contact=a(t.contact),t.emailjs=a(t.emailjs),t.site.analytics=a(t.site.analytics),t.hero.stats=g(t.hero.stats),t.hero.orientation={x:0,y:0,z:0,...a(t.hero.orientation)},t.categories=g(t.categories).map(s=>({id:"",label:"",...a(s)})),t.projects=g(t.projects).map(s=>{let i=a(s);return{...i,tags:g(i.tags),images:g(i.images),beforeAfter:a(i.beforeAfter),models:g(i.models).map(o=>({...a(o),hotspots:g(a(o).hotspots)}))}}),t.viewer=a(t.viewer),t.viewer.models=g(t.viewer.models).map(s=>({...a(s)})),t.industries=g(t.industries),t.process=g(t.process),t.faq=g(t.faq),t.posts=g(t.posts).map(s=>a(s)),t.about.skills=g(t.about.skills),t.services=g(t.services).map(s=>({...a(s),deliverables:g(a(s).deliverables)})),t.testimonials=g(t.testimonials),t.social=g(t.social),t}function St(e,t){w=aa(e),Me=JSON.stringify(w),vt=JSON.parse(Me),yt=t,x.clear()}function sa(e){let t=[];return String(e||"").replace(/!\[[^\]]*\]\(([^)\s]+)\)/g,(a,s)=>(t.push(s),a)),t}function ut(e){let t=new Set,a=s=>{let i=A(s,{allowHttps:!1});i&&t.add(i)};for(let s of g(e.projects))g(s.images).forEach(i=>{a(i),a(K(i))}),a(s.thumb),g(s.models).forEach(i=>a(i.file)),a(s.beforeAfter&&s.beforeAfter.before),a(s.beforeAfter&&s.beforeAfter.after);for(let s of g(e.posts))a(s.cover),a(s.coverThumb),sa(s.body).forEach(a);return a(e.hero&&e.hero.model),g(e.viewer&&e.viewer.models).forEach(s=>a(s.file)),a(e.site&&e.site.shareImage),t}function qe(){return!!w&&(JSON.stringify(w)!==Me||x.size>0)}function E(){$("dirtyPill").hidden=!qe()}window.addEventListener("beforeunload",e=>{qe()&&(e.preventDefault(),e.returnValue="")});function Ge(e){if(x.has(e))return x.get(e).url;if(Ue.has(e))return Ue.get(e);let t=A(e,{allowHttps:!1});return t?`../${t}`:""}async function _e(e,t,a){return new Promise(s=>e.toBlob(s,t,a))}async function pt(e,t){let a=Math.min(1,t/Math.max(e.width,e.height)),s=Math.max(1,Math.round(e.width*a)),i=Math.max(1,Math.round(e.height*a)),o=document.createElement("canvas");o.width=s,o.height=i;let m=o.getContext("2d");m.imageSmoothingQuality="high",m.drawImage(e,0,0,s,i);let r=await _e(o,"image/webp",.86),c="webp";if((!r||r.type!=="image/webp")&&(r=await _e(o,"image/jpeg",.88),c="jpg"),!r)throw new Error("This image could not be processed.");return{bytes:new Uint8Array(await r.arrayBuffer()),blob:r,ext:c}}async function Nt(e){if(!/^image\/(png|jpeg|webp|gif|avif|bmp)$/.test(e.type))throw new Error(`${e.name}: please use a PNG, JPG, WEBP or GIF image.`);if(e.size>Jt)throw new Error(`${e.name} is larger than 25 MB.`);try{return await createImageBitmap(e)}catch{throw new Error(`${e.name} could not be read as an image.`)}}function Y(e,t,a){let s=URL.createObjectURL(a);x.set(e,{bytes:t,url:s})}async function Se(e,t,{thumb:a=!0}={}){let s=await Nt(e),i=await pt(s,2400),o=a?await pt(s,900):null;s.close();let r=`${`images/${wt(t)}-${$t()}`}.${i.ext}`;return Y(r,i.bytes,i.blob),o&&Y(K(r),o.bytes,o.blob),r}function ia(e,t){let a=new Uint8Array(22),s=new DataView(a.buffer);s.setUint16(0,0,!0),s.setUint16(2,1,!0),s.setUint16(4,1,!0),s.setUint8(6,t>=256?0:t),s.setUint8(7,t>=256?0:t),s.setUint8(8,0),s.setUint8(9,0),s.setUint16(10,1,!0),s.setUint16(12,32,!0),s.setUint32(14,e.length,!0),s.setUint32(18,22,!0);let i=new Uint8Array(22+e.length);return i.set(a,0),i.set(e,22),i}async function oa(e){let t=await Nt(e),a=Math.min(t.width,t.height),s=(t.width-a)/2,i=(t.height-a)/2,o=async b=>{let y=document.createElement("canvas");y.width=b,y.height=b;let S=y.getContext("2d");S.imageSmoothingQuality="high",S.drawImage(t,s,i,a,a,0,0,b,b);let j=await _e(y,"image/png");return{blob:j,bytes:new Uint8Array(await j.arrayBuffer())}},[m,r,c,d]=await Promise.all([o(512),o(192),o(180),o(48)]);t.close();for(let b of bt)x.delete(b);Y("icon-512.png",m.bytes,m.blob),Y("icon-192.png",r.bytes,r.blob),Y("apple-touch-icon.png",c.bytes,c.blob);let h=ia(d.bytes,48);Y("favicon.ico",h,new Blob([h],{type:"image/x-icon"})),w.site.logoVersion=Date.now()}async function re(e){let t=(e.name.toLowerCase().match(/\.([a-z0-9]+)$/)||[])[1]||"";if(t==="gltf")throw new Error("Please export the model as a single .glb file (a .gltf needs extra files).");if(!Xt.includes(t))throw new Error("Supported files: GLB, STL, OBJ, FBX, 3MF, PLY, STEP, IGES.");if(e.size>Wt)throw new Error(`${e.name} is larger than 50 MB. Please compress or simplify it first.`);let a=new Uint8Array(await e.arrayBuffer());if(t==="glb"&&String.fromCharCode(a[0],a[1],a[2],a[3])!=="glTF")throw new Error(`${e.name} is not a valid .glb model.`);let s=`models/${wt(e.name.replace(/\.[^.]+$/,""))}-${$t()}.${t}`;return Y(s,a,new Blob([a],{type:"application/octet-stream"})),s}function na(e){let t=[],a=(c,d)=>{n(c).trim()||t.push(`${d} is required.`)};a(e.site.name,"General: Site name"),a(e.site.title,"General: Browser tab title"),e.site.url&&!/^https:\/\//i.test(String(e.site.url).trim())&&t.push("General: Website address must start with https://"),e.site.url&&!z(e.site.url)&&t.push("General: Website address is not a valid URL."),n(e.site.googleVerification).trim()&&!/^[A-Za-z0-9_-]{10,100}$/.test(n(e.site.googleVerification).trim())&&t.push("General: Google verification code should only be the code (letters, numbers, - and _), not the whole tag."),n(e.site.analytics.goatcounter).trim()&&!/^[a-z0-9-]{2,50}$/.test(n(e.site.analytics.goatcounter).trim())&&t.push('General: GoatCounter code should be only the name part, e.g. "axelnova" (lowercase letters, numbers, -).');let s=new Set;e.categories.forEach((c,d)=>{a(c.label,`Categories: Category ${d+1} name`);let h=n(c.id).trim()||te(c.label);s.has(h)&&t.push(`Categories: "${n(c.label)}" is used twice.`),s.add(h)});let i=new Set;e.projects.forEach((c,d)=>{let h=n(c.title).trim()||`Project ${d+1}`;a(c.title,`Projects: Project ${d+1} title`),!g(c.images).length&&!g(c.models).length&&t.push(`Projects: "${h}" needs at least one image or 3D model.`);let b=n(c.slug).trim();b&&!_.test(b)&&t.push(`Projects: "${h}" page address may only use lowercase letters, numbers and dashes.`),b&&i.has(b)&&t.push(`Projects: page address "${b}" is used by two projects.`),i.add(b),n(c.video).trim()&&!Ce(c.video)&&t.push(`Projects: "${h}" video must be a YouTube link.`);let y=c.beforeAfter||{};!!y.before!=!!y.after&&t.push(`Projects: "${h}" needs both a "before" and an "after" image, or neither.`),g(c.models).forEach((S,j)=>a(S.title,`Projects: "${h}" model ${j+1} name`))});let o=new Set;e.posts.forEach((c,d)=>{let h=n(c.title).trim()||`Post ${d+1}`;a(c.title,`Blog: Post ${d+1} title`);let b=n(c.slug).trim();b&&!_.test(b)&&t.push(`Blog: "${h}" page address may only use lowercase letters, numbers and dashes.`),b&&o.has(b)&&t.push(`Blog: page address "${b}" is used by two posts.`),o.add(b),c.date&&!/^\d{4}-\d{2}-\d{2}$/.test(c.date)&&t.push(`Blog: "${h}" date is not valid.`),n(c.body).trim()||t.push(`Blog: "${h}" needs some text.`)}),e.about.skills.forEach((c,d)=>{a(c.name,`About: Skill ${d+1} name`);let h=Number(c.level);(!Number.isFinite(h)||h<0||h>100)&&t.push(`About: Skill "${n(c.name)||d+1}" level must be 0\u2013100.`)}),e.services.forEach((c,d)=>a(c.title,`Services: Service ${d+1} title`)),e.viewer.models.forEach((c,d)=>a(c.title,`3D Viewer: model ${d+1} name`)),e.industries.forEach((c,d)=>a(c.title,`Industries: Item ${d+1} title`)),e.process.forEach((c,d)=>a(c.title,`Process: Step ${d+1} title`)),e.faq.forEach((c,d)=>{a(c.q,`FAQ: Question ${d+1}`),a(c.a,`FAQ: Answer ${d+1}`)}),e.testimonials.forEach((c,d)=>{a(c.quote,`Testimonials: Testimonial ${d+1} quote`),a(c.name,`Testimonials: Testimonial ${d+1} name`)}),e.contact.email&&!Q(e.contact.email)&&t.push("Contact: Email address is not valid."),e.contact.whatsapp&&ee(e.contact.whatsapp).length<8&&t.push("Contact: WhatsApp number should include the country code, e.g. 8801XXXXXXXXX."),e.social.forEach((c,d)=>{a(c.label,`Contact: Social link ${d+1} name`),z(c.url)||t.push(`Contact: Social link "${n(c.label)||d+1}" must be a full address starting with https://`)});let m=e.emailjs,r=[m.publicKey,m.serviceId,m.templateId].filter(c=>n(c).trim()).length;r>0&&r<3&&t.push("Email: fill in all three EmailJS values (Public key, Service ID and Template ID) or leave all empty.");for(let[c,d]of[["publicKey","Public key"],["serviceId","Service ID"],["templateId","Template ID"]])n(m[c]).trim()&&!/^[A-Za-z0-9_-]{3,100}$/.test(n(m[c]).trim())&&t.push(`Email: ${d} contains invalid characters.`);return t}function q(e,t="",a=6e3){let s=$("toast");s.textContent=e,s.className=`toast${t?` is-${t}`:""}`,s.hidden=!1,clearTimeout(q.timer),a&&(q.timer=setTimeout(()=>{s.hidden=!0},a))}function Re(e,t){let a=e,s=2;for(;t.has(a);)a=`${e}-${s}`,s+=1;return t.add(a),a}function la(e){let t=JSON.parse(JSON.stringify(e)),a=r=>{for(let[c,d]of Object.entries(r))typeof d=="string"?r[c]=c==="body"?d.replace(/\s+$/,""):d.trim():d&&typeof d=="object"&&a(d)};a(t),t.version=2;for(let r of["x","y","z"])t.hero.orientation[r]=Math.round(Math.min(180,Math.max(-180,Number(t.hero.orientation[r])||0)));t.contact.whatsapp=ee(t.contact.whatsapp),t.about.skills.forEach(r=>{r.level=Math.round(Math.min(100,Math.max(0,Number(r.level)||0)))});let s=new Set;t.categories.forEach(r=>{r.id=Re(_.test(r.id)?r.id:te(r.label)||"category",s)});let i=new Set(t.projects.map(r=>r.slug).filter(r=>_.test(r||""))),o=new Set;t.projects.forEach(r=>{r.tags=g(r.tags).map(c=>n(c).trim()).filter(Boolean),_.test(r.slug||"")||(r.slug=Re(te(r.title),i)),o.add(r.slug),s.has(r.category)||(r.category=t.categories.length?t.categories[0].id:""),r.beforeAfter&&r.beforeAfter.before&&r.beforeAfter.after||(r.beforeAfter={}),r.models=g(r.models).filter(c=>c.file),delete r.id,delete r.details});let m=new Set(t.posts.map(r=>r.slug).filter(r=>_.test(r||"")));return t.posts.forEach(r=>{_.test(r.slug||"")||(r.slug=Re(te(r.title),m)),r.date||(r.date=new Date().toISOString().slice(0,10))}),t.services.forEach(r=>{r.deliverables=g(r.deliverables).map(c=>n(c).trim()).filter(Boolean)}),t.viewer.models=g(t.viewer.models).filter(r=>r.file),t}async function ra(){if(Ie)return;let e=na(w);if(e.length){gt(e),q("Please fix the highlighted problems before publishing.","error");return}gt([]),Ie=!0;let t=$("publishBtn");t.disabled=!0,t.textContent="Publishing\u2026";try{let a=la(w),i=(await O(`${M()}/git/ref/heads/${xe(N.branch)}`)).object.sha,o=await O(`${M()}/git/commits/${i}`),m=await O(`${M()}/git/trees/${o.tree.sha}?recursive=1`),r=g(m.tree).filter(v=>v.type==="blob"),c=new Set(r.map(v=>v.path)),d=r.find(v=>v.path===we);if(!d||d.sha!==yt)throw new Error("The website content was changed somewhere else since you opened the admin panel. Copy any text you need, then reload this page.");let h=v=>c.has(v)||x.has(v);for(let v of a.projects){let L=v.images.length?K(v.images[0]):"";L&&h(L)?v.thumb=L:v.thumb&&c.has(v.thumb)||(v.thumb="")}for(let v of a.posts){let L=v.cover?K(v.cover):"";v.coverThumb=L&&h(L)?L:""}let b=ut(a),y=new Map;for(let[v,L]of x)(b.has(v)||bt.includes(v))&&y.set(v,L.bytes);y.set(we,Fe(`${JSON.stringify(a,null,2)}
`));let S=ct(a);for(let[v,L]of S)y.set(v,Fe(L));let j=r.map(v=>v.path).filter(v=>dt.test(v)&&!S.has(v));!S.has("sitemap.xml")&&c.has("sitemap.xml")&&j.push("sitemap.xml");let G=[...ut(vt)].filter(v=>!b.has(v)&&c.has(v)).concat(j),R=[],V=new Map(r.map(v=>[v.path,v.sha]));for(let[v,L]of y){if(V.get(v)===await Zt(L))continue;let kt=await O(`${M()}/git/blobs`,{method:"POST",body:{content:Yt(L),encoding:"base64"}});R.push({path:v,mode:"100644",type:"blob",sha:kt.sha})}for(let v of G)R.push({path:v,mode:"100644",type:"blob",sha:null});if(!R.length){q("Everything is already up to date. Nothing to publish.","success");return}let T=await O(`${M()}/git/trees`,{method:"POST",body:{base_tree:o.tree.sha,tree:R}}),u=await O(`${M()}/git/commits`,{method:"POST",body:{message:`Update website content from admin panel (${new Date().toISOString().slice(0,16).replace("T"," ")} UTC)`,tree:T.sha,parents:[i]}});await O(`${M()}/git/refs/heads/${xe(N.branch)}`,{method:"PATCH",body:{sha:u.sha,force:!1}});for(let[v,L]of x)Ue.set(v,L.url);let P=await O(`${M()}/contents/${xe(we)}?ref=${encodeURIComponent(u.sha)}`);St(a,P.sha),E(),I(U),q("Published! Your website will update in about 1\u20132 minutes.","success",9e3)}catch(a){if(a instanceof X&&a.status===401){ke=!0,Te("Your access token expired or was revoked. Enter a new token to continue. Your unpublished changes are kept.");return}q(He(a),"error",0)}finally{Ie=!1,t.disabled=!1,t.textContent="Publish changes"}}function Ve(e,t,a){let s=`f${Kt+=1}`;return t.id=s,l("div",{className:"field"},[l("label",{for:s,text:e}),t,a?l("p",{className:"hint",text:a}):null])}function p(e,t,a,s={}){let i=l(s.multiline?"textarea":"input",{className:"input",maxlength:String(s.max||300),spellcheck:s.spellcheck===!1?"false":"true"});return s.multiline||(i.type=s.type||"text"),s.type==="number"&&(i.min="0",i.max="100",i.step="1"),s.placeholder&&(i.placeholder=s.placeholder),i.value=e[t]===void 0||e[t]===null?"":String(e[t]),i.addEventListener("input",()=>{e[t]=s.type==="number"?i.value===""?"":Number(i.value):i.value,s.onInput&&s.onInput(i.value),E()}),Ve(a,i,s.hint)}function ht(e,t,a,s){let i=l("input",{className:"input",maxlength:"300"});return i.value=g(e[t]).join(", "),i.addEventListener("input",()=>{e[t]=i.value.split(",").map(o=>o.trim()).filter(Boolean).slice(0,12),E()}),Ve(a,i,s)}function H(e,t,a,s=!1){let i=l("input",{type:"file",accept:t});return i.multiple=s,i.setAttribute("aria-label",e),i.addEventListener("change",async()=>{let o=[...i.files];if(i.value="",!!o.length){try{q("Processing\u2026","",0),await a(o),q('Added. Click "Publish changes" to save it to the website.',"success")}catch(m){q(m.message||"That file could not be used.","error",0)}E(),I(U)}}),l("label",{className:"btn btn-ghost btn-small file-label"},[e,i])}function B({items:e,itemLabel:t,render:a,create:s,max:i=50,addLabel:o}){let m=l("div",{className:"group"});return e.forEach((r,c)=>{let d=b=>{let y=c+b;y<0||y>=e.length||([e[c],e[y]]=[e[y],e[c]],E(),I(U))},h=t(r,c);m.append(l("div",{className:"list-item"},[l("div",{className:"list-item-head"},[l("span",{className:"list-item-title",text:h}),l("div",{className:"list-item-actions"},[l("button",{className:"btn btn-ghost btn-icon",type:"button","aria-label":`Move ${h} up`,text:"\u2191",disabled:c===0,onclick:()=>d(-1)}),l("button",{className:"btn btn-ghost btn-icon",type:"button","aria-label":`Move ${h} down`,text:"\u2193",disabled:c===e.length-1,onclick:()=>d(1)}),l("button",{className:"btn btn-danger btn-icon",type:"button","aria-label":`Remove ${h}`,text:"\u2715",onclick:()=>{window.confirm(`Remove "${h}"?`)&&(e.splice(c,1),E(),I(U))}})])]),...a(r,c)]))}),e.length<i&&m.append(l("button",{className:"btn btn-ghost btn-small",type:"button",text:`+ ${o}`,onclick:()=>{e.push(s()),E(),I(U)}})),m}function Ne(e,t,a,s,i){let o=l("select",{className:"input"},s.map(([m,r])=>l("option",{value:m,text:r})));return o.value=e[t]===void 0?s[0][0]:String(e[t]),o.value!==String(e[t])&&(e[t]=o.value),o.addEventListener("change",()=>{e[t]=o.value,E()}),Ve(a,o,i)}function De(e,t,a,s,i={}){let o=e[t]?Ge(e[t]):"",m=()=>{e[t]&&x.has(e[t])&&(x.delete(e[t]),x.delete(K(e[t])))};return l("div",{className:"group"},[l("p",{className:"field-label",text:a}),o?l("div",{className:"thumbs"},[l("div",{className:"thumb"},[l("img",{src:o,alt:a})])]):null,l("div",{className:"list-item-actions"},[H(o?"Replace image":"Upload image","image/*",async r=>{let c=await Se(r[0],i.name||a,{thumb:!!i.thumb});m(),e[t]=c}),o?l("button",{className:"btn btn-danger btn-small",type:"button",text:"Remove",onclick:()=>{m(),e[t]="",E(),I(U)}}):null]),s?l("p",{className:"hint",text:s}):null])}function W(e){return(String(e).toLowerCase().match(/\.([a-z0-9]+)$/)||[])[1]||""}async function ca(e){let t=l("dialog",{className:"hs-dialog","aria-label":"Hotspot editor"}),a=l("canvas",{className:"hs-canvas",role:"img","aria-label":"3D model preview"}),s=l("div",{className:"hotspot-layer"}),i=l("div",{className:"hs-list"}),o=l("p",{className:"hint",text:"Loading the model\u2026"}),m=l("div",{className:"hs-stage"},[a,s]),r=null,c=()=>{t.close()};t.append(l("div",{className:"hs-head"},[l("h3",{text:`Hotspots: ${n(e.title)||"model"}`}),l("button",{className:"btn btn-primary btn-small",type:"button",text:"Done",onclick:c})]),l("p",{className:"hint",text:"Click on the model to add a numbered hotspot. Visitors can click a number to read your note. Drag to rotate, scroll to zoom."}),m,o,i),t.addEventListener("close",()=>{r&&r.dispose(),t.remove(),E(),I(U)}),document.body.append(t),t.showModal();let d=()=>{r&&(r.setHotspots(e.hotspots,s,()=>{}),i.replaceChildren(...e.hotspots.map((h,b)=>l("div",{className:"list-item"},[l("div",{className:"list-item-head"},[l("span",{className:"list-item-title",text:`Hotspot ${b+1}`}),l("button",{className:"btn btn-danger btn-icon",type:"button",text:"\u2715","aria-label":`Remove hotspot ${b+1}`,onclick:()=>{e.hotspots.splice(b,1),E(),d()}})]),p(h,"label","Title",{max:60}),p(h,"text","Note",{multiline:!0,max:300})]))))};try{r=(await import("./chunks/viewer-KROFH24Z.js")).createViewer(a,{base:"../"});let b=e.file&&x.has(e.file)?x.get(e.file).url:`../${A(e.file)||""}`;await r.loadUrl(b,{format:W(e.file),unit:e.unit}),r.setAutoRotate(!1),o.textContent="",r.setPicking(({position:y,normal:S})=>{if(e.hotspots.length>=20){o.textContent="Up to 20 hotspots per model.";return}e.hotspots.push({label:`Detail ${e.hotspots.length+1}`,text:"",position:y,normal:S}),E(),d()}),d()}catch(h){o.textContent=h&&h.userMessage||"The model could not be shown."}}async function da(e){let t=l("dialog",{className:"hs-dialog","aria-label":"Hero model angle"}),a=l("canvas",{className:"hs-canvas",role:"img","aria-label":"Hero model preview"}),s=l("div",{className:"hs-stage"},[a]),i=l("p",{className:"hint",text:"Loading the model\u2026"}),o=e.orientation,m=null,r=[["x","Tilt forward / back"],["y","Turn left / right"],["z","Lean sideways"]].map(([d,h])=>{let b=l("input",{type:"range",min:"-180",max:"180",step:"1",value:String(o[d]||0),"aria-label":h}),y=l("input",{type:"number",className:"input",min:"-180",max:"180",step:"1",value:String(o[d]||0),"aria-label":`${h} in degrees`}),S=j=>{let G=Math.max(-180,Math.min(180,Math.round(Number(j)||0)));o[d]=G,b.value=String(G),y.value=String(G),m&&m.setOrientation(o),E()};return b.addEventListener("input",()=>S(b.value)),y.addEventListener("change",()=>S(y.value)),l("div",{className:"angle-row"},[l("span",{className:"angle-label",text:h}),b,y])}),c=()=>{["x","y","z"].forEach(d=>{o[d]=0}),r.forEach(d=>{d.querySelectorAll("input").forEach(h=>{h.value="0"})}),m&&m.setOrientation(o),E()};t.append(l("div",{className:"hs-head"},[l("h3",{text:"Hero model angle"}),l("button",{className:"btn btn-primary btn-small",type:"button",text:"Done",onclick:()=>t.close()})]),l("p",{className:"hint",text:'Move the sliders until the model looks right. On the real page the model keeps slowly turning around, so choose how it stands. Remember to press "Publish changes".'}),s,i,...r,l("button",{className:"btn btn-ghost btn-small",type:"button",text:"Reset angle",onclick:c})),t.addEventListener("close",()=>{m&&m.dispose(),t.remove(),I(U)}),document.body.append(t),t.showModal();try{m=(await import("./chunks/viewer-KROFH24Z.js")).createViewer(a,{base:"../",hero:!0,orientation:o});let h=x.has(e.model)?x.get(e.model).url:`../${A(e.model)||""}`;await m.loadUrl(h,{format:W(e.model),unit:e.modelUnit}),m.setAutoRotate(!1),i.textContent=""}catch(d){i.textContent=d&&d.userMessage||"The model could not be shown."}}function ma(e){return l("div",{className:"group"},[l("p",{className:"field-label",text:"3D models (visitors can rotate them on the project page)"}),B({items:e.models,max:e.models.length,addLabel:"",itemLabel:(t,a)=>n(t.title)||`Model ${a+1}`,create:()=>({}),render:t=>[l("p",{className:"hint",text:`File: ${n(t.file).split("/").pop()}`}),l("div",{className:"grid-2"},[p(t,"title","Name shown on the tab",{max:60}),Ne(t,"unit","Units used in this file",Oe,"Used to show the real size in mm. STL/STEP are usually mm; GLB is usually metres.")]),l("div",{className:"list-item-actions"},[l("button",{className:"btn btn-ghost btn-small",type:"button",text:`Edit hotspots (${t.hotspots.length})`,onclick:()=>ca(t)}),H("Replace file",".glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs",async a=>{let s=t.file;t.file=await re(a[0]);let i=W(t.file);t.unit=i==="glb"?"m":i==="fbx"?"cm":"mm",s&&x.has(s)&&x.delete(s)})])]}),H("Add 3D model file",".glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs",async t=>{for(let a of t.slice(0,6)){let s=await re(a),i=W(s);e.models.push({title:a.name.replace(/\.[^.]+$/,"").slice(0,60),file:s,unit:i==="glb"?"m":i==="fbx"?"cm":"mm",hotspots:[]})}},!0),l("p",{className:"hint",text:"GLB, STL, OBJ, FBX, 3MF, PLY, STEP or IGES, up to 50 MB each. For Android AR use an uncompressed .glb (no Draco/Meshopt). Everything on the website is public, so never upload final production files you want to keep private."})])}var Ee=[{id:"general",label:"General & SEO",intro:"Site name, logo, and how the site appears in Google and when shared on Facebook or WhatsApp.",render:()=>{let e=w.site,t=Number(e.logoVersion)>0,a=x.has("icon-192.png")?x.get("icon-192.png").url:t?`../icon-192.png?v=${Number(e.logoVersion)}`:"../favicon.svg",s=e.shareImage?Ge(e.shareImage):"";return[l("div",{className:"grid-3"},[p(e,"name","Site name",{max:60}),p(e,"logoAccent","Logo text (green part)",{max:20}),p(e,"logoRest","Logo text (white part)",{max:40})]),l("div",{className:"group"},[l("p",{className:"field-label",text:"Logo / browser tab icon"}),l("div",{className:"logo-preview"},[l("img",{src:a,alt:"Current logo"}),l("div",{},[H("Upload new logo","image/png,image/jpeg,image/webp",i=>oa(i[0])),l("p",{className:"hint",text:"Use a square PNG, at least 512 \xD7 512 px. It is used as the browser tab icon, phone home-screen icon and the logo in the menu bar."})])])]),p(e,"title","Browser tab title",{max:120,hint:"Shown in the browser tab and as the Google result title."}),p(e,"description","Description",{multiline:!0,max:300,hint:"One or two sentences for Google and link previews."}),p(e,"url","Website address",{max:200,spellcheck:!1,placeholder:"https://username.github.io/repository/"}),l("div",{className:"group"},[l("p",{className:"field-label",text:"Share image (shown when the link is shared)"}),s?l("div",{className:"thumbs"},[l("div",{className:"thumb"},[l("img",{src:s,alt:"Share image"})])]):null,H("Upload share image","image/*",async i=>{e.shareImage=await Se(i[0],"share")})]),p(e,"footerText","Footer text",{max:120}),l("h3",{className:"group-title",text:"Google & visitor statistics"}),p(e,"googleVerification","Google Search Console verification code",{max:100,spellcheck:!1,hint:'Optional. In Search Console choose "HTML tag" and paste only the content="\u2026" value here.'}),p(e.analytics,"goatcounter","GoatCounter site code",{max:50,spellcheck:!1,hint:"Optional. Free, cookie-free visitor statistics. Create a site at goatcounter.com and enter only the name, e.g. axelnova."})]}},{id:"hero",label:"Hero (top)",intro:"The first screen visitors see.",render:()=>{let e=w.hero;return[p(e,"badge","Small badge text",{max:60}),l("div",{className:"grid-3"},[p(e,"line1","Heading line 1",{max:30}),p(e,"highlight","Heading line 2 (green)",{max:30}),p(e,"line3","Heading line 3",{max:30})]),p(e,"subtitle","Subtitle",{multiline:!0,max:300}),l("div",{className:"grid-2"},[p(e,"primaryButton","Main button text",{max:30}),p(e,"secondaryButton","Second button text",{max:30})]),l("h3",{className:"group-title",text:"Rotating 3D model in the hero"}),l("p",{className:"hint",text:e.model?`Model: ${e.model.split("/").pop()}`:"No model: an animated shape is shown instead."}),l("div",{className:"list-item-actions"},[H(e.model?"Replace model":"Upload model",".glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs",async t=>{let a=e.model;e.model=await re(t[0]),e.modelUnit=W(e.model)==="glb"?"m":W(e.model)==="fbx"?"cm":"mm",a&&x.has(a)&&x.delete(a)}),e.model?l("button",{className:"btn btn-danger btn-small",type:"button",text:"Remove model",onclick:()=>{x.has(e.model)&&x.delete(e.model),e.model="",E(),I(U)}}):null]),e.model?Ne(e,"modelUnit","Units used in this file",Oe):null,e.model?l("button",{className:"btn btn-ghost btn-small",type:"button",text:"Adjust model angle (preview)",onclick:()=>da(e)}):null,l("p",{className:"hint",text:"Keep it small (under 5 MB) so the home page stays fast. Phones and slow connections skip loading it automatically."}),l("h3",{className:"group-title",text:"Numbers"}),B({items:e.stats,max:6,addLabel:"Add number",itemLabel:(t,a)=>`${n(t.value)||"?"} ${n(t.label)||`Number ${a+1}`}`,create:()=>({value:"",label:""}),render:t=>[l("div",{className:"grid-2"},[p(t,"value","Value (e.g. 12+)",{max:10}),p(t,"label","Label (e.g. Years)",{max:30})])]})]}},{id:"categories",label:"Categories",intro:"Groups used for the filter buttons above your projects (e.g. 3D Print, CNC & Molds).",render:()=>[B({items:w.categories,max:12,addLabel:"Add category",itemLabel:(e,t)=>n(e.label)||`Category ${t+1}`,create:()=>({id:"",label:""}),render:e=>[p(e,"label","Name",{max:40})]})]},{id:"projects",label:"Projects",intro:"Each project gets its own page with the 3D viewer, story, before/after slider and gallery. The first image is the card cover.",render:()=>[B({items:w.projects,max:60,addLabel:"Add project",itemLabel:(e,t)=>n(e.title)||`Project ${t+1}`,create:()=>({slug:"",title:"",category:w.categories[0]?w.categories[0].id:"",summary:"",client:"",year:String(new Date().getFullYear()),tags:[],images:[],thumb:"",challenge:"",solution:"",result:"",beforeAfter:{},models:[],video:""}),render:e=>{let t=g(e.images),a=e.beforeAfter;return[p(e,"title","Title",{max:80}),l("div",{className:"grid-2"},[Ne(e,"category","Category",w.categories.length?w.categories.map(s=>[s.id||te(s.label),s.label||"(unnamed)"]):[["","No categories yet"]]),p(e,"slug","Page address",{max:60,spellcheck:!1,placeholder:"leave empty to create automatically",hint:"Becomes \u2026/projects/<this>/ . Lowercase letters, numbers and dashes."})]),p(e,"summary","Short summary (card and Google)",{max:160}),l("div",{className:"grid-2"},[p(e,"client","Client (optional)",{max:80}),p(e,"year","Year",{max:10})]),ht(e,"tags","Tools / tags","Separate with commas, e.g. Blender, ZBrush, CNC"),p(e,"challenge","The challenge",{multiline:!0,max:1500}),p(e,"solution","The solution",{multiline:!0,max:1500}),p(e,"result","The result",{multiline:!0,max:1500}),l("p",{className:"field-label",text:"Images"}),l("div",{className:"thumbs"},t.map((s,i)=>l("div",{className:"thumb"},[i===0?l("span",{className:"thumb-badge",text:"Cover"}):null,l("img",{src:Ge(s),alt:`Image ${i+1}`}),l("div",{className:"thumb-actions"},[l("button",{className:"btn btn-ghost btn-icon",type:"button",text:"\u2190","aria-label":`Move image ${i+1} left`,disabled:i===0,onclick:()=>{[t[i-1],t[i]]=[t[i],t[i-1]],E(),I(U)}}),l("button",{className:"btn btn-danger btn-icon",type:"button",text:"\u2715","aria-label":`Remove image ${i+1}`,onclick:()=>{t.splice(i,1),x.has(s)&&(x.delete(s),x.delete(K(s))),E(),I(U)}})])]))),H("Add images","image/*",async s=>{for(let i of s.slice(0,12))t.push(await Se(i,e.title||"project"))},!0),ma(e),l("h3",{className:"group-title",text:"Before / after slider (optional)"}),p(a,"title","Heading",{max:60,placeholder:"Clay model vs final render"}),l("div",{className:"grid-2"},[p(a,"beforeLabel","Left label",{max:30,placeholder:"Before"}),p(a,"afterLabel","Right label",{max:30,placeholder:"After"})]),l("div",{className:"grid-2"},[De(a,"before","Before image","Use the same size and angle for both images.",{name:"before"}),De(a,"after","After image","",{name:"after"})]),p(e,"video","YouTube video link (optional)",{max:200,spellcheck:!1,placeholder:"https://www.youtube.com/watch?v=\u2026",hint:"Loads only when a visitor clicks play."})]}})]},{id:"viewer",label:"3D Viewer",intro:'The "3D Viewer" section on the home page. Visitors can open their own files there, and the sample models below appear as "Or try a sample" buttons.',render:()=>{let e=w.viewer;return[p(e,"title","Section heading",{max:60,placeholder:"3D Viewer"}),p(e,"intro","Short text under the heading",{multiline:!0,max:300}),l("h3",{className:"group-title",text:"Sample models"}),B({items:e.models,max:e.models.length,addLabel:"",itemLabel:(t,a)=>n(t.title)||`Model ${a+1}`,create:()=>({}),render:t=>[l("p",{className:"hint",text:`File: ${n(t.file).split("/").pop()}`}),l("div",{className:"grid-2"},[p(t,"title","Button name",{max:60}),Ne(t,"unit","Units used in this file",Oe)]),H("Replace file",".glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs",async a=>{let s=t.file;t.file=await re(a[0]);let i=W(t.file);t.unit=i==="glb"?"m":i==="fbx"?"cm":"mm",s&&x.has(s)&&x.delete(s)})]}),H("Add sample model",".glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs",async t=>{for(let a of t.slice(0,6)){if(e.models.length>=8)break;let s=await re(a),i=W(s);e.models.push({title:a.name.replace(/\.[^.]+$/,"").slice(0,60),file:s,unit:i==="glb"?"m":i==="fbx"?"cm":"mm"})}},!0),l("p",{className:"hint",text:'Up to 8 models. Remove all to show only the "open your file" box. Everything on the website is public.'})]}},{id:"industries",label:"Who I Work With",intro:"Client types shown on the home page, so visitors quickly see you work with people like them.",render:()=>[B({items:w.industries,max:12,addLabel:"Add client type",itemLabel:(e,t)=>n(e.title)||`Client type ${t+1}`,create:()=>({icon:"\u25C8",title:"",text:""}),render:e=>[l("div",{className:"grid-2"},[p(e,"title","Title",{max:60}),p(e,"icon","Icon (emoji or symbol)",{max:4})]),p(e,"text","Description",{multiline:!0,max:300})]})]},{id:"process",label:"Process",intro:"The steps from first message to delivered files.",render:()=>[B({items:w.process,max:8,addLabel:"Add step",itemLabel:(e,t)=>`${t+1}. ${n(e.title)||"Step"}`,create:()=>({title:"",text:""}),render:e=>[p(e,"title","Title",{max:60}),p(e,"text","Description",{multiline:!0,max:300})]})]},{id:"faq",label:"FAQ",intro:"Answers to questions clients ask before hiring you. Remove all to hide the section.",render:()=>[B({items:w.faq,max:30,addLabel:"Add question",itemLabel:(e,t)=>n(e.q)||`Question ${t+1}`,create:()=>({q:"",a:""}),render:e=>[p(e,"q","Question",{max:200}),p(e,"a","Answer",{multiline:!0,max:1500})]})]},{id:"blog",label:"Blog",intro:'Helpful articles bring clients from Google. Formatting: ## Heading, ### Subheading, - bullet, 1. number, **bold**, [text](https://link), and use "Insert image" for pictures.',render:()=>[B({items:w.posts,max:100,addLabel:"Add article",itemLabel:(e,t)=>n(e.title)||`Article ${t+1}`,create:()=>({slug:"",title:"",date:new Date().toISOString().slice(0,10),excerpt:"",cover:"",coverThumb:"",body:""}),render:e=>[p(e,"title","Title",{max:120}),l("div",{className:"grid-2"},[p(e,"date","Date",{type:"date",max:10}),p(e,"slug","Page address",{max:60,spellcheck:!1,placeholder:"leave empty to create automatically"})]),p(e,"excerpt","Short summary (list and Google)",{multiline:!0,max:300}),De(e,"cover","Cover image","",{name:"cover",thumb:!0}),p(e,"body","Article text",{multiline:!0,max:3e4}),H("Insert image into text","image/*",async t=>{let a=await Se(t[0],"blog",{thumb:!1});e.body=`${n(e.body).replace(/\s+$/,"")}

![Describe the image](${a})
`})]})]},{id:"about",label:"About & Skills",intro:"Your introduction and software skills.",render:()=>{let e=w.about;return[l("div",{className:"grid-2"},[p(e,"firstName","First name",{max:40}),p(e,"lastName","Last name (green)",{max:40})]),p(e,"bio","Bio",{multiline:!0,max:1e3}),p(e,"location","Location",{max:80}),p(e,"skillsTitle","Skills heading",{max:60}),B({items:e.skills,max:20,addLabel:"Add skill",itemLabel:(t,a)=>n(t.name)||`Skill ${a+1}`,create:()=>({name:"",level:80}),render:t=>[l("div",{className:"grid-2"},[p(t,"name","Software",{max:40}),p(t,"level","Level (0\u2013100)",{type:"number",max:3})])]})]}},{id:"services",label:"Services",intro:"What you offer.",render:()=>[B({items:w.services,max:12,addLabel:"Add service",itemLabel:(e,t)=>n(e.title)||`Service ${t+1}`,create:()=>({icon:"\u25C8",title:"",text:"",deliverables:[]}),render:e=>[l("div",{className:"grid-2"},[p(e,"title","Title",{max:60}),p(e,"icon","Icon symbol",{max:4,hint:"One symbol, e.g. \u25C8 \u25C9 \u25CD \u25C7 \u2605"})]),p(e,"text","Description",{multiline:!0,max:400}),ht(e,"deliverables","What the client receives (optional)","Separate with commas, e.g. STL, 3MF, OBJ")]})]},{id:"testimonials",label:"Testimonials",intro:"Only publish real reviews from real clients. Remove all of them to hide this section.",render:()=>[B({items:w.testimonials,max:12,addLabel:"Add testimonial",itemLabel:(e,t)=>n(e.name)||`Testimonial ${t+1}`,create:()=>({quote:"",name:"",role:""}),render:e=>[p(e,"quote","Quote",{multiline:!0,max:600}),l("div",{className:"grid-2"},[p(e,"name","Name",{max:60}),p(e,"role","Role and company",{max:100})])]})]},{id:"contact",label:"Contact & Social",intro:"Contact details and social media links.",render:()=>{let e=w.contact;return[l("div",{className:"grid-3"},[p(e,"heading1","Heading line 1",{max:30}),p(e,"heading2","Heading line 2 (green)",{max:30}),p(e,"heading3","Heading line 3",{max:30})]),p(e,"intro","Short intro above the form",{multiline:!0,max:400}),l("div",{className:"grid-2"},[p(e,"email","Email address",{type:"email",max:254,spellcheck:!1}),p(e,"location","Location",{max:80})]),p(e,"whatsapp","WhatsApp number",{max:20,spellcheck:!1,hint:"With country code, digits only, e.g. 8801XXXXXXXXX. Leave empty to hide."}),l("h3",{className:"group-title",text:"Social links"}),B({items:w.social,max:12,addLabel:"Add link",itemLabel:(t,a)=>n(t.label)||`Link ${a+1}`,create:()=>({label:"",url:"https://"}),render:t=>[l("div",{className:"grid-2"},[p(t,"label","Name",{max:30}),p(t,"url","Full address",{max:300,spellcheck:!1,placeholder:"https://"})])]})]}},{id:"email",label:"Email (EmailJS)",intro:"Messages from the contact form are delivered to your inbox through EmailJS.",render:()=>{let e=w.emailjs,t=l("p",{className:"status",role:"status","aria-live":"polite"}),a=l("button",{className:"btn btn-ghost btn-small",type:"button",text:"Send a test email",onclick:async()=>{let s=n(e.publicKey).trim(),i=n(e.serviceId).trim(),o=n(e.templateId).trim();if(!s||!i||!o){t.textContent="Fill in all three values first.",t.className="status is-error";return}a.disabled=!0,t.textContent="Sending test\u2026",t.className="status";try{let m=Q(w.contact.email)?w.contact.email:"admin@example.com";await et.send(i,o,{name:"Admin panel test",from_name:"Admin panel test",email:m,from_email:m,reply_to:m,title:"Test message",subject:"Test message",project_type:"Test",budget:"-",deadline:"-",reference:"-",page:"/admin/",message:"This is a test message from your website admin panel. If you received it, the contact form works.",time:new Date().toLocaleString("en-GB")},{publicKey:s}),t.textContent="Test email sent! Check your inbox (and spam folder). Remember to publish your changes.",t.className="status is-success"}catch(m){let r=m&&(m.text||m.message)||"Unknown error";t.textContent=`EmailJS returned an error: ${r}. Check the three values and your EmailJS settings.`,t.className="status is-error"}finally{a.disabled=!1}}});return[l("div",{className:"notice notice-info"},[l("strong",{text:"Setup (one time):"}),l("ol",{},[l("li",{text:"Create a free account at emailjs.com and add an Email Service (e.g. Gmail). Copy its Service ID."}),l("li",{text:'Create an Email Template. Use {{name}}, {{email}}, {{title}}, {{project_type}}, {{budget}}, {{deadline}}, {{reference}}, {{message}} and {{time}} in it, and set "Reply To" to {{email}}. Copy its Template ID.'}),l("li",{text:"Open Account \u2192 General and copy your Public Key."}),l("li",{text:"Open Account \u2192 Security and add your website domain to the allowed list, so nobody else can use your keys."})])]),p(e,"publicKey","Public key",{max:100,spellcheck:!1}),l("div",{className:"grid-2"},[p(e,"serviceId","Service ID",{max:100,spellcheck:!1,placeholder:"service_xxxxxxx"}),p(e,"templateId","Template ID",{max:100,spellcheck:!1,placeholder:"template_xxxxxxx"})]),l("p",{className:"hint",text:"These three values are public by design (EmailJS is made for websites). Never paste your EmailJS Private Key here."}),a,t]}}],ft=["general","hero","categories","projects","viewer","industries","services","process","blog","faq","about","testimonials","contact","email"];Ee.sort((e,t)=>ft.indexOf(e.id)-ft.indexOf(t.id));function gt(e){let t=document.getElementById("errorBox");if(t&&t.remove(),!e.length)return;let a=l("div",{className:"notice notice-error",id:"errorBox",role:"alert"},[l("strong",{text:"Please fix these before publishing:"}),l("ul",{},e.map(s=>l("li",{text:`\u2022 ${s}`})))]);$("editor").prepend(a),a.scrollIntoView({block:"start"})}function I(e){let t=Ee.find(i=>i.id===e)||Ee[0];U=t.id;let a=$("editor"),s=window.scrollY;a.replaceChildren(l("h2",{text:t.label}),l("p",{className:"section-intro",text:t.intro}),...t.render().filter(Boolean)),document.querySelectorAll("#sectionNav button").forEach(i=>{i.dataset.id===t.id?i.setAttribute("aria-current","page"):i.removeAttribute("aria-current")}),window.scrollTo(0,s)}function ua(){$("loginView").hidden=!0,$("appView").hidden=!1,$("sectionNav").replaceChildren(...Ee.map(e=>l("li",{},[l("button",{type:"button",text:e.label,dataset:{id:e.id},onclick:()=>{I(e.id),window.scrollTo(0,0),$("editor").focus()}})]))),I("general"),E()}$("loginForm").addEventListener("submit",async e=>{e.preventDefault();let t={owner:$("ghOwner").value.trim(),repo:$("ghRepo").value.trim(),branch:$("ghBranch").value.trim()||"main",token:$("ghToken").value.trim()};if(!/^[A-Za-z0-9-]{1,39}$/.test(t.owner)){J("Enter a valid GitHub username.","error");return}if(!/^[A-Za-z0-9._-]{1,100}$/.test(t.repo)||t.repo.includes("..")){J("Enter a valid repository name.","error");return}if(!/^[A-Za-z0-9._\-/]{1,200}$/.test(t.branch)||t.branch.includes("..")){J("Enter a valid branch name.","error");return}if(!/^[A-Za-z0-9_]{20,255}$/.test(t.token)){J("Enter your GitHub access token.","error");return}let a=$("loginBtn");a.disabled=!0,J("Signing in\u2026");try{if(ke&&w){if(!N||t.owner!==N.owner||t.repo!==N.repo||t.branch!==N.branch){J(`To keep your unpublished changes, sign in to ${N.owner}/${N.repo} (${N.branch}) again.`,"error");return}N=t,await O(M());try{$("ghRemember").checked&&sessionStorage.setItem("admin_session",JSON.stringify(t))}catch{}ke=!1,$("loginView").hidden=!0,$("appView").hidden=!1,q("Signed in again. You can publish now.","success")}else await xt(t,$("ghRemember").checked);$("ghToken").value=""}catch(s){N=null,J(He(s),"error")}finally{a.disabled=!1}});$("publishBtn").addEventListener("click",ra);$("logoutBtn").addEventListener("click",()=>{qe()&&!window.confirm("You have unpublished changes. Sign out anyway?")||(x.clear(),w=null,ta())});(async()=>{let e=null;try{e=JSON.parse(sessionStorage.getItem("admin_session")||"null")}catch{e=null}if(e&&e.token)try{await xt(e,!0);return}catch(t){N=null,Te(He(t));return}Te()})();
