import{a as le}from"./chunks/chunk-XBJOCR7N.js";var I=class{constructor(t=0,a="Network Error"){this.status=t,this.text=a}};var Ve=()=>{if(!(typeof localStorage>"u"))return{get:e=>Promise.resolve(localStorage.getItem(e)),set:(e,t)=>Promise.resolve(localStorage.setItem(e,t)),remove:e=>Promise.resolve(localStorage.removeItem(e))}};var k={origin:"https://api.emailjs.com",blockHeadless:!1,storageProvider:Ve()};var Z=e=>e?typeof e=="string"?{publicKey:e}:e.toString()==="[object Object]"?e:{}:{};var ze=(e,t="https://api.emailjs.com")=>{if(!e)return;let a=Z(e);k.publicKey=a.publicKey,k.blockHeadless=a.blockHeadless,k.storageProvider=a.storageProvider,k.blockList=a.blockList,k.limitRate=a.limitRate,k.origin=a.origin||t};var ce=async(e,t,a={})=>{let s=await fetch(k.origin+e,{method:"POST",headers:a,body:t}),i=await s.text(),n=new I(s.status,i);if(s.ok)return n;throw n};var de=(e,t,a)=>{if(!e||typeof e!="string")throw"The public key is required. Visit https://dashboard.emailjs.com/admin/account";if(!t||typeof t!="string")throw"The service ID is required. Visit https://dashboard.emailjs.com/admin";if(!a||typeof a!="string")throw"The template ID is required. Visit https://dashboard.emailjs.com/admin/templates"};var Je=e=>{if(e&&e.toString()!=="[object Object]")throw"The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/"};var me=e=>e.webdriver||!e.languages||e.languages.length===0;var ue=()=>new I(451,"Unavailable For Headless Browser");var We=(e,t)=>{if(!Array.isArray(e))throw"The BlockList list has to be an array";if(typeof t!="string")throw"The BlockList watchVariable has to be a string"};var Tt=e=>!e.list?.length||!e.watchVariable,Et=(e,t)=>e instanceof FormData?e.get(t):e[t],pe=(e,t)=>{if(Tt(e))return!1;We(e.list,e.watchVariable);let a=Et(t,e.watchVariable);return typeof a!="string"?!1:e.list.includes(a)};var he=()=>new I(403,"Forbidden");var Xe=(e,t)=>{if(typeof e!="number"||e<0)throw"The LimitRate throttle has to be a positive number";if(t&&typeof t!="string")throw"The LimitRate ID has to be a non-empty string"};var At=async(e,t,a)=>{let s=Number(await a.get(e)||0);return t-Date.now()+s},fe=async(e,t,a)=>{if(!t.throttle||!a)return!1;Xe(t.throttle,t.id);let s=t.id||e;return await At(s,t.throttle,a)>0?!0:(await a.set(s,Date.now().toString()),!1)};var ge=()=>new I(429,"Too Many Requests");var Ke=async(e,t,a,s)=>{let i=Z(s),n=i.publicKey||k.publicKey,m=i.blockHeadless||k.blockHeadless,r=i.storageProvider||k.storageProvider,c={...k.blockList,...i.blockList},d={...k.limitRate,...i.limitRate};return m&&me(navigator)?Promise.reject(ue()):(de(n,e,t),Je(a),a&&pe(c,a)?Promise.reject(he()):await fe(location.pathname,d,r)?Promise.reject(ge()):ce("/api/v1.0/email/send",JSON.stringify({lib_version:"5.0.3",user_id:n,service_id:e,template_id:t,template_params:a}),{"Content-type":"application/json"}))};var Ye=e=>{if(!e||e.nodeName!=="FORM")throw"The 3rd parameter is expected to be the HTML form element or the style selector of the form"};var jt=e=>typeof e=="string"?document.querySelector(e):e,Ze=async(e,t,a,s)=>{let i=Z(s),n=i.publicKey||k.publicKey,m=i.blockHeadless||k.blockHeadless,r=k.storageProvider||i.storageProvider,c={...k.blockList,...i.blockList},d={...k.limitRate,...i.limitRate};if(m&&me(navigator))return Promise.reject(ue());let g=jt(a);de(n,e,t),Ye(g);let b=new FormData(g);return pe(c,b)?Promise.reject(he()):await fe(location.pathname,d,r)?Promise.reject(ge()):(b.append("lib_version","5.0.3"),b.append("service_id",e),b.append("template_id",t),b.append("user_id",n),ce("/api/v1.0/email/send-form",b))};var Qe={init:ze,send:Ke,sendForm:Ze,EmailJSResponseStatus:I};var Lt=/^[A-Za-z0-9.!#$'*+/^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;function Q(e){let t=String(e||"").trim();return t.length<=254&&Lt.test(t)}var Pt=/^(images|models)\/[A-Za-z0-9][A-Za-z0-9._\-/]*$/;function A(e,{allowHttps:t=!1}={}){let a=String(e||"").trim();if(!a)return null;if(Pt.test(a)&&!a.includes("..")&&!a.includes("//"))return a;if(t)try{let s=new URL(a);if(s.protocol==="https:")return s.href}catch{}return null}function V(e){let t=String(e||"").trim();if(!t)return null;try{let a=new URL(t);if(a.protocol==="https:"||a.protocol==="http:")return a.href}catch{}return null}function ee(e){return String(e||"").replace(/\D+/g,"").slice(0,20)}function o(e,t=5e3){return e==null?"":String(e).slice(0,t)}function f(e){return Array.isArray(e)?e:[]}function et(e,t,a,s){let i=Number(e);return Number.isFinite(i)?Math.min(a,Math.max(t,i)):s}function l(e,t={},a=[]){let s=document.createElement(e);for(let[i,n]of Object.entries(t))n==null||n===!1||(i==="className"?s.className=n:i==="text"?s.textContent=n:i==="dataset"?Object.assign(s.dataset,n):i.startsWith("on")&&typeof n=="function"?s.addEventListener(i.slice(2),n):i in s&&typeof n!="string"?s[i]=n:s.setAttribute(i,n===!0?"":String(n)));for(let i of[].concat(a))i==null||i===!1||s.append(i instanceof Node?i:document.createTextNode(String(i)));return s}var Ee={get(e){try{return window.localStorage.getItem(e)}catch{return null}},set(e,t){try{window.localStorage.setItem(e,t)}catch{}}};var Ae={main:"assets/js/main.js?v=ce9d0f36f6",css:"assets/css/site.css?v=e00d23cfbb"};var be=class{constructor(t){this.s=t}toString(){return this.s}},Le=e=>new be(String(e)),Ct={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},U=e=>String(e??"").replace(/[&<>"']/g,t=>Ct[t]);function it(e){return e==null||e===!1?"":e instanceof be?e.s:Array.isArray(e)?e.map(it).join(""):U(e)}function h(e,...t){let a="";return e.forEach((s,i)=>{a+=s,i<t.length&&(a+=it(t[i]))}),Le(a)}var ot=e=>Le(JSON.stringify(e).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")),G=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;function te(e){return o(e,120).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)||"item"}var W=e=>String(e||"").replace(/\.(webp|jpg)$/i,"-thumb.$1"),Bt=/\.(glb|gltf|stl|obj|fbx|3mf|ply|step|stp|iges|igs)$/i;function Pe(e){let a=String(e||"").trim().match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/);return a?a[1]:""}function It(e,t){let a=A(t);return a?e+a:""}function ve(e,t){let a=A(t&&t.file);if(!a||!Bt.test(a))return null;let s=["mm","cm","m","in"].includes(t.unit)?t.unit:"";return{title:o(t.title,80)||a.split("/").pop(),url:e+a,file:a,unit:s,hotspots:f(t.hotspots).slice(0,20).map(i=>({label:o(i&&i.label,80),text:o(i&&i.text,300),position:f(i&&i.position).slice(0,3).map(Number),normal:f(i&&i.normal).slice(0,3).map(Number)})).filter(i=>i.position.length===3&&i.position.every(Number.isFinite))}}function ye(e){let t=V(e.site&&e.site.url);return t&&/^https:/i.test(t)?t.endsWith("/")?t:`${t}/`:""}function Rt(e){let t=ye(e);if(!t)return"/";try{return new URL(t).pathname}catch{return"/"}}function nt(e){let t=String(e||"").match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!t)return"";let a=["January","February","March","April","May","June","July","August","September","October","November","December"];return`${Number(t[3])} ${a[Number(t[2])-1]||""} ${t[1]}`}function ae(e){return f(e.posts).filter(t=>t&&G.test(t.slug||"")&&o(t.title)).slice().sort((t,a)=>String(a.date||"").localeCompare(String(t.date||"")))}function Ce(e){return f(e.projects).filter(t=>t&&G.test(t.slug||"")&&o(t.title))}function je(e,t){let a=[],s=/\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g,i=0,n,m=String(e);for(;n=s.exec(m);){if(a.push(U(m.slice(i,n.index))),n[1])a.push(`<strong>${U(n[1])}</strong>`);else if(n[2])a.push(`<em>${U(n[2])}</em>`);else{let r=V(n[4])||(n[4].startsWith("#")?n[4]:"");a.push(r?`<a href="${U(r)}"${r.startsWith("http")?' target="_blank" rel="noopener noreferrer"':""}>${U(n[3])}</a>`:U(n[3]))}i=s.lastIndex}return a.push(U(m.slice(i))),a.join("")}function Dt(e,t){let a=String(e||"").replace(/\r/g,"").split(`
`),s=[],i=[],n=null,m=()=>{i.length&&(s.push(`<p>${je(i.join(" "),t)}</p>`),i=[])},r=()=>{n&&(s.push(`<${n.tag}>${n.items.map(c=>`<li>${je(c,t)}</li>`).join("")}</${n.tag}>`),n=null)};for(let c of a){let d=c.trim(),g;if(!d){m(),r();continue}if(g=d.match(/^(#{2,3})\s+(.+)$/)){m(),r(),s.push(`<h${g[1].length}>${je(g[2],t)}</h${g[1].length}>`);continue}if(g=d.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/)){m(),r();let b=It(t,g[2]);b&&s.push(`<figure><img src="${U(b)}" alt="${U(g[1])}" loading="lazy" decoding="async"></figure>`);continue}if(g=d.match(/^[-*]\s+(.+)$/)){m(),(!n||n.tag!=="ul")&&(r(),n={tag:"ul",items:[]}),n.items.push(g[1]);continue}if(g=d.match(/^\d+[.)]\s+(.+)$/)){m(),(!n||n.tag!=="ol")&&(r(),n={tag:"ol",items:[]}),n.items.push(g[1]);continue}r(),i.push(d)}return m(),r(),Le(s.join(`
`))}var Ot="default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self'; font-src 'self'; img-src 'self' data: blob: https://i.ytimg.com https://*.goatcounter.com; media-src 'self' blob:; connect-src 'self' blob: data: https://api.emailjs.com; frame-src 'self' https://www.youtube-nocookie.com; worker-src 'self' blob:; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests",tt,at;function se(e,{root:t,title:a,description:s,path:i,image:n,type:m="website",jsonLd:r}){let c=e.site||{},d=ye(e),g=d?d+(i||""):"",b=n&&d?d+n:"",w=Math.floor(Number(c.logoVersion))>0?`?v=${Math.floor(Number(c.logoVersion))}`:"",N=/^[A-Za-z0-9_-]{10,100}$/.test(o(c.googleVerification))?c.googleVerification:"";return h(at||(at=le([`<!DOCTYPE html>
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
`,"</head>"])),Ot,a,s,g?h`<link rel="canonical" href="${g}">\n`:"",m,o(c.name,100),a,s,g?h`<meta property="og:url" content="${g}">\n`:"",b?h`<meta property="og:image" content="${b}">\n`:"",N?h`<meta name="google-site-verification" content="${N}">\n`:"",t,w,w?h`<link rel="icon" href="${t}icon-192.png${w}" type="image/png" sizes="192x192">`:h`<link rel="icon" href="${t}favicon.svg" type="image/svg+xml">`,t,w,t,t,t,Ae.css,t,Ae.main,r?h(tt||(tt=le(['<script type="application/ld+json">',`<\/script>
`],['<script type="application/ld+json">',"<\/script>\\n"])),ot(r)):"")}function ie(e,t,a){let s=e.site||{},i=c=>a?`#${c}`:`${t}#${c}`,m=Math.floor(Number(s.logoVersion))>0?`${t}icon-192.png?v=${Math.floor(Number(s.logoVersion))}`:`${t}favicon.svg`,r=ae(e).length>0;return h`
<a class="skip-link" href="#main">Skip to content</a>
<div class="progress-bar" id="progressBar" aria-hidden="true"></div>
<div class="cursor-dot" id="cursorDot" aria-hidden="true"></div>
<div class="cursor-ring" id="cursorRing" aria-hidden="true"></div>
<header class="site-header">
  <nav class="nav" aria-label="Main">
    <a class="brand" href="${a?"#hero":`${t}`}">
      <img class="brand-mark" src="${m}" alt="" width="28" height="28">
      <span class="brand-text"><em>${o(s.logoAccent,20)}</em>${o(s.logoRest,40)}</span>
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
      ${r?h`<li><a href="${t}blog/">Blog</a></li>`:""}
      <li><a href="${i("faq")}">FAQ</a></li>
      <li class="nav-cta-item"><a class="nav-cta" href="${i("contact")}">Get a Quote</a></li>
    </ul>
  </nav>
</header>`}function oe(e,t){let a=e.site||{},s=f(e.social).map(n=>({url:V(n&&n.url),label:o(n&&n.label,40)})).filter(n=>n.url),i=ee(e.contact&&e.contact.whatsapp);return h`
<footer class="site-footer">
  <div class="container footer-inner">
    <p class="brand-text footer-brand"><em>${o(a.logoAccent,20)}</em>${o(a.logoRest,40)}</p>
    <p class="footer-copy">© <span id="year">${new Date().getFullYear()}</span> ${o(a.name,100)}. ${o(a.footerText,200)}</p>
    <ul class="footer-links">${s.map(n=>h`<li><a href="${n.url}" target="_blank" rel="noopener noreferrer">${n.label||"Link"}</a></li>`)}</ul>
  </div>
${i.length>=8?h`<a class="wa-float" href="https://wa.me/${i}?text=${encodeURIComponent("Hi! I found your website and I'd like to discuss a 3D project.")}" target="_blank" rel="noopener noreferrer">
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3C6.9 3 3 6.6 3 11.2c0 2.4 1.1 4.6 2.9 6.1L5 21l4.1-1.9c.9.3 1.9.4 2.9.4 5.1 0 9-3.6 9-8.2S17.1 3 12 3zm-4 9.4a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4zm4 0a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4zm4 0a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4z"/></svg>
  <span>WhatsApp</span>
</a>`:""}
</footer>`}var st;function ne(e,t,a={}){let s=e.emailjs||{},i=o(e.site&&e.site.analytics&&e.site.analytics.goatcounter,60).trim();return h(st||(st=le(['<script type="application/json" id="pageData">',"<\/script>"])),ot({root:t,email:Q(e.contact&&e.contact.email)?e.contact.email.trim():"",emailjs:{publicKey:o(s.publicKey,100).trim(),serviceId:o(s.serviceId,100).trim(),templateId:o(s.templateId,100).trim()},goatcounter:/^[a-z0-9-]{2,50}$/.test(i)?i:"",...a}))}function rt(e,{upload:t=!1,title:a=""}={}){return h`
<div class="viewer" id="${e}" data-viewer="${e}">
  <canvas class="viewer-canvas" role="img" aria-label="${a?`3D model: ${a}`:"3D model preview"}"></canvas>
  <div class="hotspot-layer" aria-live="polite"></div>
  <div class="hotspot-card" role="dialog" aria-modal="false" hidden><button class="hotspot-close" type="button" aria-label="Close detail">✕</button><p class="hotspot-title"></p><p class="hotspot-text"></p></div>
  ${t?h`<div class="viewer-drop">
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
      <button class="chip" type="button" data-action="bg" aria-pressed="false">◐ Light</button>
      <button class="chip" type="button" data-action="reset">↺ Reset</button>
    </div>
    <div class="viewer-actions">
      <button class="chip" type="button" data-action="shot">⤓ Screenshot</button>
      <button class="chip" type="button" data-action="full" aria-pressed="false">⛶ Fullscreen</button>
      <button class="chip chip-ar" type="button" data-action="ar" hidden>◎ View in AR</button>
      ${t?h`<label class="chip file-btn">Open file<input class="file-input" type="file" data-role="file" multiple></label>`:""}
    </div>
  </div>
  <p class="viewer-error" role="alert" hidden></p>
</div>`}var P=e=>h`<div class="section-label"><span class="section-line"></span><span class="section-tag">${e}</span></div>`;function Ft(e,t,a,s){let i=A(t.thumb)||A(f(t.images)[0]),n=f(e.categories).find(m=>m&&m.id===t.category);return h`<li class="project-item" data-category="${o(t.category,40)}">
  <a class="project-card reveal" href="${a}projects/${t.slug}/">
    <span class="project-thumb">${i?h`<img src="${a}${i}" alt="" width="800" height="500" loading="${s<3?"eager":"lazy"}" decoding="async">`:""}
      ${f(t.models).some(m=>ve(a,m))?h`<span class="badge-3d">3D</span>`:""}
      <span class="project-overlay" aria-hidden="true"><span>View case study →</span></span></span>
    <span class="project-info">
      ${n?h`<span class="project-cat">${o(n.label,40)}</span>`:""}
      <span class="project-title">${o(t.title,120)}</span>
      <span class="project-summary">${o(t.summary,300)}</span>
      <span class="tags">${f(t.tags).slice(0,6).map(m=>h`<span class="tag">${o(m,30)}</span>`)}</span>
    </span>
  </a>
</li>`}function lt(e,t,a){let s=A(e.coverThumb)||A(e.cover);return h`<li><a class="post-card reveal" href="${a}${e.slug}/">
  ${s?h`<span class="post-cover"><img src="${t}${s}" alt="" width="800" height="450" loading="lazy" decoding="async"></span>`:""}
  <span class="post-info">
    ${e.date?h`<time class="post-date" datetime="${e.date}">${nt(e.date)}</time>`:""}
    <span class="post-title">${o(e.title,140)}</span>
    <span class="post-excerpt">${o(e.excerpt,300)}</span>
    <span class="post-more">Read more →</span>
  </span>
</a></li>`}function Ut(e){let a=e.site||{},s=e.hero||{},i=e.about||{},n=e.contact||{},m=Ce(e),r=f(e.categories).filter(u=>u&&u.id&&m.some(L=>L.category===u.id)),c=ae(e).slice(0,3),d=Q(n.email)?n.email.trim():"",g=ee(n.whatsapp),b=ve("",{file:s.model,unit:s.modelUnit,title:"Hero model"}),w=f(e.viewer&&e.viewer.models).map(u=>ve("",u)).filter(Boolean).slice(0,8),N=f(e.testimonials).filter(u=>u&&o(u.quote)),B=f(e.services).map(u=>o(u&&u.title,60)).filter(Boolean),Y=f(e.social).map(u=>V(u&&u.url)).filter(Boolean),F=ye(e),H=A(a.shareImage),T={"@context":"https://schema.org","@type":"ProfessionalService",name:o(a.name,100),description:o(a.description,300),...F?{url:F}:{},...F&&H?{image:F+H}:{},...d?{email:d}:{},...g.length>=8?{telephone:`+${g}`}:{},...n.location?{address:{"@type":"PostalAddress",addressLocality:o(n.location,80)}}:{},...Y.length?{sameAs:Y}:{},knowsAbout:B};return h`${se(e,{root:"",title:o(a.title,200)||o(a.name,100),description:o(a.description,300),path:"",image:H,jsonLd:T})}
<body data-page="home">
${ie(e,"",!0)}
<main id="main">
  <section class="hero" id="hero" aria-labelledby="heroTitle">
    <div class="particles" id="particles" aria-hidden="true"></div>
    <div class="container hero-grid">
      <div class="hero-copy">
        ${P(o(s.badge,60))}
        <h1 class="hero-title" id="heroTitle">${o(s.line1,30)}<br><span class="accent">${o(s.highlight,30)}</span><br>${o(s.line3,30)}</h1>
        <p class="hero-sub">${o(s.subtitle,300)}</p>
        <div class="hero-buttons">
          <a class="btn btn-primary" href="#work">${o(s.primaryButton,30)} <span aria-hidden="true">↗</span></a>
          <a class="btn btn-ghost" href="#contact">${o(s.secondaryButton,30)} <span aria-hidden="true">→</span></a>
        </div>
        ${f(s.stats).length?h`<dl class="stats">${f(s.stats).slice(0,4).map(u=>h`<div><dt>${o(u&&u.label,40)}</dt><dd>${o(u&&u.value,20)}</dd></div>`)}</dl>`:""}
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="hero-shape"><div class="shape"><div class="shape-outer"></div><div class="shape-ring"></div><div class="shape-core"></div></div></div>
        ${b?h`<canvas class="hero-canvas" id="heroCanvas"></canvas><p class="hero-hint">Drag to rotate</p>`:""}
      </div>
    </div>
  </section>

  ${f(e.industries).length?h`<section class="section section-alt" id="industries" aria-labelledby="industriesTitle">
    <div class="container">
      ${P("Who I Work With")}
      <h2 class="h2" id="industriesTitle">Built for <span class="accent">makers &amp; brands</span></h2>
      <ul class="card-grid">${f(e.industries).slice(0,12).map(u=>h`<li><div class="info-card reveal">
        <div class="info-icon" aria-hidden="true">${o(u&&u.icon,4)||"\u25C8"}</div>
        <h3 class="info-title">${o(u&&u.title,80)}</h3>
        <p class="info-text">${o(u&&u.text,300)}</p></div></li>`)}</ul>
    </div>
  </section>`:""}

  <section class="section" id="services" aria-labelledby="servicesTitle">
    <div class="container">
      ${P("What I Do")}
      <h2 class="h2" id="servicesTitle">Services &amp; <span class="accent">Expertise</span></h2>
      <ul class="card-grid">${f(e.services).slice(0,12).map(u=>h`<li><div class="info-card service reveal">
        <div class="info-icon" aria-hidden="true">${o(u&&u.icon,4)||"\u25C8"}</div>
        <h3 class="info-title">${o(u&&u.title,80)}</h3>
        <p class="info-text">${o(u&&u.text,400)}</p>
        ${f(u&&u.deliverables).length?h`<p class="info-meta">${f(u.deliverables).slice(0,8).map(L=>o(L,20)).join(" \xB7 ")}</p>`:""}</div></li>`)}</ul>
    </div>
  </section>

  <section class="section section-alt" id="work" aria-labelledby="workTitle">
    <div class="container">
      ${P("Selected Work")}
      <h2 class="h2" id="workTitle">Featured Projects</h2>
      ${r.length>1?h`<div class="filters" role="group" aria-label="Filter projects by category">
        <button class="chip chip-active" type="button" data-filter="all" aria-pressed="true">All</button>
        ${r.map(u=>h`<button class="chip" type="button" data-filter="${o(u.id,40)}" aria-pressed="false">${o(u.label,40)}</button>`)}
      </div>`:""}
      <ul class="project-grid" id="projectGrid">${m.length?m.map((u,L)=>Ft(e,u,"",L)):h`<li class="empty-note">New projects are coming soon.</li>`}</ul>
      <p class="filter-empty" id="filterEmpty" hidden>No projects in this category yet.</p>
    </div>
  </section>

  <section class="section" id="viewer" aria-labelledby="viewerTitle">
    <div class="container">
      ${P("Interactive")}
      <h2 class="h2" id="viewerTitle">${o(e.viewer&&e.viewer.title,60)||"3D Viewer"}</h2>
      <p class="section-intro">${o(e.viewer&&e.viewer.intro,300)||"Open your own 3D file right in the browser, from print-ready STL to CAD STEP files. Nothing is uploaded."}</p>
      ${rt("viewerHome",{upload:!0})}
    </div>
  </section>

  ${f(e.process).length?h`<section class="section section-alt" id="process" aria-labelledby="processTitle">
    <div class="container">
      ${P("How It Works")}
      <h2 class="h2" id="processTitle">From idea to <span class="accent">ready files</span></h2>
      <ol class="process">${f(e.process).slice(0,8).map((u,L)=>h`<li class="process-step reveal">
        <span class="process-num" aria-hidden="true">${String(L+1).padStart(2,"0")}</span>
        <h3 class="info-title">${o(u&&u.title,80)}</h3>
        <p class="info-text">${o(u&&u.text,300)}</p></li>`)}</ol>
    </div>
  </section>`:""}

  <section class="section" id="about" aria-labelledby="aboutTitle">
    <div class="container two-col">
      <div>
        ${P("About")}
        <h2 class="h2 h2-tight" id="aboutTitle">${o(i.firstName,40)}<br><span class="accent">${o(i.lastName,40)}</span></h2>
        <p class="about-bio">${o(i.bio,1500)}</p>
        ${i.location?h`<p class="about-meta"><span aria-hidden="true">📍</span> ${o(i.location,80)}</p>`:""}
        ${d?h`<p class="about-meta"><span aria-hidden="true">✉</span> <a class="text-link" href="mailto:${encodeURI(d)}">${d}</a></p>`:""}
      </div>
      <div>
        <h3 class="skills-title">${o(i.skillsTitle,60)}</h3>
        <ul class="skills">${f(i.skills).slice(0,20).map(u=>{let L=et(u&&u.level,0,100,0);return h`<li class="skill"><div class="skill-head"><span>${o(u&&u.name,60)}</span><span class="skill-value">${L}%</span></div>
          <div class="skill-track" role="progressbar" aria-label="${o(u&&u.name,60)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${L}"><div class="skill-fill" data-level="${L}"></div></div></li>`})}</ul>
      </div>
    </div>
  </section>

  ${N.length?h`<section class="section section-alt" id="testimonials" aria-labelledby="testimonialsTitle">
    <div class="container">
      ${P("Client Love")}
      <h2 class="h2" id="testimonialsTitle">Testimonials</h2>
      <ul class="card-grid">${N.slice(0,12).map(u=>h`<li><figure class="testimonial reveal">
        <div class="testimonial-mark" aria-hidden="true">“</div>
        <blockquote class="testimonial-quote"><p>${o(u.quote,600)}</p></blockquote>
        <figcaption class="testimonial-person"><span class="avatar" aria-hidden="true">${Mt(u.name)}</span>
          <span><span class="person-name">${o(u.name,80)}</span><br><span class="person-role">${o(u.role,120)}</span></span></figcaption>
      </figure></li>`)}</ul>
    </div>
  </section>`:""}

  ${c.length?h`<section class="section" id="insights" aria-labelledby="insightsTitle">
    <div class="container">
      ${P("Insights")}
      <h2 class="h2" id="insightsTitle">From the <span class="accent">Blog</span></h2>
      <ul class="post-grid">${c.map(u=>lt(u,"","blog/"))}</ul>
      <p class="more-link"><a class="btn btn-ghost" href="blog/">All articles →</a></p>
    </div>
  </section>`:""}

  ${f(e.faq).length?h`<section class="section section-alt" id="faq" aria-labelledby="faqTitle">
    <div class="container faq-wrap">
      ${P("FAQ")}
      <h2 class="h2" id="faqTitle">Questions &amp; <span class="accent">Answers</span></h2>
      <div class="faq">${f(e.faq).slice(0,30).map(u=>h`<details class="faq-item"><summary>${o(u&&u.q,200)}</summary><p>${o(u&&u.a,1500)}</p></details>`)}</div>
    </div>
  </section>`:""}

  <section class="section" id="contact" aria-labelledby="contactTitle">
    <div class="container two-col">
      <div>
        ${P("Get a Quote")}
        <h2 class="h2" id="contactTitle">${o(n.heading1,30)}<br><span class="accent">${o(n.heading2,30)}</span><br>${o(n.heading3,30)}</h2>
        <p class="contact-intro">${o(n.intro,400)}</p>
        <ul class="contact-list">
          ${d?h`<li class="contact-item"><span class="contact-icon" aria-hidden="true">✉</span><div><p class="contact-label">Email</p><a class="contact-value text-link" href="mailto:${encodeURI(d)}">${d}</a></div></li>`:""}
          ${n.location?h`<li class="contact-item"><span class="contact-icon" aria-hidden="true">📍</span><div><p class="contact-label">Location</p><p class="contact-value">${o(n.location,80)}</p></div></li>`:""}
          ${g.length>=8?h`<li class="contact-item"><span class="contact-icon" aria-hidden="true">💬</span><div><p class="contact-label">WhatsApp</p><a class="contact-value accent-link" href="https://wa.me/${g}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp →</a></div></li>`:""}
        </ul>
      </div>
      <form class="contact-form glass" id="contactForm" novalidate>
        <div class="form-row">
          <div class="field"><label for="cfFirst">First name <span class="req" aria-hidden="true">*</span></label><input class="input" id="cfFirst" name="first_name" type="text" autocomplete="given-name" maxlength="60" required></div>
          <div class="field"><label for="cfLast">Last name</label><input class="input" id="cfLast" name="last_name" type="text" autocomplete="family-name" maxlength="60"></div>
        </div>
        <div class="field"><label for="cfEmail">Email address <span class="req" aria-hidden="true">*</span></label><input class="input" id="cfEmail" name="email" type="email" inputmode="email" autocomplete="email" maxlength="254" required></div>
        <div class="form-row">
          <div class="field"><label for="cfType">Project type</label><select class="input" id="cfType" name="project_type"><option value="">Choose…</option>${B.map(u=>h`<option>${u}</option>`)}<option>Other</option></select></div>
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
${oe(e,"")}
${ne(e,"",{hero:b,viewers:{viewerHome:{models:[],samples:w,upload:!0}}})}
</body>
</html>
`}function Mt(e){return o(e,100).split(/\s+/).filter(Boolean).slice(0,2).map(t=>t[0].toUpperCase()).join("")||"\u2022"}function Gt(e,t,a,s){let i="../../",n=f(e.categories).find(T=>T&&T.id===t.category),m=f(t.images).map(T=>A(T)).filter(Boolean),r=f(t.models).map(T=>ve(i,T)).filter(Boolean),c=t.beforeAfter||{},d=A(c.before),g=A(c.after),b=Pe(t.video),w=s[(a-1+s.length)%s.length],N=s[(a+1)%s.length],B=`${o(t.title,120)} | ${o(e.site&&e.site.name,100)}`,Y=o(t.summary,300)||o(e.site&&e.site.description,300),F=[["The Challenge",t.challenge],["The Solution",t.solution],["The Result",t.result]].filter(([,T])=>o(T).trim()),H=f(t.tags).map(T=>o(T,30)).filter(Boolean);return h`${se(e,{root:i,title:B,description:Y,path:`projects/${t.slug}/`,image:m[0],type:"article"})}
<body data-page="project">
${ie(e,i,!1)}
<main id="main">
  <article class="case">
    <div class="container case-head">
      <a class="back-link" href="${i}#work">← All projects</a>
      ${n?P(o(n.label,40)):""}
      <h1 class="case-title">${o(t.title,120)}</h1>
      <p class="case-lead">${o(t.summary,300)}</p>
      <dl class="case-meta">
        ${t.client?h`<div><dt>Client</dt><dd>${o(t.client,80)}</dd></div>`:""}
        ${t.year?h`<div><dt>Year</dt><dd>${o(t.year,10)}</dd></div>`:""}
        ${H.length?h`<div><dt>Tools</dt><dd>${H.join(", ")}</dd></div>`:""}
      </dl>
    </div>
    ${r.length?h`<div class="container case-block">${rt("viewerProject",{title:t.title})}</div>`:m[0]?h`<div class="container case-block"><img class="case-cover" src="${i}${m[0]}" alt="${o(t.title,120)}" width="1600" height="1000" decoding="async"></div>`:""}
    ${F.length?h`<div class="container case-block"><div class="case-grid">${F.map(([T,u])=>h`<section class="case-part reveal"><h2 class="case-h">${T}</h2><p>${o(u,3e3)}</p></section>`)}</div></div>`:""}
    ${d&&g?h`<div class="container case-block">
      <h2 class="case-h">${o(c.title,80)||"Before & After"}</h2>
      <div class="compare" data-compare>
        <img class="compare-after" src="${i}${g}" alt="${o(c.afterLabel,40)||"After"}" loading="lazy" decoding="async">
        <div class="compare-before"><img src="${i}${d}" alt="${o(c.beforeLabel,40)||"Before"}" loading="lazy" decoding="async"></div>
        <span class="compare-line" aria-hidden="true"><span class="compare-knob">⇔</span></span>
        <span class="compare-tag compare-tag-l" aria-hidden="true">${o(c.beforeLabel,40)||"Before"}</span>
        <span class="compare-tag compare-tag-r" aria-hidden="true">${o(c.afterLabel,40)||"After"}</span>
        <input class="compare-range" type="range" min="0" max="100" value="50" aria-label="Compare ${o(c.beforeLabel,40)||"before"} and ${o(c.afterLabel,40)||"after"}">
      </div>
    </div>`:""}
    ${b?h`<div class="container case-block">
      <h2 class="case-h">Video</h2>
      <div class="video" data-video="${b}">
        <img src="https://i.ytimg.com/vi/${b}/hqdefault.jpg" alt="" loading="lazy" decoding="async">
        <button class="video-play" type="button" aria-label="Play video: ${o(t.title,120)}"><span aria-hidden="true">▶</span></button>
      </div>
    </div>`:""}
    ${m.length>(r.length?0:1)?h`<div class="container case-block">
      <h2 class="case-h">Gallery</h2>
      <ul class="gallery">${m.slice(r.length?0:1).map((T,u)=>h`<li><button class="gallery-item" type="button" data-full="${i}${T}" aria-label="Open image ${u+1}"><img src="${i}${T}" alt="${o(t.title,120)}, image ${u+1}" loading="lazy" decoding="async"></button></li>`)}</ul>
    </div>`:""}
    <div class="container case-block">
      <div class="cta-box">
        <div><h2 class="cta-title">Have a similar project?</h2><p class="cta-text">Tell me what you need. I usually reply within 24 hours.</p></div>
        <a class="btn btn-primary" href="${i}#contact">Get a Quote →</a>
      </div>
      ${s.length>1?h`<nav class="pager" aria-label="More projects">
        <a class="pager-link" href="${i}projects/${w.slug}/"><span class="pager-dir">← Previous</span><span class="pager-title">${o(w.title,80)}</span></a>
        <a class="pager-link pager-next" href="${i}projects/${N.slug}/"><span class="pager-dir">Next →</span><span class="pager-title">${o(N.title,80)}</span></a>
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
${oe(e,i)}
${ne(e,i,{viewers:r.length?{viewerProject:{models:r,samples:[],upload:!1}}:{}})}
</body>
</html>
`}function _t(e){let a=ae(e);return h`${se(e,{root:"../",title:`Blog | ${o(e.site&&e.site.name,100)}`,description:`Articles about 3D printing design, CNC relief, molds and 3D visualization from ${o(e.site&&e.site.name,100)}.`,path:"blog/"})}
<body data-page="blog">
${ie(e,"../",!1)}
<main id="main">
  <section class="section page-top" aria-labelledby="blogTitle">
    <div class="container">
      ${P("Insights")}
      <h1 class="h2" id="blogTitle">Blog</h1>
      <ul class="post-grid">${a.map(s=>lt(s,"../",""))}</ul>
    </div>
  </section>
</main>
${oe(e,"../")}
${ne(e,"../")}
</body>
</html>
`}function qt(e,t){let a="../../",s=A(t.cover);return h`${se(e,{root:a,title:`${o(t.title,140)} | ${o(e.site&&e.site.name,100)}`,description:o(t.excerpt,300),path:`blog/${t.slug}/`,image:s,type:"article"})}
<body data-page="post">
${ie(e,a,!1)}
<main id="main">
  <article class="post">
    <div class="container post-wrap">
      <a class="back-link" href="${a}blog/">← All articles</a>
      ${t.date?h`<time class="post-date" datetime="${t.date}">${nt(t.date)}</time>`:""}
      <h1 class="post-h1">${o(t.title,140)}</h1>
      ${t.excerpt?h`<p class="case-lead">${o(t.excerpt,300)}</p>`:""}
      ${s?h`<img class="post-hero" src="${a}${s}" alt="" width="1600" height="900" decoding="async">`:""}
      <div class="prose">${Dt(t.body,a)}</div>
      <div class="cta-box">
        <div><h2 class="cta-title">Need help with a 3D project?</h2><p class="cta-text">From print-ready files to CNC reliefs and animation.</p></div>
        <a class="btn btn-primary" href="${a}#contact">Get a Quote →</a>
      </div>
    </div>
  </article>
</main>
${oe(e,a)}
${ne(e,a)}
</body>
</html>
`}function Ht(e){let t=Rt(e);return h`${se(e,{root:t,title:`Page not found | ${o(e.site&&e.site.name,100)}`,description:"This page does not exist.",path:""})}
<body data-page="404">
${ie(e,t,!1)}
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
${oe(e,t)}
${ne(e,t)}
</body>
</html>
`}function Vt(e,t){let a=ye(e);if(!a)return"";let s=[{loc:a,lastmod:t}],i=ae(e);i.length&&s.push({loc:`${a}blog/`,lastmod:t});for(let n of Ce(e))s.push({loc:`${a}projects/${n.slug}/`,lastmod:t});for(let n of i)s.push({loc:`${a}blog/${n.slug}/`,lastmod:/^\d{4}-\d{2}-\d{2}$/.test(n.date||"")?n.date:t});return`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${s.map(n=>`  <url><loc>${U(n.loc)}</loc><lastmod>${n.lastmod}</lastmod></url>`).join(`
`)}
</urlset>
`}function ct(e,{today:t=new Date().toISOString().slice(0,10)}={}){let a=e||{},s=new Map;s.set("index.html",String(Ut(a)));let i=Ce(a);i.forEach((r,c)=>s.set(`projects/${r.slug}/index.html`,String(Gt(a,r,c,i))));let n=ae(a);n.length&&s.set("blog/index.html",String(_t(a))),n.forEach(r=>s.set(`blog/${r.slug}/index.html`,String(qt(a,r)))),s.set("404.html",String(Ht(a)));let m=Vt(a,t);return m&&s.set("sitemap.xml",m),s}var dt=/^(projects|blog)\/[a-z0-9-]+\/index\.html$|^blog\/index\.html$/;if(window.top!==window.self)throw document.documentElement.replaceChildren(),new Error("Framed");var y=e=>document.getElementById(e),zt="https://api.github.com",$e="data/content.json",Jt=25*1024*1024,Wt=50*1024*1024,Xt=["glb","stl","obj","fbx","3mf","ply","step","stp","iges","igs"],De=[["mm","Millimetres (mm)"],["cm","Centimetres (cm)"],["m","Metres (m)"],["in","Inches"]],bt=["icon-512.png","icon-192.png","apple-touch-icon.png","favicon.ico"],S=null,$=null,Oe="",vt=null,yt="",x=new Map,Fe=new Map,M="general",Be=!1,Kt=0,ke=!1;function Yt(e){let t="";for(let a=0;a<e.length;a+=32768)t+=String.fromCharCode.apply(null,e.subarray(a,a+32768));return btoa(t)}var Ue=e=>new TextEncoder().encode(e);async function Zt(e){let t=Ue(`blob ${e.length}\0`),a=new Uint8Array(t.length+e.length);return a.set(t,0),a.set(e,t.length),[...new Uint8Array(await crypto.subtle.digest("SHA-1",a))].map(i=>i.toString(16).padStart(2,"0")).join("")}function mt(e){let t=atob(String(e).replace(/\s+/g,"")),a=new Uint8Array(t.length);for(let s=0;s<t.length;s+=1)a[s]=t.charCodeAt(s);return new TextDecoder().decode(a)}function $t(){let e=new Uint8Array(4);return crypto.getRandomValues(e),[...e].map(t=>t.toString(16).padStart(2,"0")).join("")}function wt(e){return o(e,80).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40)||"item"}var J=class extends Error{constructor(t,a){super(a),this.status=t}};async function R(e,{method:t="GET",body:a}={}){let s={Accept:"application/vnd.github+json",Authorization:`Bearer ${S.token}`,"X-GitHub-Api-Version":"2022-11-28"};a&&(s["Content-Type"]="application/json");let i;try{i=await fetch(`${zt}${e}`,{method:t,headers:s,body:a?JSON.stringify(a):void 0,cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer"})}catch{throw new J(0,"Could not reach GitHub. Check your internet connection.")}if(!i.ok){let n="";try{n=(await i.json()).message||""}catch{}throw new J(i.status,n||`GitHub error ${i.status}`)}return i.status===204?null:i.json()}var D=()=>`/repos/${encodeURIComponent(S.owner)}/${encodeURIComponent(S.repo)}`,we=e=>e.split("/").map(encodeURIComponent).join("/");async function Qt(e){let t=await R(`${D()}/contents/${we(e)}?ref=${encodeURIComponent(S.branch)}`);if(!t||t.type!=="file")throw new J(404,`${e} was not found`);let a;if(t.content&&t.encoding==="base64")a=mt(t.content);else{let s=await R(`${D()}/git/blobs/${t.sha}`);a=mt(s.content)}return{text:a,sha:t.sha}}function _e(e){return e instanceof J?e.status===401?"GitHub rejected the token. It may be wrong or expired.":e.status===403?'This token is not allowed to change the repository. Give it "Contents: Read and write" permission for this repository.':e.status===404?"Repository, branch or file not found, or the token cannot access it. Check the username, repository and branch.":e.status===409||e.status===422?`GitHub refused the change: ${e.message}`:e.message:e&&e.message||"Something went wrong."}function ea(){let e=location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i),t=location.pathname.split("/").filter(Boolean),a=e?e[1]:"",s="";return e&&(s=t.length>=2?t[0]:`${a}.github.io`),{owner:a,repo:s}}function Ne(e){y("appView").hidden=!0,y("loginView").hidden=!1;let t={};try{t=JSON.parse(Ee.get("admin_repo")||"{}")||{}}catch{t={}}let a=ea();ke&&S&&(t={owner:S.owner,repo:S.repo,branch:S.branch}),y("ghOwner").value=t.owner||a.owner,y("ghRepo").value=t.repo||a.repo,y("ghBranch").value=t.branch||"main",y("ghToken").value="",z(e||"",e?"error":""),(y("ghOwner").value?y("ghToken"):y("ghOwner")).focus()}function z(e,t){let a=y("loginStatus");a.textContent=e,a.className=`status${t?` is-${t}`:""}`}async function xt(e,t){S=e;let a=await R(D());if(a.permissions&&a.permissions.push===!1)throw new J(403,"no push");let s=await Qt($e),i;try{i=JSON.parse(s.text)}catch{throw new Error("data/content.json is not valid JSON.")}if(!i||typeof i!="object")throw new Error("data/content.json has an unexpected format.");Ee.set("admin_repo",JSON.stringify({owner:e.owner,repo:e.repo,branch:e.branch}));try{t?sessionStorage.setItem("admin_session",JSON.stringify(e)):sessionStorage.removeItem("admin_session")}catch{}St(i,s.sha),ma()}function ta(e){S=null,$=null,x.clear();try{sessionStorage.removeItem("admin_session")}catch{}Ne(e)}function aa(e){let t=e&&typeof e=="object"?e:{},a=s=>s&&typeof s=="object"&&!Array.isArray(s)?s:{};return t.site=a(t.site),t.hero=a(t.hero),t.about=a(t.about),t.contact=a(t.contact),t.emailjs=a(t.emailjs),t.site.analytics=a(t.site.analytics),t.hero.stats=f(t.hero.stats),t.categories=f(t.categories).map(s=>({id:"",label:"",...a(s)})),t.projects=f(t.projects).map(s=>{let i=a(s);return{...i,tags:f(i.tags),images:f(i.images),beforeAfter:a(i.beforeAfter),models:f(i.models).map(n=>({...a(n),hotspots:f(a(n).hotspots)}))}}),t.viewer=a(t.viewer),t.viewer.models=f(t.viewer.models).map(s=>({...a(s)})),t.industries=f(t.industries),t.process=f(t.process),t.faq=f(t.faq),t.posts=f(t.posts).map(s=>a(s)),t.about.skills=f(t.about.skills),t.services=f(t.services).map(s=>({...a(s),deliverables:f(a(s).deliverables)})),t.testimonials=f(t.testimonials),t.social=f(t.social),t}function St(e,t){$=aa(e),Oe=JSON.stringify($),vt=JSON.parse(Oe),yt=t,x.clear()}function sa(e){let t=[];return String(e||"").replace(/!\[[^\]]*\]\(([^)\s]+)\)/g,(a,s)=>(t.push(s),a)),t}function ut(e){let t=new Set,a=s=>{let i=A(s,{allowHttps:!1});i&&t.add(i)};for(let s of f(e.projects))f(s.images).forEach(i=>{a(i),a(W(i))}),a(s.thumb),f(s.models).forEach(i=>a(i.file)),a(s.beforeAfter&&s.beforeAfter.before),a(s.beforeAfter&&s.beforeAfter.after);for(let s of f(e.posts))a(s.cover),a(s.coverThumb),sa(s.body).forEach(a);return a(e.hero&&e.hero.model),f(e.viewer&&e.viewer.models).forEach(s=>a(s.file)),a(e.site&&e.site.shareImage),t}function qe(){return!!$&&(JSON.stringify($)!==Oe||x.size>0)}function j(){y("dirtyPill").hidden=!qe()}window.addEventListener("beforeunload",e=>{qe()&&(e.preventDefault(),e.returnValue="")});function Me(e){if(x.has(e))return x.get(e).url;if(Fe.has(e))return Fe.get(e);let t=A(e,{allowHttps:!1});return t?`../${t}`:""}async function Ge(e,t,a){return new Promise(s=>e.toBlob(s,t,a))}async function pt(e,t){let a=Math.min(1,t/Math.max(e.width,e.height)),s=Math.max(1,Math.round(e.width*a)),i=Math.max(1,Math.round(e.height*a)),n=document.createElement("canvas");n.width=s,n.height=i;let m=n.getContext("2d");m.imageSmoothingQuality="high",m.drawImage(e,0,0,s,i);let r=await Ge(n,"image/webp",.86),c="webp";if((!r||r.type!=="image/webp")&&(r=await Ge(n,"image/jpeg",.88),c="jpg"),!r)throw new Error("This image could not be processed.");return{bytes:new Uint8Array(await r.arrayBuffer()),blob:r,ext:c}}async function kt(e){if(!/^image\/(png|jpeg|webp|gif|avif|bmp)$/.test(e.type))throw new Error(`${e.name}: please use a PNG, JPG, WEBP or GIF image.`);if(e.size>Jt)throw new Error(`${e.name} is larger than 25 MB.`);try{return await createImageBitmap(e)}catch{throw new Error(`${e.name} could not be read as an image.`)}}function X(e,t,a){let s=URL.createObjectURL(a);x.set(e,{bytes:t,url:s})}async function xe(e,t,{thumb:a=!0}={}){let s=await kt(e),i=await pt(s,2400),n=a?await pt(s,900):null;s.close();let r=`${`images/${wt(t)}-${$t()}`}.${i.ext}`;return X(r,i.bytes,i.blob),n&&X(W(r),n.bytes,n.blob),r}function ia(e,t){let a=new Uint8Array(22),s=new DataView(a.buffer);s.setUint16(0,0,!0),s.setUint16(2,1,!0),s.setUint16(4,1,!0),s.setUint8(6,t>=256?0:t),s.setUint8(7,t>=256?0:t),s.setUint8(8,0),s.setUint8(9,0),s.setUint16(10,1,!0),s.setUint16(12,32,!0),s.setUint32(14,e.length,!0),s.setUint32(18,22,!0);let i=new Uint8Array(22+e.length);return i.set(a,0),i.set(e,22),i}async function oa(e){let t=await kt(e),a=Math.min(t.width,t.height),s=(t.width-a)/2,i=(t.height-a)/2,n=async b=>{let w=document.createElement("canvas");w.width=b,w.height=b;let N=w.getContext("2d");N.imageSmoothingQuality="high",N.drawImage(t,s,i,a,a,0,0,b,b);let B=await Ge(w,"image/png");return{blob:B,bytes:new Uint8Array(await B.arrayBuffer())}},[m,r,c,d]=await Promise.all([n(512),n(192),n(180),n(48)]);t.close();for(let b of bt)x.delete(b);X("icon-512.png",m.bytes,m.blob),X("icon-192.png",r.bytes,r.blob),X("apple-touch-icon.png",c.bytes,c.blob);let g=ia(d.bytes,48);X("favicon.ico",g,new Blob([g],{type:"image/x-icon"})),$.site.logoVersion=Date.now()}async function re(e){let t=(e.name.toLowerCase().match(/\.([a-z0-9]+)$/)||[])[1]||"";if(t==="gltf")throw new Error("Please export the model as a single .glb file (a .gltf needs extra files).");if(!Xt.includes(t))throw new Error("Supported files: GLB, STL, OBJ, FBX, 3MF, PLY, STEP, IGES.");if(e.size>Wt)throw new Error(`${e.name} is larger than 50 MB. Please compress or simplify it first.`);let a=new Uint8Array(await e.arrayBuffer());if(t==="glb"&&String.fromCharCode(a[0],a[1],a[2],a[3])!=="glTF")throw new Error(`${e.name} is not a valid .glb model.`);let s=`models/${wt(e.name.replace(/\.[^.]+$/,""))}-${$t()}.${t}`;return X(s,a,new Blob([a],{type:"application/octet-stream"})),s}function na(e){let t=[],a=(c,d)=>{o(c).trim()||t.push(`${d} is required.`)};a(e.site.name,"General: Site name"),a(e.site.title,"General: Browser tab title"),e.site.url&&!/^https:\/\//i.test(String(e.site.url).trim())&&t.push("General: Website address must start with https://"),e.site.url&&!V(e.site.url)&&t.push("General: Website address is not a valid URL."),o(e.site.googleVerification).trim()&&!/^[A-Za-z0-9_-]{10,100}$/.test(o(e.site.googleVerification).trim())&&t.push("General: Google verification code should only be the code (letters, numbers, - and _), not the whole tag."),o(e.site.analytics.goatcounter).trim()&&!/^[a-z0-9-]{2,50}$/.test(o(e.site.analytics.goatcounter).trim())&&t.push('General: GoatCounter code should be only the name part, e.g. "axelnova" (lowercase letters, numbers, -).');let s=new Set;e.categories.forEach((c,d)=>{a(c.label,`Categories: Category ${d+1} name`);let g=o(c.id).trim()||te(c.label);s.has(g)&&t.push(`Categories: "${o(c.label)}" is used twice.`),s.add(g)});let i=new Set;e.projects.forEach((c,d)=>{let g=o(c.title).trim()||`Project ${d+1}`;a(c.title,`Projects: Project ${d+1} title`),!f(c.images).length&&!f(c.models).length&&t.push(`Projects: "${g}" needs at least one image or 3D model.`);let b=o(c.slug).trim();b&&!G.test(b)&&t.push(`Projects: "${g}" page address may only use lowercase letters, numbers and dashes.`),b&&i.has(b)&&t.push(`Projects: page address "${b}" is used by two projects.`),i.add(b),o(c.video).trim()&&!Pe(c.video)&&t.push(`Projects: "${g}" video must be a YouTube link.`);let w=c.beforeAfter||{};!!w.before!=!!w.after&&t.push(`Projects: "${g}" needs both a "before" and an "after" image, or neither.`),f(c.models).forEach((N,B)=>a(N.title,`Projects: "${g}" model ${B+1} name`))});let n=new Set;e.posts.forEach((c,d)=>{let g=o(c.title).trim()||`Post ${d+1}`;a(c.title,`Blog: Post ${d+1} title`);let b=o(c.slug).trim();b&&!G.test(b)&&t.push(`Blog: "${g}" page address may only use lowercase letters, numbers and dashes.`),b&&n.has(b)&&t.push(`Blog: page address "${b}" is used by two posts.`),n.add(b),c.date&&!/^\d{4}-\d{2}-\d{2}$/.test(c.date)&&t.push(`Blog: "${g}" date is not valid.`),o(c.body).trim()||t.push(`Blog: "${g}" needs some text.`)}),e.about.skills.forEach((c,d)=>{a(c.name,`About: Skill ${d+1} name`);let g=Number(c.level);(!Number.isFinite(g)||g<0||g>100)&&t.push(`About: Skill "${o(c.name)||d+1}" level must be 0\u2013100.`)}),e.services.forEach((c,d)=>a(c.title,`Services: Service ${d+1} title`)),e.viewer.models.forEach((c,d)=>a(c.title,`3D Viewer: model ${d+1} name`)),e.industries.forEach((c,d)=>a(c.title,`Industries: Item ${d+1} title`)),e.process.forEach((c,d)=>a(c.title,`Process: Step ${d+1} title`)),e.faq.forEach((c,d)=>{a(c.q,`FAQ: Question ${d+1}`),a(c.a,`FAQ: Answer ${d+1}`)}),e.testimonials.forEach((c,d)=>{a(c.quote,`Testimonials: Testimonial ${d+1} quote`),a(c.name,`Testimonials: Testimonial ${d+1} name`)}),e.contact.email&&!Q(e.contact.email)&&t.push("Contact: Email address is not valid."),e.contact.whatsapp&&ee(e.contact.whatsapp).length<8&&t.push("Contact: WhatsApp number should include the country code, e.g. 8801XXXXXXXXX."),e.social.forEach((c,d)=>{a(c.label,`Contact: Social link ${d+1} name`),V(c.url)||t.push(`Contact: Social link "${o(c.label)||d+1}" must be a full address starting with https://`)});let m=e.emailjs,r=[m.publicKey,m.serviceId,m.templateId].filter(c=>o(c).trim()).length;r>0&&r<3&&t.push("Email: fill in all three EmailJS values (Public key, Service ID and Template ID) or leave all empty.");for(let[c,d]of[["publicKey","Public key"],["serviceId","Service ID"],["templateId","Template ID"]])o(m[c]).trim()&&!/^[A-Za-z0-9_-]{3,100}$/.test(o(m[c]).trim())&&t.push(`Email: ${d} contains invalid characters.`);return t}function q(e,t="",a=6e3){let s=y("toast");s.textContent=e,s.className=`toast${t?` is-${t}`:""}`,s.hidden=!1,clearTimeout(q.timer),a&&(q.timer=setTimeout(()=>{s.hidden=!0},a))}function Ie(e,t){let a=e,s=2;for(;t.has(a);)a=`${e}-${s}`,s+=1;return t.add(a),a}function ra(e){let t=JSON.parse(JSON.stringify(e)),a=r=>{for(let[c,d]of Object.entries(r))typeof d=="string"?r[c]=c==="body"?d.replace(/\s+$/,""):d.trim():d&&typeof d=="object"&&a(d)};a(t),t.version=2,t.contact.whatsapp=ee(t.contact.whatsapp),t.about.skills.forEach(r=>{r.level=Math.round(Math.min(100,Math.max(0,Number(r.level)||0)))});let s=new Set;t.categories.forEach(r=>{r.id=Ie(G.test(r.id)?r.id:te(r.label)||"category",s)});let i=new Set(t.projects.map(r=>r.slug).filter(r=>G.test(r||""))),n=new Set;t.projects.forEach(r=>{r.tags=f(r.tags).map(c=>o(c).trim()).filter(Boolean),G.test(r.slug||"")||(r.slug=Ie(te(r.title),i)),n.add(r.slug),s.has(r.category)||(r.category=t.categories.length?t.categories[0].id:""),r.beforeAfter&&r.beforeAfter.before&&r.beforeAfter.after||(r.beforeAfter={}),r.models=f(r.models).filter(c=>c.file),delete r.id,delete r.details});let m=new Set(t.posts.map(r=>r.slug).filter(r=>G.test(r||"")));return t.posts.forEach(r=>{G.test(r.slug||"")||(r.slug=Ie(te(r.title),m)),r.date||(r.date=new Date().toISOString().slice(0,10))}),t.services.forEach(r=>{r.deliverables=f(r.deliverables).map(c=>o(c).trim()).filter(Boolean)}),t.viewer.models=f(t.viewer.models).filter(r=>r.file),t}async function la(){if(Be)return;let e=na($);if(e.length){gt(e),q("Please fix the highlighted problems before publishing.","error");return}gt([]),Be=!0;let t=y("publishBtn");t.disabled=!0,t.textContent="Publishing\u2026";try{let a=ra($),i=(await R(`${D()}/git/ref/heads/${we(S.branch)}`)).object.sha,n=await R(`${D()}/git/commits/${i}`),m=await R(`${D()}/git/trees/${n.tree.sha}?recursive=1`),r=f(m.tree).filter(v=>v.type==="blob"),c=new Set(r.map(v=>v.path)),d=r.find(v=>v.path===$e);if(!d||d.sha!==yt)throw new Error("The website content was changed somewhere else since you opened the admin panel. Copy any text you need, then reload this page.");let g=v=>c.has(v)||x.has(v);for(let v of a.projects){let E=v.images.length?W(v.images[0]):"";E&&g(E)?v.thumb=E:v.thumb&&c.has(v.thumb)||(v.thumb="")}for(let v of a.posts){let E=v.cover?W(v.cover):"";v.coverThumb=E&&g(E)?E:""}let b=ut(a),w=new Map;for(let[v,E]of x)(b.has(v)||bt.includes(v))&&w.set(v,E.bytes);w.set($e,Ue(`${JSON.stringify(a,null,2)}
`));let N=ct(a);for(let[v,E]of N)w.set(v,Ue(E));let B=r.map(v=>v.path).filter(v=>dt.test(v)&&!N.has(v));!N.has("sitemap.xml")&&c.has("sitemap.xml")&&B.push("sitemap.xml");let Y=[...ut(vt)].filter(v=>!b.has(v)&&c.has(v)).concat(B),F=[],H=new Map(r.map(v=>[v.path,v.sha]));for(let[v,E]of w){if(H.get(v)===await Zt(E))continue;let Nt=await R(`${D()}/git/blobs`,{method:"POST",body:{content:Yt(E),encoding:"base64"}});F.push({path:v,mode:"100644",type:"blob",sha:Nt.sha})}for(let v of Y)F.push({path:v,mode:"100644",type:"blob",sha:null});let T=await R(`${D()}/git/trees`,{method:"POST",body:{base_tree:n.tree.sha,tree:F}}),u=await R(`${D()}/git/commits`,{method:"POST",body:{message:`Update website content from admin panel (${new Date().toISOString().slice(0,16).replace("T"," ")} UTC)`,tree:T.sha,parents:[i]}});await R(`${D()}/git/refs/heads/${we(S.branch)}`,{method:"PATCH",body:{sha:u.sha,force:!1}});for(let[v,E]of x)Fe.set(v,E.url);let L=await R(`${D()}/contents/${we($e)}?ref=${encodeURIComponent(u.sha)}`);St(a,L.sha),j(),O(M),q("Published! Your website will update in about 1\u20132 minutes.","success",9e3)}catch(a){if(a instanceof J&&a.status===401){ke=!0,Ne("Your access token expired or was revoked. Enter a new token to continue. Your unpublished changes are kept.");return}q(_e(a),"error",0)}finally{Be=!1,t.disabled=!1,t.textContent="Publish changes"}}function He(e,t,a){let s=`f${Kt+=1}`;return t.id=s,l("div",{className:"field"},[l("label",{for:s,text:e}),t,a?l("p",{className:"hint",text:a}):null])}function p(e,t,a,s={}){let i=l(s.multiline?"textarea":"input",{className:"input",maxlength:String(s.max||300),spellcheck:s.spellcheck===!1?"false":"true"});return s.multiline||(i.type=s.type||"text"),s.type==="number"&&(i.min="0",i.max="100",i.step="1"),s.placeholder&&(i.placeholder=s.placeholder),i.value=e[t]===void 0||e[t]===null?"":String(e[t]),i.addEventListener("input",()=>{e[t]=s.type==="number"?i.value===""?"":Number(i.value):i.value,s.onInput&&s.onInput(i.value),j()}),He(a,i,s.hint)}function ht(e,t,a,s){let i=l("input",{className:"input",maxlength:"300"});return i.value=f(e[t]).join(", "),i.addEventListener("input",()=>{e[t]=i.value.split(",").map(n=>n.trim()).filter(Boolean).slice(0,12),j()}),He(a,i,s)}function _(e,t,a,s=!1){let i=l("input",{type:"file",accept:t});return i.multiple=s,i.setAttribute("aria-label",e),i.addEventListener("change",async()=>{let n=[...i.files];if(i.value="",!!n.length){try{q("Processing\u2026","",0),await a(n),q('Added. Click "Publish changes" to save it to the website.',"success")}catch(m){q(m.message||"That file could not be used.","error",0)}j(),O(M)}}),l("label",{className:"btn btn-ghost btn-small file-label"},[e,i])}function C({items:e,itemLabel:t,render:a,create:s,max:i=50,addLabel:n}){let m=l("div",{className:"group"});return e.forEach((r,c)=>{let d=b=>{let w=c+b;w<0||w>=e.length||([e[c],e[w]]=[e[w],e[c]],j(),O(M))},g=t(r,c);m.append(l("div",{className:"list-item"},[l("div",{className:"list-item-head"},[l("span",{className:"list-item-title",text:g}),l("div",{className:"list-item-actions"},[l("button",{className:"btn btn-ghost btn-icon",type:"button","aria-label":`Move ${g} up`,text:"\u2191",disabled:c===0,onclick:()=>d(-1)}),l("button",{className:"btn btn-ghost btn-icon",type:"button","aria-label":`Move ${g} down`,text:"\u2193",disabled:c===e.length-1,onclick:()=>d(1)}),l("button",{className:"btn btn-danger btn-icon",type:"button","aria-label":`Remove ${g}`,text:"\u2715",onclick:()=>{window.confirm(`Remove "${g}"?`)&&(e.splice(c,1),j(),O(M))}})])]),...a(r,c)]))}),e.length<i&&m.append(l("button",{className:"btn btn-ghost btn-small",type:"button",text:`+ ${n}`,onclick:()=>{e.push(s()),j(),O(M)}})),m}function Se(e,t,a,s,i){let n=l("select",{className:"input"},s.map(([m,r])=>l("option",{value:m,text:r})));return n.value=e[t]===void 0?s[0][0]:String(e[t]),n.value!==String(e[t])&&(e[t]=n.value),n.addEventListener("change",()=>{e[t]=n.value,j()}),He(a,n,i)}function Re(e,t,a,s,i={}){let n=e[t]?Me(e[t]):"",m=()=>{e[t]&&x.has(e[t])&&(x.delete(e[t]),x.delete(W(e[t])))};return l("div",{className:"group"},[l("p",{className:"field-label",text:a}),n?l("div",{className:"thumbs"},[l("div",{className:"thumb"},[l("img",{src:n,alt:a})])]):null,l("div",{className:"list-item-actions"},[_(n?"Replace image":"Upload image","image/*",async r=>{let c=await xe(r[0],i.name||a,{thumb:!!i.thumb});m(),e[t]=c}),n?l("button",{className:"btn btn-danger btn-small",type:"button",text:"Remove",onclick:()=>{m(),e[t]="",j(),O(M)}}):null]),s?l("p",{className:"hint",text:s}):null])}function K(e){return(String(e).toLowerCase().match(/\.([a-z0-9]+)$/)||[])[1]||""}async function ca(e){let t=l("dialog",{className:"hs-dialog","aria-label":"Hotspot editor"}),a=l("canvas",{className:"hs-canvas",role:"img","aria-label":"3D model preview"}),s=l("div",{className:"hotspot-layer"}),i=l("div",{className:"hs-list"}),n=l("p",{className:"hint",text:"Loading the model\u2026"}),m=l("div",{className:"hs-stage"},[a,s]),r=null,c=()=>{t.close()};t.append(l("div",{className:"hs-head"},[l("h3",{text:`Hotspots: ${o(e.title)||"model"}`}),l("button",{className:"btn btn-primary btn-small",type:"button",text:"Done",onclick:c})]),l("p",{className:"hint",text:"Click on the model to add a numbered hotspot. Visitors can click a number to read your note. Drag to rotate, scroll to zoom."}),m,n,i),t.addEventListener("close",()=>{r&&r.dispose(),t.remove(),j(),O(M)}),document.body.append(t),t.showModal();let d=()=>{r&&(r.setHotspots(e.hotspots,s,()=>{}),i.replaceChildren(...e.hotspots.map((g,b)=>l("div",{className:"list-item"},[l("div",{className:"list-item-head"},[l("span",{className:"list-item-title",text:`Hotspot ${b+1}`}),l("button",{className:"btn btn-danger btn-icon",type:"button",text:"\u2715","aria-label":`Remove hotspot ${b+1}`,onclick:()=>{e.hotspots.splice(b,1),j(),d()}})]),p(g,"label","Title",{max:60}),p(g,"text","Note",{multiline:!0,max:300})]))))};try{r=(await import("./chunks/viewer-LWGZ2PZL.js")).createViewer(a,{base:"../"});let b=e.file&&x.has(e.file)?x.get(e.file).url:`../${A(e.file)||""}`;await r.loadUrl(b,{format:K(e.file),unit:e.unit}),r.setAutoRotate(!1),n.textContent="",r.setPicking(({position:w,normal:N})=>{if(e.hotspots.length>=20){n.textContent="Up to 20 hotspots per model.";return}e.hotspots.push({label:`Detail ${e.hotspots.length+1}`,text:"",position:w,normal:N}),j(),d()}),d()}catch(g){n.textContent=g&&g.userMessage||"The model could not be shown."}}function da(e){return l("div",{className:"group"},[l("p",{className:"field-label",text:"3D models (visitors can rotate them on the project page)"}),C({items:e.models,max:e.models.length,addLabel:"",itemLabel:(t,a)=>o(t.title)||`Model ${a+1}`,create:()=>({}),render:t=>[l("p",{className:"hint",text:`File: ${o(t.file).split("/").pop()}`}),l("div",{className:"grid-2"},[p(t,"title","Name shown on the tab",{max:60}),Se(t,"unit","Units used in this file",De,"Used to show the real size in mm. STL/STEP are usually mm; GLB is usually metres.")]),l("div",{className:"list-item-actions"},[l("button",{className:"btn btn-ghost btn-small",type:"button",text:`Edit hotspots (${t.hotspots.length})`,onclick:()=>ca(t)}),_("Replace file",".glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs",async a=>{let s=t.file;t.file=await re(a[0]);let i=K(t.file);t.unit=i==="glb"?"m":i==="fbx"?"cm":"mm",s&&x.has(s)&&x.delete(s)})])]}),_("Add 3D model file",".glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs",async t=>{for(let a of t.slice(0,6)){let s=await re(a),i=K(s);e.models.push({title:a.name.replace(/\.[^.]+$/,"").slice(0,60),file:s,unit:i==="glb"?"m":i==="fbx"?"cm":"mm",hotspots:[]})}},!0),l("p",{className:"hint",text:"GLB, STL, OBJ, FBX, 3MF, PLY, STEP or IGES, up to 50 MB each. For Android AR use an uncompressed .glb (no Draco/Meshopt). Everything on the website is public, so never upload final production files you want to keep private."})])}var Te=[{id:"general",label:"General & SEO",intro:"Site name, logo, and how the site appears in Google and when shared on Facebook or WhatsApp.",render:()=>{let e=$.site,t=Number(e.logoVersion)>0,a=x.has("icon-192.png")?x.get("icon-192.png").url:t?`../icon-192.png?v=${Number(e.logoVersion)}`:"../favicon.svg",s=e.shareImage?Me(e.shareImage):"";return[l("div",{className:"grid-3"},[p(e,"name","Site name",{max:60}),p(e,"logoAccent","Logo text (green part)",{max:20}),p(e,"logoRest","Logo text (white part)",{max:40})]),l("div",{className:"group"},[l("p",{className:"field-label",text:"Logo / browser tab icon"}),l("div",{className:"logo-preview"},[l("img",{src:a,alt:"Current logo"}),l("div",{},[_("Upload new logo","image/png,image/jpeg,image/webp",i=>oa(i[0])),l("p",{className:"hint",text:"Use a square PNG, at least 512 \xD7 512 px. It is used as the browser tab icon, phone home-screen icon and the logo in the menu bar."})])])]),p(e,"title","Browser tab title",{max:120,hint:"Shown in the browser tab and as the Google result title."}),p(e,"description","Description",{multiline:!0,max:300,hint:"One or two sentences for Google and link previews."}),p(e,"url","Website address",{max:200,spellcheck:!1,placeholder:"https://username.github.io/repository/"}),l("div",{className:"group"},[l("p",{className:"field-label",text:"Share image (shown when the link is shared)"}),s?l("div",{className:"thumbs"},[l("div",{className:"thumb"},[l("img",{src:s,alt:"Share image"})])]):null,_("Upload share image","image/*",async i=>{e.shareImage=await xe(i[0],"share")})]),p(e,"footerText","Footer text",{max:120}),l("h3",{className:"group-title",text:"Google & visitor statistics"}),p(e,"googleVerification","Google Search Console verification code",{max:100,spellcheck:!1,hint:'Optional. In Search Console choose "HTML tag" and paste only the content="\u2026" value here.'}),p(e.analytics,"goatcounter","GoatCounter site code",{max:50,spellcheck:!1,hint:"Optional. Free, cookie-free visitor statistics. Create a site at goatcounter.com and enter only the name, e.g. axelnova."})]}},{id:"hero",label:"Hero (top)",intro:"The first screen visitors see.",render:()=>{let e=$.hero;return[p(e,"badge","Small badge text",{max:60}),l("div",{className:"grid-3"},[p(e,"line1","Heading line 1",{max:30}),p(e,"highlight","Heading line 2 (green)",{max:30}),p(e,"line3","Heading line 3",{max:30})]),p(e,"subtitle","Subtitle",{multiline:!0,max:300}),l("div",{className:"grid-2"},[p(e,"primaryButton","Main button text",{max:30}),p(e,"secondaryButton","Second button text",{max:30})]),l("h3",{className:"group-title",text:"Rotating 3D model in the hero"}),l("p",{className:"hint",text:e.model?`Model: ${e.model.split("/").pop()}`:"No model: an animated shape is shown instead."}),l("div",{className:"list-item-actions"},[_(e.model?"Replace model":"Upload model",".glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs",async t=>{let a=e.model;e.model=await re(t[0]),e.modelUnit=K(e.model)==="glb"?"m":K(e.model)==="fbx"?"cm":"mm",a&&x.has(a)&&x.delete(a)}),e.model?l("button",{className:"btn btn-danger btn-small",type:"button",text:"Remove model",onclick:()=>{x.has(e.model)&&x.delete(e.model),e.model="",j(),O(M)}}):null]),e.model?Se(e,"modelUnit","Units used in this file",De):null,l("p",{className:"hint",text:"Keep it small (under 5 MB) so the home page stays fast. Phones and slow connections skip loading it automatically."}),l("h3",{className:"group-title",text:"Numbers"}),C({items:e.stats,max:6,addLabel:"Add number",itemLabel:(t,a)=>`${o(t.value)||"?"} ${o(t.label)||`Number ${a+1}`}`,create:()=>({value:"",label:""}),render:t=>[l("div",{className:"grid-2"},[p(t,"value","Value (e.g. 12+)",{max:10}),p(t,"label","Label (e.g. Years)",{max:30})])]})]}},{id:"categories",label:"Categories",intro:"Groups used for the filter buttons above your projects (e.g. 3D Print, CNC & Molds).",render:()=>[C({items:$.categories,max:12,addLabel:"Add category",itemLabel:(e,t)=>o(e.label)||`Category ${t+1}`,create:()=>({id:"",label:""}),render:e=>[p(e,"label","Name",{max:40})]})]},{id:"projects",label:"Projects",intro:"Each project gets its own page with the 3D viewer, story, before/after slider and gallery. The first image is the card cover.",render:()=>[C({items:$.projects,max:60,addLabel:"Add project",itemLabel:(e,t)=>o(e.title)||`Project ${t+1}`,create:()=>({slug:"",title:"",category:$.categories[0]?$.categories[0].id:"",summary:"",client:"",year:String(new Date().getFullYear()),tags:[],images:[],thumb:"",challenge:"",solution:"",result:"",beforeAfter:{},models:[],video:""}),render:e=>{let t=f(e.images),a=e.beforeAfter;return[p(e,"title","Title",{max:80}),l("div",{className:"grid-2"},[Se(e,"category","Category",$.categories.length?$.categories.map(s=>[s.id||te(s.label),s.label||"(unnamed)"]):[["","No categories yet"]]),p(e,"slug","Page address",{max:60,spellcheck:!1,placeholder:"leave empty to create automatically",hint:"Becomes \u2026/projects/<this>/ . Lowercase letters, numbers and dashes."})]),p(e,"summary","Short summary (card and Google)",{max:160}),l("div",{className:"grid-2"},[p(e,"client","Client (optional)",{max:80}),p(e,"year","Year",{max:10})]),ht(e,"tags","Tools / tags","Separate with commas, e.g. Blender, ZBrush, CNC"),p(e,"challenge","The challenge",{multiline:!0,max:1500}),p(e,"solution","The solution",{multiline:!0,max:1500}),p(e,"result","The result",{multiline:!0,max:1500}),l("p",{className:"field-label",text:"Images"}),l("div",{className:"thumbs"},t.map((s,i)=>l("div",{className:"thumb"},[i===0?l("span",{className:"thumb-badge",text:"Cover"}):null,l("img",{src:Me(s),alt:`Image ${i+1}`}),l("div",{className:"thumb-actions"},[l("button",{className:"btn btn-ghost btn-icon",type:"button",text:"\u2190","aria-label":`Move image ${i+1} left`,disabled:i===0,onclick:()=>{[t[i-1],t[i]]=[t[i],t[i-1]],j(),O(M)}}),l("button",{className:"btn btn-danger btn-icon",type:"button",text:"\u2715","aria-label":`Remove image ${i+1}`,onclick:()=>{t.splice(i,1),x.has(s)&&(x.delete(s),x.delete(W(s))),j(),O(M)}})])]))),_("Add images","image/*",async s=>{for(let i of s.slice(0,12))t.push(await xe(i,e.title||"project"))},!0),da(e),l("h3",{className:"group-title",text:"Before / after slider (optional)"}),p(a,"title","Heading",{max:60,placeholder:"Clay model vs final render"}),l("div",{className:"grid-2"},[p(a,"beforeLabel","Left label",{max:30,placeholder:"Before"}),p(a,"afterLabel","Right label",{max:30,placeholder:"After"})]),l("div",{className:"grid-2"},[Re(a,"before","Before image","Use the same size and angle for both images.",{name:"before"}),Re(a,"after","After image","",{name:"after"})]),p(e,"video","YouTube video link (optional)",{max:200,spellcheck:!1,placeholder:"https://www.youtube.com/watch?v=\u2026",hint:"Loads only when a visitor clicks play."})]}})]},{id:"viewer",label:"3D Viewer",intro:'The "3D Viewer" section on the home page. Visitors can open their own files there, and the sample models below appear as "Or try a sample" buttons.',render:()=>{let e=$.viewer;return[p(e,"title","Section heading",{max:60,placeholder:"3D Viewer"}),p(e,"intro","Short text under the heading",{multiline:!0,max:300}),l("h3",{className:"group-title",text:"Sample models"}),C({items:e.models,max:e.models.length,addLabel:"",itemLabel:(t,a)=>o(t.title)||`Model ${a+1}`,create:()=>({}),render:t=>[l("p",{className:"hint",text:`File: ${o(t.file).split("/").pop()}`}),l("div",{className:"grid-2"},[p(t,"title","Button name",{max:60}),Se(t,"unit","Units used in this file",De)]),_("Replace file",".glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs",async a=>{let s=t.file;t.file=await re(a[0]);let i=K(t.file);t.unit=i==="glb"?"m":i==="fbx"?"cm":"mm",s&&x.has(s)&&x.delete(s)})]}),_("Add sample model",".glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs",async t=>{for(let a of t.slice(0,6)){if(e.models.length>=8)break;let s=await re(a),i=K(s);e.models.push({title:a.name.replace(/\.[^.]+$/,"").slice(0,60),file:s,unit:i==="glb"?"m":i==="fbx"?"cm":"mm"})}},!0),l("p",{className:"hint",text:'Up to 8 models. Remove all to show only the "open your file" box. Everything on the website is public.'})]}},{id:"industries",label:"Who I Work With",intro:"Client types shown on the home page, so visitors quickly see you work with people like them.",render:()=>[C({items:$.industries,max:12,addLabel:"Add client type",itemLabel:(e,t)=>o(e.title)||`Client type ${t+1}`,create:()=>({icon:"\u25C8",title:"",text:""}),render:e=>[l("div",{className:"grid-2"},[p(e,"title","Title",{max:60}),p(e,"icon","Icon (emoji or symbol)",{max:4})]),p(e,"text","Description",{multiline:!0,max:300})]})]},{id:"process",label:"Process",intro:"The steps from first message to delivered files.",render:()=>[C({items:$.process,max:8,addLabel:"Add step",itemLabel:(e,t)=>`${t+1}. ${o(e.title)||"Step"}`,create:()=>({title:"",text:""}),render:e=>[p(e,"title","Title",{max:60}),p(e,"text","Description",{multiline:!0,max:300})]})]},{id:"faq",label:"FAQ",intro:"Answers to questions clients ask before hiring you. Remove all to hide the section.",render:()=>[C({items:$.faq,max:30,addLabel:"Add question",itemLabel:(e,t)=>o(e.q)||`Question ${t+1}`,create:()=>({q:"",a:""}),render:e=>[p(e,"q","Question",{max:200}),p(e,"a","Answer",{multiline:!0,max:1500})]})]},{id:"blog",label:"Blog",intro:'Helpful articles bring clients from Google. Formatting: ## Heading, ### Subheading, - bullet, 1. number, **bold**, [text](https://link), and use "Insert image" for pictures.',render:()=>[C({items:$.posts,max:100,addLabel:"Add article",itemLabel:(e,t)=>o(e.title)||`Article ${t+1}`,create:()=>({slug:"",title:"",date:new Date().toISOString().slice(0,10),excerpt:"",cover:"",coverThumb:"",body:""}),render:e=>[p(e,"title","Title",{max:120}),l("div",{className:"grid-2"},[p(e,"date","Date",{type:"date",max:10}),p(e,"slug","Page address",{max:60,spellcheck:!1,placeholder:"leave empty to create automatically"})]),p(e,"excerpt","Short summary (list and Google)",{multiline:!0,max:300}),Re(e,"cover","Cover image","",{name:"cover",thumb:!0}),p(e,"body","Article text",{multiline:!0,max:3e4}),_("Insert image into text","image/*",async t=>{let a=await xe(t[0],"blog",{thumb:!1});e.body=`${o(e.body).replace(/\s+$/,"")}

![Describe the image](${a})
`})]})]},{id:"about",label:"About & Skills",intro:"Your introduction and software skills.",render:()=>{let e=$.about;return[l("div",{className:"grid-2"},[p(e,"firstName","First name",{max:40}),p(e,"lastName","Last name (green)",{max:40})]),p(e,"bio","Bio",{multiline:!0,max:1e3}),p(e,"location","Location",{max:80}),p(e,"skillsTitle","Skills heading",{max:60}),C({items:e.skills,max:20,addLabel:"Add skill",itemLabel:(t,a)=>o(t.name)||`Skill ${a+1}`,create:()=>({name:"",level:80}),render:t=>[l("div",{className:"grid-2"},[p(t,"name","Software",{max:40}),p(t,"level","Level (0\u2013100)",{type:"number",max:3})])]})]}},{id:"services",label:"Services",intro:"What you offer.",render:()=>[C({items:$.services,max:12,addLabel:"Add service",itemLabel:(e,t)=>o(e.title)||`Service ${t+1}`,create:()=>({icon:"\u25C8",title:"",text:"",deliverables:[]}),render:e=>[l("div",{className:"grid-2"},[p(e,"title","Title",{max:60}),p(e,"icon","Icon symbol",{max:4,hint:"One symbol, e.g. \u25C8 \u25C9 \u25CD \u25C7 \u2605"})]),p(e,"text","Description",{multiline:!0,max:400}),ht(e,"deliverables","What the client receives (optional)","Separate with commas, e.g. STL, 3MF, OBJ")]})]},{id:"testimonials",label:"Testimonials",intro:"Only publish real reviews from real clients. Remove all of them to hide this section.",render:()=>[C({items:$.testimonials,max:12,addLabel:"Add testimonial",itemLabel:(e,t)=>o(e.name)||`Testimonial ${t+1}`,create:()=>({quote:"",name:"",role:""}),render:e=>[p(e,"quote","Quote",{multiline:!0,max:600}),l("div",{className:"grid-2"},[p(e,"name","Name",{max:60}),p(e,"role","Role and company",{max:100})])]})]},{id:"contact",label:"Contact & Social",intro:"Contact details and social media links.",render:()=>{let e=$.contact;return[l("div",{className:"grid-3"},[p(e,"heading1","Heading line 1",{max:30}),p(e,"heading2","Heading line 2 (green)",{max:30}),p(e,"heading3","Heading line 3",{max:30})]),p(e,"intro","Short intro above the form",{multiline:!0,max:400}),l("div",{className:"grid-2"},[p(e,"email","Email address",{type:"email",max:254,spellcheck:!1}),p(e,"location","Location",{max:80})]),p(e,"whatsapp","WhatsApp number",{max:20,spellcheck:!1,hint:"With country code, digits only, e.g. 8801XXXXXXXXX. Leave empty to hide."}),l("h3",{className:"group-title",text:"Social links"}),C({items:$.social,max:12,addLabel:"Add link",itemLabel:(t,a)=>o(t.label)||`Link ${a+1}`,create:()=>({label:"",url:"https://"}),render:t=>[l("div",{className:"grid-2"},[p(t,"label","Name",{max:30}),p(t,"url","Full address",{max:300,spellcheck:!1,placeholder:"https://"})])]})]}},{id:"email",label:"Email (EmailJS)",intro:"Messages from the contact form are delivered to your inbox through EmailJS.",render:()=>{let e=$.emailjs,t=l("p",{className:"status",role:"status","aria-live":"polite"}),a=l("button",{className:"btn btn-ghost btn-small",type:"button",text:"Send a test email",onclick:async()=>{let s=o(e.publicKey).trim(),i=o(e.serviceId).trim(),n=o(e.templateId).trim();if(!s||!i||!n){t.textContent="Fill in all three values first.",t.className="status is-error";return}a.disabled=!0,t.textContent="Sending test\u2026",t.className="status";try{let m=Q($.contact.email)?$.contact.email:"admin@example.com";await Qe.send(i,n,{name:"Admin panel test",from_name:"Admin panel test",email:m,from_email:m,reply_to:m,title:"Test message",subject:"Test message",project_type:"Test",budget:"-",deadline:"-",reference:"-",page:"/admin/",message:"This is a test message from your website admin panel. If you received it, the contact form works.",time:new Date().toLocaleString("en-GB")},{publicKey:s}),t.textContent="Test email sent! Check your inbox (and spam folder). Remember to publish your changes.",t.className="status is-success"}catch(m){let r=m&&(m.text||m.message)||"Unknown error";t.textContent=`EmailJS returned an error: ${r}. Check the three values and your EmailJS settings.`,t.className="status is-error"}finally{a.disabled=!1}}});return[l("div",{className:"notice notice-info"},[l("strong",{text:"Setup (one time):"}),l("ol",{},[l("li",{text:"Create a free account at emailjs.com and add an Email Service (e.g. Gmail). Copy its Service ID."}),l("li",{text:'Create an Email Template. Use {{name}}, {{email}}, {{title}}, {{project_type}}, {{budget}}, {{deadline}}, {{reference}}, {{message}} and {{time}} in it, and set "Reply To" to {{email}}. Copy its Template ID.'}),l("li",{text:"Open Account \u2192 General and copy your Public Key."}),l("li",{text:"Open Account \u2192 Security and add your website domain to the allowed list, so nobody else can use your keys."})])]),p(e,"publicKey","Public key",{max:100,spellcheck:!1}),l("div",{className:"grid-2"},[p(e,"serviceId","Service ID",{max:100,spellcheck:!1,placeholder:"service_xxxxxxx"}),p(e,"templateId","Template ID",{max:100,spellcheck:!1,placeholder:"template_xxxxxxx"})]),l("p",{className:"hint",text:"These three values are public by design (EmailJS is made for websites). Never paste your EmailJS Private Key here."}),a,t]}}],ft=["general","hero","categories","projects","viewer","industries","services","process","blog","faq","about","testimonials","contact","email"];Te.sort((e,t)=>ft.indexOf(e.id)-ft.indexOf(t.id));function gt(e){let t=document.getElementById("errorBox");if(t&&t.remove(),!e.length)return;let a=l("div",{className:"notice notice-error",id:"errorBox",role:"alert"},[l("strong",{text:"Please fix these before publishing:"}),l("ul",{},e.map(s=>l("li",{text:`\u2022 ${s}`})))]);y("editor").prepend(a),a.scrollIntoView({block:"start"})}function O(e){let t=Te.find(i=>i.id===e)||Te[0];M=t.id;let a=y("editor"),s=window.scrollY;a.replaceChildren(l("h2",{text:t.label}),l("p",{className:"section-intro",text:t.intro}),...t.render().filter(Boolean)),document.querySelectorAll("#sectionNav button").forEach(i=>{i.dataset.id===t.id?i.setAttribute("aria-current","page"):i.removeAttribute("aria-current")}),window.scrollTo(0,s)}function ma(){y("loginView").hidden=!0,y("appView").hidden=!1,y("sectionNav").replaceChildren(...Te.map(e=>l("li",{},[l("button",{type:"button",text:e.label,dataset:{id:e.id},onclick:()=>{O(e.id),window.scrollTo(0,0),y("editor").focus()}})]))),O("general"),j()}y("loginForm").addEventListener("submit",async e=>{e.preventDefault();let t={owner:y("ghOwner").value.trim(),repo:y("ghRepo").value.trim(),branch:y("ghBranch").value.trim()||"main",token:y("ghToken").value.trim()};if(!/^[A-Za-z0-9-]{1,39}$/.test(t.owner)){z("Enter a valid GitHub username.","error");return}if(!/^[A-Za-z0-9._-]{1,100}$/.test(t.repo)||t.repo.includes("..")){z("Enter a valid repository name.","error");return}if(!/^[A-Za-z0-9._\-/]{1,200}$/.test(t.branch)||t.branch.includes("..")){z("Enter a valid branch name.","error");return}if(!/^[A-Za-z0-9_]{20,255}$/.test(t.token)){z("Enter your GitHub access token.","error");return}let a=y("loginBtn");a.disabled=!0,z("Signing in\u2026");try{if(ke&&$){if(!S||t.owner!==S.owner||t.repo!==S.repo||t.branch!==S.branch){z(`To keep your unpublished changes, sign in to ${S.owner}/${S.repo} (${S.branch}) again.`,"error");return}S=t,await R(D());try{y("ghRemember").checked&&sessionStorage.setItem("admin_session",JSON.stringify(t))}catch{}ke=!1,y("loginView").hidden=!0,y("appView").hidden=!1,q("Signed in again. You can publish now.","success")}else await xt(t,y("ghRemember").checked);y("ghToken").value=""}catch(s){S=null,z(_e(s),"error")}finally{a.disabled=!1}});y("publishBtn").addEventListener("click",la);y("logoutBtn").addEventListener("click",()=>{qe()&&!window.confirm("You have unpublished changes. Sign out anyway?")||(x.clear(),$=null,ta())});(async()=>{let e=null;try{e=JSON.parse(sessionStorage.getItem("admin_session")||"null")}catch{e=null}if(e&&e.token)try{await xt(e,!0);return}catch(t){S=null,Ne(_e(t));return}Ne()})();
