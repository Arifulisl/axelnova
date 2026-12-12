import{a as ne}from"./chunks/chunk-XBJOCR7N.js";var B=class{constructor(t=0,a="Network Error"){this.status=t,this.text=a}};var qe=()=>{if(!(typeof localStorage>"u"))return{get:e=>Promise.resolve(localStorage.getItem(e)),set:(e,t)=>Promise.resolve(localStorage.setItem(e,t)),remove:e=>Promise.resolve(localStorage.removeItem(e))}};var k={origin:"https://api.emailjs.com",blockHeadless:!1,storageProvider:qe()};var Y=e=>e?typeof e=="string"?{publicKey:e}:e.toString()==="[object Object]"?e:{}:{};var He=(e,t="https://api.emailjs.com")=>{if(!e)return;let a=Y(e);k.publicKey=a.publicKey,k.blockHeadless=a.blockHeadless,k.storageProvider=a.storageProvider,k.blockList=a.blockList,k.limitRate=a.limitRate,k.origin=a.origin||t};var re=async(e,t,a={})=>{let s=await fetch(k.origin+e,{method:"POST",headers:a,body:t}),i=await s.text(),o=new B(s.status,i);if(s.ok)return o;throw o};var le=(e,t,a)=>{if(!e||typeof e!="string")throw"The public key is required. Visit https://dashboard.emailjs.com/admin/account";if(!t||typeof t!="string")throw"The service ID is required. Visit https://dashboard.emailjs.com/admin";if(!a||typeof a!="string")throw"The template ID is required. Visit https://dashboard.emailjs.com/admin/templates"};var Ve=e=>{if(e&&e.toString()!=="[object Object]")throw"The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/"};var ce=e=>e.webdriver||!e.languages||e.languages.length===0;var de=()=>new B(451,"Unavailable For Headless Browser");var ze=(e,t)=>{if(!Array.isArray(e))throw"The BlockList list has to be an array";if(typeof t!="string")throw"The BlockList watchVariable has to be a string"};var Tt=e=>!e.list?.length||!e.watchVariable,Et=(e,t)=>e instanceof FormData?e.get(t):e[t],me=(e,t)=>{if(Tt(e))return!1;ze(e.list,e.watchVariable);let a=Et(t,e.watchVariable);return typeof a!="string"?!1:e.list.includes(a)};var ue=()=>new B(403,"Forbidden");var Je=(e,t)=>{if(typeof e!="number"||e<0)throw"The LimitRate throttle has to be a positive number";if(t&&typeof t!="string")throw"The LimitRate ID has to be a non-empty string"};var At=async(e,t,a)=>{let s=Number(await a.get(e)||0);return t-Date.now()+s},pe=async(e,t,a)=>{if(!t.throttle||!a)return!1;Je(t.throttle,t.id);let s=t.id||e;return await At(s,t.throttle,a)>0?!0:(await a.set(s,Date.now().toString()),!1)};var he=()=>new B(429,"Too Many Requests");var We=async(e,t,a,s)=>{let i=Y(s),o=i.publicKey||k.publicKey,d=i.blockHeadless||k.blockHeadless,r=i.storageProvider||k.storageProvider,l={...k.blockList,...i.blockList},u={...k.limitRate,...i.limitRate};return d&&ce(navigator)?Promise.reject(de()):(le(o,e,t),Ve(a),a&&me(l,a)?Promise.reject(ue()):await pe(location.pathname,u,r)?Promise.reject(he()):re("/api/v1.0/email/send",JSON.stringify({lib_version:"5.0.3",user_id:o,service_id:e,template_id:t,template_params:a}),{"Content-type":"application/json"}))};var Xe=e=>{if(!e||e.nodeName!=="FORM")throw"The 3rd parameter is expected to be the HTML form element or the style selector of the form"};var jt=e=>typeof e=="string"?document.querySelector(e):e,Ke=async(e,t,a,s)=>{let i=Y(s),o=i.publicKey||k.publicKey,d=i.blockHeadless||k.blockHeadless,r=k.storageProvider||i.storageProvider,l={...k.blockList,...i.blockList},u={...k.limitRate,...i.limitRate};if(d&&ce(navigator))return Promise.reject(de());let f=jt(a);le(o,e,t),Xe(f);let b=new FormData(f);return me(l,b)?Promise.reject(ue()):await pe(location.pathname,u,r)?Promise.reject(he()):(b.append("lib_version","5.0.3"),b.append("service_id",e),b.append("template_id",t),b.append("user_id",o),re("/api/v1.0/email/send-form",b))};var Ye={init:He,send:We,sendForm:Ke,EmailJSResponseStatus:B};var Lt=/^[A-Za-z0-9.!#$'*+/^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;function Z(e){let t=String(e||"").trim();return t.length<=254&&Lt.test(t)}var Pt=/^(images|models)\/[A-Za-z0-9][A-Za-z0-9._\-/]*$/;function j(e,{allowHttps:t=!1}={}){let a=String(e||"").trim();if(!a)return null;if(Pt.test(a)&&!a.includes("..")&&!a.includes("//"))return a;if(t)try{let s=new URL(a);if(s.protocol==="https:")return s.href}catch{}return null}function H(e){let t=String(e||"").trim();if(!t)return null;try{let a=new URL(t);if(a.protocol==="https:"||a.protocol==="http:")return a.href}catch{}return null}function Q(e){return String(e||"").replace(/\D+/g,"").slice(0,20)}function n(e,t=5e3){return e==null?"":String(e).slice(0,t)}function g(e){return Array.isArray(e)?e:[]}function Ze(e,t,a,s){let i=Number(e);return Number.isFinite(i)?Math.min(a,Math.max(t,i)):s}function c(e,t={},a=[]){let s=document.createElement(e);for(let[i,o]of Object.entries(t))o==null||o===!1||(i==="className"?s.className=o:i==="text"?s.textContent=o:i==="dataset"?Object.assign(s.dataset,o):i.startsWith("on")&&typeof o=="function"?s.addEventListener(i.slice(2),o):i in s&&typeof o!="string"?s[i]=o:s.setAttribute(i,o===!0?"":String(o)));for(let i of[].concat(a))i==null||i===!1||s.append(i instanceof Node?i:document.createTextNode(String(i)));return s}var Ne={get(e){try{return window.localStorage.getItem(e)}catch{return null}},set(e,t){try{window.localStorage.setItem(e,t)}catch{}}};var Te={main:"assets/js/main.js?v=44a05cb789",css:"assets/css/site.css?v=e00d23cfbb"};var fe=class{constructor(t){this.s=t}toString(){return this.s}},Ae=e=>new fe(String(e)),Ct={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},M=e=>String(e??"").replace(/[&<>"']/g,t=>Ct[t]);function at(e){return e==null||e===!1?"":e instanceof fe?e.s:Array.isArray(e)?e.map(at).join(""):M(e)}function h(e,...t){let a="";return e.forEach((s,i)=>{a+=s,i<t.length&&(a+=at(t[i]))}),Ae(a)}var st=e=>Ae(JSON.stringify(e).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")),G=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;function ee(e){return n(e,120).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)||"item"}var J=e=>String(e||"").replace(/\.(webp|jpg)$/i,"-thumb.$1"),Bt=/\.(glb|gltf|stl|obj|fbx|3mf|ply|step|stp|iges|igs)$/i;function je(e){let a=String(e||"").trim().match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/);return a?a[1]:""}function It(e,t){let a=j(t);return a?e+a:""}function ge(e,t){let a=j(t&&t.file);if(!a||!Bt.test(a))return null;let s=["mm","cm","m","in"].includes(t.unit)?t.unit:"";return{title:n(t.title,80)||a.split("/").pop(),url:e+a,file:a,unit:s,hotspots:g(t.hotspots).slice(0,20).map(i=>({label:n(i&&i.label,80),text:n(i&&i.text,300),position:g(i&&i.position).slice(0,3).map(Number),normal:g(i&&i.normal).slice(0,3).map(Number)})).filter(i=>i.position.length===3&&i.position.every(Number.isFinite))}}function be(e){let t=H(e.site&&e.site.url);return t&&/^https:/i.test(t)?t.endsWith("/")?t:`${t}/`:""}function Rt(e){let t=be(e);if(!t)return"/";try{return new URL(t).pathname}catch{return"/"}}function it(e){let t=String(e||"").match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!t)return"";let a=["January","February","March","April","May","June","July","August","September","October","November","December"];return`${Number(t[3])} ${a[Number(t[2])-1]||""} ${t[1]}`}function te(e){return g(e.posts).filter(t=>t&&G.test(t.slug||"")&&n(t.title)).slice().sort((t,a)=>String(a.date||"").localeCompare(String(t.date||"")))}function Le(e){return g(e.projects).filter(t=>t&&G.test(t.slug||"")&&n(t.title))}function Ee(e,t){let a=[],s=/\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g,i=0,o,d=String(e);for(;o=s.exec(d);){if(a.push(M(d.slice(i,o.index))),o[1])a.push(`<strong>${M(o[1])}</strong>`);else if(o[2])a.push(`<em>${M(o[2])}</em>`);else{let r=H(o[4])||(o[4].startsWith("#")?o[4]:"");a.push(r?`<a href="${M(r)}"${r.startsWith("http")?' target="_blank" rel="noopener noreferrer"':""}>${M(o[3])}</a>`:M(o[3]))}i=s.lastIndex}return a.push(M(d.slice(i))),a.join("")}function Dt(e,t){let a=String(e||"").replace(/\r/g,"").split(`
`),s=[],i=[],o=null,d=()=>{i.length&&(s.push(`<p>${Ee(i.join(" "),t)}</p>`),i=[])},r=()=>{o&&(s.push(`<${o.tag}>${o.items.map(l=>`<li>${Ee(l,t)}</li>`).join("")}</${o.tag}>`),o=null)};for(let l of a){let u=l.trim(),f;if(!u){d(),r();continue}if(f=u.match(/^(#{2,3})\s+(.+)$/)){d(),r(),s.push(`<h${f[1].length}>${Ee(f[2],t)}</h${f[1].length}>`);continue}if(f=u.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/)){d(),r();let b=It(t,f[2]);b&&s.push(`<figure><img src="${M(b)}" alt="${M(f[1])}" loading="lazy" decoding="async"></figure>`);continue}if(f=u.match(/^[-*]\s+(.+)$/)){d(),(!o||o.tag!=="ul")&&(r(),o={tag:"ul",items:[]}),o.items.push(f[1]);continue}if(f=u.match(/^\d+[.)]\s+(.+)$/)){d(),(!o||o.tag!=="ol")&&(r(),o={tag:"ol",items:[]}),o.items.push(f[1]);continue}r(),i.push(u)}return d(),r(),Ae(s.join(`
`))}var Ot="default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self'; font-src 'self'; img-src 'self' data: blob: https://i.ytimg.com https://*.goatcounter.com; media-src 'self' blob:; connect-src 'self' blob: data: https://api.emailjs.com; frame-src 'self' https://www.youtube-nocookie.com; worker-src 'self' blob:; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests",Qe,et;function ae(e,{root:t,title:a,description:s,path:i,image:o,type:d="website",jsonLd:r}){let l=e.site||{},u=be(e),f=u?u+(i||""):"",b=o&&u?u+o:"",w=Math.floor(Number(l.logoVersion))>0?`?v=${Math.floor(Number(l.logoVersion))}`:"",N=/^[A-Za-z0-9_-]{10,100}$/.test(n(l.googleVerification))?l.googleVerification:"";return h(et||(et=ne([`<!DOCTYPE html>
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
`,"</head>"])),Ot,a,s,f?h`<link rel="canonical" href="${f}">\n`:"",d,n(l.name,100),a,s,f?h`<meta property="og:url" content="${f}">\n`:"",b?h`<meta property="og:image" content="${b}">\n`:"",N?h`<meta name="google-site-verification" content="${N}">\n`:"",t,w,w?h`<link rel="icon" href="${t}icon-192.png${w}" type="image/png" sizes="192x192">`:h`<link rel="icon" href="${t}favicon.svg" type="image/svg+xml">`,t,w,t,t,t,Te.css,t,Te.main,r?h(Qe||(Qe=ne(['<script type="application/ld+json">',`<\/script>
`],['<script type="application/ld+json">',"<\/script>\\n"])),st(r)):"")}function se(e,t,a){let s=e.site||{},i=l=>a?`#${l}`:`${t}#${l}`,d=Math.floor(Number(s.logoVersion))>0?`${t}icon-192.png?v=${Math.floor(Number(s.logoVersion))}`:`${t}favicon.svg`,r=te(e).length>0;return h`
<a class="skip-link" href="#main">Skip to content</a>
<div class="progress-bar" id="progressBar" aria-hidden="true"></div>
<div class="cursor-dot" id="cursorDot" aria-hidden="true"></div>
<div class="cursor-ring" id="cursorRing" aria-hidden="true"></div>
<header class="site-header">
  <nav class="nav" aria-label="Main">
    <a class="brand" href="${a?"#hero":`${t}`}">
      <img class="brand-mark" src="${d}" alt="" width="28" height="28">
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
      ${r?h`<li><a href="${t}blog/">Blog</a></li>`:""}
      <li><a href="${i("faq")}">FAQ</a></li>
      <li class="nav-cta-item"><a class="nav-cta" href="${i("contact")}">Get a Quote</a></li>
    </ul>
  </nav>
</header>`}function ie(e,t){let a=e.site||{},s=g(e.social).map(o=>({url:H(o&&o.url),label:n(o&&o.label,40)})).filter(o=>o.url),i=Q(e.contact&&e.contact.whatsapp);return h`
<footer class="site-footer">
  <div class="container footer-inner">
    <p class="brand-text footer-brand"><em>${n(a.logoAccent,20)}</em>${n(a.logoRest,40)}</p>
    <p class="footer-copy">© <span id="year">${new Date().getFullYear()}</span> ${n(a.name,100)}. ${n(a.footerText,200)}</p>
    <ul class="footer-links">${s.map(o=>h`<li><a href="${o.url}" target="_blank" rel="noopener noreferrer">${o.label||"Link"}</a></li>`)}</ul>
  </div>
${i.length>=8?h`<a class="wa-float" href="https://wa.me/${i}?text=${encodeURIComponent("Hi! I found your website and I'd like to discuss a 3D project.")}" target="_blank" rel="noopener noreferrer">
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3C6.9 3 3 6.6 3 11.2c0 2.4 1.1 4.6 2.9 6.1L5 21l4.1-1.9c.9.3 1.9.4 2.9.4 5.1 0 9-3.6 9-8.2S17.1 3 12 3zm-4 9.4a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4zm4 0a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4zm4 0a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4z"/></svg>
  <span>WhatsApp</span>
</a>`:""}
</footer>`}var tt;function oe(e,t,a={}){let s=e.emailjs||{},i=n(e.site&&e.site.analytics&&e.site.analytics.goatcounter,60).trim();return h(tt||(tt=ne(['<script type="application/json" id="pageData">',"<\/script>"])),st({root:t,email:Z(e.contact&&e.contact.email)?e.contact.email.trim():"",emailjs:{publicKey:n(s.publicKey,100).trim(),serviceId:n(s.serviceId,100).trim(),templateId:n(s.templateId,100).trim()},goatcounter:/^[a-z0-9-]{2,50}$/.test(i)?i:"",...a}))}function ot(e,{upload:t=!1,title:a=""}={}){return h`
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
</div>`}var P=e=>h`<div class="section-label"><span class="section-line"></span><span class="section-tag">${e}</span></div>`;function Ft(e,t,a,s){let i=j(t.thumb)||j(g(t.images)[0]),o=g(e.categories).find(d=>d&&d.id===t.category);return h`<li class="project-item" data-category="${n(t.category,40)}">
  <a class="project-card reveal" href="${a}projects/${t.slug}/">
    <span class="project-thumb">${i?h`<img src="${a}${i}" alt="" width="800" height="500" loading="${s<3?"eager":"lazy"}" decoding="async">`:""}
      ${g(t.models).some(d=>ge(a,d))?h`<span class="badge-3d">3D</span>`:""}
      <span class="project-overlay" aria-hidden="true"><span>View case study →</span></span></span>
    <span class="project-info">
      ${o?h`<span class="project-cat">${n(o.label,40)}</span>`:""}
      <span class="project-title">${n(t.title,120)}</span>
      <span class="project-summary">${n(t.summary,300)}</span>
      <span class="tags">${g(t.tags).slice(0,6).map(d=>h`<span class="tag">${n(d,30)}</span>`)}</span>
    </span>
  </a>
</li>`}function nt(e,t,a){let s=j(e.coverThumb)||j(e.cover);return h`<li><a class="post-card reveal" href="${a}${e.slug}/">
  ${s?h`<span class="post-cover"><img src="${t}${s}" alt="" width="800" height="450" loading="lazy" decoding="async"></span>`:""}
  <span class="post-info">
    ${e.date?h`<time class="post-date" datetime="${e.date}">${it(e.date)}</time>`:""}
    <span class="post-title">${n(e.title,140)}</span>
    <span class="post-excerpt">${n(e.excerpt,300)}</span>
    <span class="post-more">Read more →</span>
  </span>
</a></li>`}function Mt(e){let a=e.site||{},s=e.hero||{},i=e.about||{},o=e.contact||{},d=Le(e),r=g(e.categories).filter(m=>m&&m.id&&d.some(A=>A.category===m.id)),l=te(e).slice(0,3),u=Z(o.email)?o.email.trim():"",f=Q(o.whatsapp),b=ge("",{file:s.model,unit:s.modelUnit,title:"Hero model"}),w=[...d.flatMap(m=>g(m.models).map(A=>ge("",A))),b&&{...b,title:"Featured model"}].filter(Boolean).filter((m,A,v)=>v.findIndex(E=>E.url===m.url)===A).slice(0,4),N=g(e.testimonials).filter(m=>m&&n(m.quote)),C=g(e.services).map(m=>n(m&&m.title,60)).filter(Boolean),K=g(e.social).map(m=>H(m&&m.url)).filter(Boolean),F=be(e),q=j(a.shareImage),T={"@context":"https://schema.org","@type":"ProfessionalService",name:n(a.name,100),description:n(a.description,300),...F?{url:F}:{},...F&&q?{image:F+q}:{},...u?{email:u}:{},...f.length>=8?{telephone:`+${f}`}:{},...o.location?{address:{"@type":"PostalAddress",addressLocality:n(o.location,80)}}:{},...K.length?{sameAs:K}:{},knowsAbout:C};return h`${ae(e,{root:"",title:n(a.title,200)||n(a.name,100),description:n(a.description,300),path:"",image:q,jsonLd:T})}
<body data-page="home">
${se(e,"",!0)}
<main id="main">
  <section class="hero" id="hero" aria-labelledby="heroTitle">
    <div class="particles" id="particles" aria-hidden="true"></div>
    <div class="container hero-grid">
      <div class="hero-copy">
        ${P(n(s.badge,60))}
        <h1 class="hero-title" id="heroTitle">${n(s.line1,30)}<br><span class="accent">${n(s.highlight,30)}</span><br>${n(s.line3,30)}</h1>
        <p class="hero-sub">${n(s.subtitle,300)}</p>
        <div class="hero-buttons">
          <a class="btn btn-primary" href="#work">${n(s.primaryButton,30)} <span aria-hidden="true">↗</span></a>
          <a class="btn btn-ghost" href="#contact">${n(s.secondaryButton,30)} <span aria-hidden="true">→</span></a>
        </div>
        ${g(s.stats).length?h`<dl class="stats">${g(s.stats).slice(0,4).map(m=>h`<div><dt>${n(m&&m.label,40)}</dt><dd>${n(m&&m.value,20)}</dd></div>`)}</dl>`:""}
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="hero-shape"><div class="shape"><div class="shape-outer"></div><div class="shape-ring"></div><div class="shape-core"></div></div></div>
        ${b?h`<canvas class="hero-canvas" id="heroCanvas"></canvas><p class="hero-hint">Drag to rotate</p>`:""}
      </div>
    </div>
  </section>

  ${g(e.industries).length?h`<section class="section section-alt" id="industries" aria-labelledby="industriesTitle">
    <div class="container">
      ${P("Who I Work With")}
      <h2 class="h2" id="industriesTitle">Built for <span class="accent">makers &amp; brands</span></h2>
      <ul class="card-grid">${g(e.industries).slice(0,12).map(m=>h`<li><div class="info-card reveal">
        <div class="info-icon" aria-hidden="true">${n(m&&m.icon,4)||"\u25C8"}</div>
        <h3 class="info-title">${n(m&&m.title,80)}</h3>
        <p class="info-text">${n(m&&m.text,300)}</p></div></li>`)}</ul>
    </div>
  </section>`:""}

  <section class="section" id="services" aria-labelledby="servicesTitle">
    <div class="container">
      ${P("What I Do")}
      <h2 class="h2" id="servicesTitle">Services &amp; <span class="accent">Expertise</span></h2>
      <ul class="card-grid">${g(e.services).slice(0,12).map(m=>h`<li><div class="info-card service reveal">
        <div class="info-icon" aria-hidden="true">${n(m&&m.icon,4)||"\u25C8"}</div>
        <h3 class="info-title">${n(m&&m.title,80)}</h3>
        <p class="info-text">${n(m&&m.text,400)}</p>
        ${g(m&&m.deliverables).length?h`<p class="info-meta">${g(m.deliverables).slice(0,8).map(A=>n(A,20)).join(" \xB7 ")}</p>`:""}</div></li>`)}</ul>
    </div>
  </section>

  <section class="section section-alt" id="work" aria-labelledby="workTitle">
    <div class="container">
      ${P("Selected Work")}
      <h2 class="h2" id="workTitle">Featured Projects</h2>
      ${r.length>1?h`<div class="filters" role="group" aria-label="Filter projects by category">
        <button class="chip chip-active" type="button" data-filter="all" aria-pressed="true">All</button>
        ${r.map(m=>h`<button class="chip" type="button" data-filter="${n(m.id,40)}" aria-pressed="false">${n(m.label,40)}</button>`)}
      </div>`:""}
      <ul class="project-grid" id="projectGrid">${d.length?d.map((m,A)=>Ft(e,m,"",A)):h`<li class="empty-note">New projects are coming soon.</li>`}</ul>
      <p class="filter-empty" id="filterEmpty" hidden>No projects in this category yet.</p>
    </div>
  </section>

  <section class="section" id="viewer" aria-labelledby="viewerTitle">
    <div class="container">
      ${P("Interactive")}
      <h2 class="h2" id="viewerTitle">3D Viewer</h2>
      <p class="section-intro">Open your own 3D file right in the browser, from print-ready STL to CAD STEP files. Nothing is uploaded.</p>
      ${ot("viewerHome",{upload:!0})}
    </div>
  </section>

  ${g(e.process).length?h`<section class="section section-alt" id="process" aria-labelledby="processTitle">
    <div class="container">
      ${P("How It Works")}
      <h2 class="h2" id="processTitle">From idea to <span class="accent">ready files</span></h2>
      <ol class="process">${g(e.process).slice(0,8).map((m,A)=>h`<li class="process-step reveal">
        <span class="process-num" aria-hidden="true">${String(A+1).padStart(2,"0")}</span>
        <h3 class="info-title">${n(m&&m.title,80)}</h3>
        <p class="info-text">${n(m&&m.text,300)}</p></li>`)}</ol>
    </div>
  </section>`:""}

  <section class="section" id="about" aria-labelledby="aboutTitle">
    <div class="container two-col">
      <div>
        ${P("About")}
        <h2 class="h2 h2-tight" id="aboutTitle">${n(i.firstName,40)}<br><span class="accent">${n(i.lastName,40)}</span></h2>
        <p class="about-bio">${n(i.bio,1500)}</p>
        ${i.location?h`<p class="about-meta"><span aria-hidden="true">📍</span> ${n(i.location,80)}</p>`:""}
        ${u?h`<p class="about-meta"><span aria-hidden="true">✉</span> <a class="text-link" href="mailto:${encodeURI(u)}">${u}</a></p>`:""}
      </div>
      <div>
        <h3 class="skills-title">${n(i.skillsTitle,60)}</h3>
        <ul class="skills">${g(i.skills).slice(0,20).map(m=>{let A=Ze(m&&m.level,0,100,0);return h`<li class="skill"><div class="skill-head"><span>${n(m&&m.name,60)}</span><span class="skill-value">${A}%</span></div>
          <div class="skill-track" role="progressbar" aria-label="${n(m&&m.name,60)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${A}"><div class="skill-fill" data-level="${A}"></div></div></li>`})}</ul>
      </div>
    </div>
  </section>

  ${N.length?h`<section class="section section-alt" id="testimonials" aria-labelledby="testimonialsTitle">
    <div class="container">
      ${P("Client Love")}
      <h2 class="h2" id="testimonialsTitle">Testimonials</h2>
      <ul class="card-grid">${N.slice(0,12).map(m=>h`<li><figure class="testimonial reveal">
        <div class="testimonial-mark" aria-hidden="true">“</div>
        <blockquote class="testimonial-quote"><p>${n(m.quote,600)}</p></blockquote>
        <figcaption class="testimonial-person"><span class="avatar" aria-hidden="true">${Ut(m.name)}</span>
          <span><span class="person-name">${n(m.name,80)}</span><br><span class="person-role">${n(m.role,120)}</span></span></figcaption>
      </figure></li>`)}</ul>
    </div>
  </section>`:""}

  ${l.length?h`<section class="section" id="insights" aria-labelledby="insightsTitle">
    <div class="container">
      ${P("Insights")}
      <h2 class="h2" id="insightsTitle">From the <span class="accent">Blog</span></h2>
      <ul class="post-grid">${l.map(m=>nt(m,"","blog/"))}</ul>
      <p class="more-link"><a class="btn btn-ghost" href="blog/">All articles →</a></p>
    </div>
  </section>`:""}

  ${g(e.faq).length?h`<section class="section section-alt" id="faq" aria-labelledby="faqTitle">
    <div class="container faq-wrap">
      ${P("FAQ")}
      <h2 class="h2" id="faqTitle">Questions &amp; <span class="accent">Answers</span></h2>
      <div class="faq">${g(e.faq).slice(0,30).map(m=>h`<details class="faq-item"><summary>${n(m&&m.q,200)}</summary><p>${n(m&&m.a,1500)}</p></details>`)}</div>
    </div>
  </section>`:""}

  <section class="section" id="contact" aria-labelledby="contactTitle">
    <div class="container two-col">
      <div>
        ${P("Get a Quote")}
        <h2 class="h2" id="contactTitle">${n(o.heading1,30)}<br><span class="accent">${n(o.heading2,30)}</span><br>${n(o.heading3,30)}</h2>
        <p class="contact-intro">${n(o.intro,400)}</p>
        <ul class="contact-list">
          ${u?h`<li class="contact-item"><span class="contact-icon" aria-hidden="true">✉</span><div><p class="contact-label">Email</p><a class="contact-value text-link" href="mailto:${encodeURI(u)}">${u}</a></div></li>`:""}
          ${o.location?h`<li class="contact-item"><span class="contact-icon" aria-hidden="true">📍</span><div><p class="contact-label">Location</p><p class="contact-value">${n(o.location,80)}</p></div></li>`:""}
          ${f.length>=8?h`<li class="contact-item"><span class="contact-icon" aria-hidden="true">💬</span><div><p class="contact-label">WhatsApp</p><a class="contact-value accent-link" href="https://wa.me/${f}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp →</a></div></li>`:""}
        </ul>
      </div>
      <form class="contact-form glass" id="contactForm" novalidate>
        <div class="form-row">
          <div class="field"><label for="cfFirst">First name <span class="req" aria-hidden="true">*</span></label><input class="input" id="cfFirst" name="first_name" type="text" autocomplete="given-name" maxlength="60" required></div>
          <div class="field"><label for="cfLast">Last name</label><input class="input" id="cfLast" name="last_name" type="text" autocomplete="family-name" maxlength="60"></div>
        </div>
        <div class="field"><label for="cfEmail">Email address <span class="req" aria-hidden="true">*</span></label><input class="input" id="cfEmail" name="email" type="email" inputmode="email" autocomplete="email" maxlength="254" required></div>
        <div class="form-row">
          <div class="field"><label for="cfType">Project type</label><select class="input" id="cfType" name="project_type"><option value="">Choose…</option>${C.map(m=>h`<option>${m}</option>`)}<option>Other</option></select></div>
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
${ie(e,"")}
${oe(e,"",{hero:b,viewers:{viewerHome:{models:[],samples:w,upload:!0}}})}
</body>
</html>
`}function Ut(e){return n(e,100).split(/\s+/).filter(Boolean).slice(0,2).map(t=>t[0].toUpperCase()).join("")||"\u2022"}function Gt(e,t,a,s){let i="../../",o=g(e.categories).find(T=>T&&T.id===t.category),d=g(t.images).map(T=>j(T)).filter(Boolean),r=g(t.models).map(T=>ge(i,T)).filter(Boolean),l=t.beforeAfter||{},u=j(l.before),f=j(l.after),b=je(t.video),w=s[(a-1+s.length)%s.length],N=s[(a+1)%s.length],C=`${n(t.title,120)} | ${n(e.site&&e.site.name,100)}`,K=n(t.summary,300)||n(e.site&&e.site.description,300),F=[["The Challenge",t.challenge],["The Solution",t.solution],["The Result",t.result]].filter(([,T])=>n(T).trim()),q=g(t.tags).map(T=>n(T,30)).filter(Boolean);return h`${ae(e,{root:i,title:C,description:K,path:`projects/${t.slug}/`,image:d[0],type:"article"})}
<body data-page="project">
${se(e,i,!1)}
<main id="main">
  <article class="case">
    <div class="container case-head">
      <a class="back-link" href="${i}#work">← All projects</a>
      ${o?P(n(o.label,40)):""}
      <h1 class="case-title">${n(t.title,120)}</h1>
      <p class="case-lead">${n(t.summary,300)}</p>
      <dl class="case-meta">
        ${t.client?h`<div><dt>Client</dt><dd>${n(t.client,80)}</dd></div>`:""}
        ${t.year?h`<div><dt>Year</dt><dd>${n(t.year,10)}</dd></div>`:""}
        ${q.length?h`<div><dt>Tools</dt><dd>${q.join(", ")}</dd></div>`:""}
      </dl>
    </div>
    ${r.length?h`<div class="container case-block">${ot("viewerProject",{title:t.title})}</div>`:d[0]?h`<div class="container case-block"><img class="case-cover" src="${i}${d[0]}" alt="${n(t.title,120)}" width="1600" height="1000" decoding="async"></div>`:""}
    ${F.length?h`<div class="container case-block"><div class="case-grid">${F.map(([T,m])=>h`<section class="case-part reveal"><h2 class="case-h">${T}</h2><p>${n(m,3e3)}</p></section>`)}</div></div>`:""}
    ${u&&f?h`<div class="container case-block">
      <h2 class="case-h">${n(l.title,80)||"Before & After"}</h2>
      <div class="compare" data-compare>
        <img class="compare-after" src="${i}${f}" alt="${n(l.afterLabel,40)||"After"}" loading="lazy" decoding="async">
        <div class="compare-before"><img src="${i}${u}" alt="${n(l.beforeLabel,40)||"Before"}" loading="lazy" decoding="async"></div>
        <span class="compare-line" aria-hidden="true"><span class="compare-knob">⇔</span></span>
        <span class="compare-tag compare-tag-l" aria-hidden="true">${n(l.beforeLabel,40)||"Before"}</span>
        <span class="compare-tag compare-tag-r" aria-hidden="true">${n(l.afterLabel,40)||"After"}</span>
        <input class="compare-range" type="range" min="0" max="100" value="50" aria-label="Compare ${n(l.beforeLabel,40)||"before"} and ${n(l.afterLabel,40)||"after"}">
      </div>
    </div>`:""}
    ${b?h`<div class="container case-block">
      <h2 class="case-h">Video</h2>
      <div class="video" data-video="${b}">
        <img src="https://i.ytimg.com/vi/${b}/hqdefault.jpg" alt="" loading="lazy" decoding="async">
        <button class="video-play" type="button" aria-label="Play video: ${n(t.title,120)}"><span aria-hidden="true">▶</span></button>
      </div>
    </div>`:""}
    ${d.length>(r.length?0:1)?h`<div class="container case-block">
      <h2 class="case-h">Gallery</h2>
      <ul class="gallery">${d.slice(r.length?0:1).map((T,m)=>h`<li><button class="gallery-item" type="button" data-full="${i}${T}" aria-label="Open image ${m+1}"><img src="${i}${T}" alt="${n(t.title,120)}, image ${m+1}" loading="lazy" decoding="async"></button></li>`)}</ul>
    </div>`:""}
    <div class="container case-block">
      <div class="cta-box">
        <div><h2 class="cta-title">Have a similar project?</h2><p class="cta-text">Tell me what you need. I usually reply within 24 hours.</p></div>
        <a class="btn btn-primary" href="${i}#contact">Get a Quote →</a>
      </div>
      ${s.length>1?h`<nav class="pager" aria-label="More projects">
        <a class="pager-link" href="${i}projects/${w.slug}/"><span class="pager-dir">← Previous</span><span class="pager-title">${n(w.title,80)}</span></a>
        <a class="pager-link pager-next" href="${i}projects/${N.slug}/"><span class="pager-dir">Next →</span><span class="pager-title">${n(N.title,80)}</span></a>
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
${ie(e,i)}
${oe(e,i,{viewers:r.length?{viewerProject:{models:r,samples:[],upload:!1}}:{}})}
</body>
</html>
`}function _t(e){let a=te(e);return h`${ae(e,{root:"../",title:`Blog | ${n(e.site&&e.site.name,100)}`,description:`Articles about 3D printing design, CNC relief, molds and 3D visualization from ${n(e.site&&e.site.name,100)}.`,path:"blog/"})}
<body data-page="blog">
${se(e,"../",!1)}
<main id="main">
  <section class="section page-top" aria-labelledby="blogTitle">
    <div class="container">
      ${P("Insights")}
      <h1 class="h2" id="blogTitle">Blog</h1>
      <ul class="post-grid">${a.map(s=>nt(s,"../",""))}</ul>
    </div>
  </section>
</main>
${ie(e,"../")}
${oe(e,"../")}
</body>
</html>
`}function qt(e,t){let a="../../",s=j(t.cover);return h`${ae(e,{root:a,title:`${n(t.title,140)} | ${n(e.site&&e.site.name,100)}`,description:n(t.excerpt,300),path:`blog/${t.slug}/`,image:s,type:"article"})}
<body data-page="post">
${se(e,a,!1)}
<main id="main">
  <article class="post">
    <div class="container post-wrap">
      <a class="back-link" href="${a}blog/">← All articles</a>
      ${t.date?h`<time class="post-date" datetime="${t.date}">${it(t.date)}</time>`:""}
      <h1 class="post-h1">${n(t.title,140)}</h1>
      ${t.excerpt?h`<p class="case-lead">${n(t.excerpt,300)}</p>`:""}
      ${s?h`<img class="post-hero" src="${a}${s}" alt="" width="1600" height="900" decoding="async">`:""}
      <div class="prose">${Dt(t.body,a)}</div>
      <div class="cta-box">
        <div><h2 class="cta-title">Need help with a 3D project?</h2><p class="cta-text">From print-ready files to CNC reliefs and animation.</p></div>
        <a class="btn btn-primary" href="${a}#contact">Get a Quote →</a>
      </div>
    </div>
  </article>
</main>
${ie(e,a)}
${oe(e,a)}
</body>
</html>
`}function Ht(e){let t=Rt(e);return h`${ae(e,{root:t,title:`Page not found | ${n(e.site&&e.site.name,100)}`,description:"This page does not exist.",path:""})}
<body data-page="404">
${se(e,t,!1)}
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
${ie(e,t)}
${oe(e,t)}
</body>
</html>
`}function Vt(e,t){let a=be(e);if(!a)return"";let s=[{loc:a,lastmod:t}],i=te(e);i.length&&s.push({loc:`${a}blog/`,lastmod:t});for(let o of Le(e))s.push({loc:`${a}projects/${o.slug}/`,lastmod:t});for(let o of i)s.push({loc:`${a}blog/${o.slug}/`,lastmod:/^\d{4}-\d{2}-\d{2}$/.test(o.date||"")?o.date:t});return`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${s.map(o=>`  <url><loc>${M(o.loc)}</loc><lastmod>${o.lastmod}</lastmod></url>`).join(`
`)}
</urlset>
`}function rt(e,{today:t=new Date().toISOString().slice(0,10)}={}){let a=e||{},s=new Map;s.set("index.html",String(Mt(a)));let i=Le(a);i.forEach((r,l)=>s.set(`projects/${r.slug}/index.html`,String(Gt(a,r,l,i))));let o=te(a);o.length&&s.set("blog/index.html",String(_t(a))),o.forEach(r=>s.set(`blog/${r.slug}/index.html`,String(qt(a,r)))),s.set("404.html",String(Ht(a)));let d=Vt(a,t);return d&&s.set("sitemap.xml",d),s}var lt=/^(projects|blog)\/[a-z0-9-]+\/index\.html$|^blog\/index\.html$/;if(window.top!==window.self)throw document.documentElement.replaceChildren(),new Error("Framed");var y=e=>document.getElementById(e),zt="https://api.github.com",ve="data/content.json",Jt=25*1024*1024,Wt=50*1024*1024,Xt=["glb","stl","obj","fbx","3mf","ply","step","stp","iges","igs"],ft=[["mm","Millimetres (mm)"],["cm","Centimetres (cm)"],["m","Metres (m)"],["in","Inches"]],gt=["icon-512.png","icon-192.png","apple-touch-icon.png","favicon.ico"],S=null,$=null,Ie="",bt=null,vt="",x=new Map,Re=new Map,U="general",Pe=!1,Kt=0,we=!1;function Yt(e){let t="";for(let a=0;a<e.length;a+=32768)t+=String.fromCharCode.apply(null,e.subarray(a,a+32768));return btoa(t)}var De=e=>new TextEncoder().encode(e);async function Zt(e){let t=De(`blob ${e.length}\0`),a=new Uint8Array(t.length+e.length);return a.set(t,0),a.set(e,t.length),[...new Uint8Array(await crypto.subtle.digest("SHA-1",a))].map(i=>i.toString(16).padStart(2,"0")).join("")}function ct(e){let t=atob(String(e).replace(/\s+/g,"")),a=new Uint8Array(t.length);for(let s=0;s<t.length;s+=1)a[s]=t.charCodeAt(s);return new TextDecoder().decode(a)}function yt(){let e=new Uint8Array(4);return crypto.getRandomValues(e),[...e].map(t=>t.toString(16).padStart(2,"0")).join("")}function $t(e){return n(e,80).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40)||"item"}var z=class extends Error{constructor(t,a){super(a),this.status=t}};async function R(e,{method:t="GET",body:a}={}){let s={Accept:"application/vnd.github+json",Authorization:`Bearer ${S.token}`,"X-GitHub-Api-Version":"2022-11-28"};a&&(s["Content-Type"]="application/json");let i;try{i=await fetch(`${zt}${e}`,{method:t,headers:s,body:a?JSON.stringify(a):void 0,cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer"})}catch{throw new z(0,"Could not reach GitHub. Check your internet connection.")}if(!i.ok){let o="";try{o=(await i.json()).message||""}catch{}throw new z(i.status,o||`GitHub error ${i.status}`)}return i.status===204?null:i.json()}var D=()=>`/repos/${encodeURIComponent(S.owner)}/${encodeURIComponent(S.repo)}`,ye=e=>e.split("/").map(encodeURIComponent).join("/");async function Qt(e){let t=await R(`${D()}/contents/${ye(e)}?ref=${encodeURIComponent(S.branch)}`);if(!t||t.type!=="file")throw new z(404,`${e} was not found`);let a;if(t.content&&t.encoding==="base64")a=ct(t.content);else{let s=await R(`${D()}/git/blobs/${t.sha}`);a=ct(s.content)}return{text:a,sha:t.sha}}function Ue(e){return e instanceof z?e.status===401?"GitHub rejected the token. It may be wrong or expired.":e.status===403?'This token is not allowed to change the repository. Give it "Contents: Read and write" permission for this repository.':e.status===404?"Repository, branch or file not found, or the token cannot access it. Check the username, repository and branch.":e.status===409||e.status===422?`GitHub refused the change: ${e.message}`:e.message:e&&e.message||"Something went wrong."}function ea(){let e=location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i),t=location.pathname.split("/").filter(Boolean),a=e?e[1]:"",s="";return e&&(s=t.length>=2?t[0]:`${a}.github.io`),{owner:a,repo:s}}function xe(e){y("appView").hidden=!0,y("loginView").hidden=!1;let t={};try{t=JSON.parse(Ne.get("admin_repo")||"{}")||{}}catch{t={}}let a=ea();we&&S&&(t={owner:S.owner,repo:S.repo,branch:S.branch}),y("ghOwner").value=t.owner||a.owner,y("ghRepo").value=t.repo||a.repo,y("ghBranch").value=t.branch||"main",y("ghToken").value="",V(e||"",e?"error":""),(y("ghOwner").value?y("ghToken"):y("ghOwner")).focus()}function V(e,t){let a=y("loginStatus");a.textContent=e,a.className=`status${t?` is-${t}`:""}`}async function wt(e,t){S=e;let a=await R(D());if(a.permissions&&a.permissions.push===!1)throw new z(403,"no push");let s=await Qt(ve),i;try{i=JSON.parse(s.text)}catch{throw new Error("data/content.json is not valid JSON.")}if(!i||typeof i!="object")throw new Error("data/content.json has an unexpected format.");Ne.set("admin_repo",JSON.stringify({owner:e.owner,repo:e.repo,branch:e.branch}));try{t?sessionStorage.setItem("admin_session",JSON.stringify(e)):sessionStorage.removeItem("admin_session")}catch{}xt(i,s.sha),ma()}function ta(e){S=null,$=null,x.clear();try{sessionStorage.removeItem("admin_session")}catch{}xe(e)}function aa(e){let t=e&&typeof e=="object"?e:{},a=s=>s&&typeof s=="object"&&!Array.isArray(s)?s:{};return t.site=a(t.site),t.hero=a(t.hero),t.about=a(t.about),t.contact=a(t.contact),t.emailjs=a(t.emailjs),t.site.analytics=a(t.site.analytics),t.hero.stats=g(t.hero.stats),t.categories=g(t.categories).map(s=>({id:"",label:"",...a(s)})),t.projects=g(t.projects).map(s=>{let i=a(s);return{...i,tags:g(i.tags),images:g(i.images),beforeAfter:a(i.beforeAfter),models:g(i.models).map(o=>({...a(o),hotspots:g(a(o).hotspots)}))}}),t.industries=g(t.industries),t.process=g(t.process),t.faq=g(t.faq),t.posts=g(t.posts).map(s=>a(s)),t.about.skills=g(t.about.skills),t.services=g(t.services).map(s=>({...a(s),deliverables:g(a(s).deliverables)})),t.testimonials=g(t.testimonials),t.social=g(t.social),t}function xt(e,t){$=aa(e),Ie=JSON.stringify($),bt=JSON.parse(Ie),vt=t,x.clear()}function sa(e){let t=[];return String(e||"").replace(/!\[[^\]]*\]\(([^)\s]+)\)/g,(a,s)=>(t.push(s),a)),t}function dt(e){let t=new Set,a=s=>{let i=j(s,{allowHttps:!1});i&&t.add(i)};for(let s of g(e.projects))g(s.images).forEach(i=>{a(i),a(J(i))}),a(s.thumb),g(s.models).forEach(i=>a(i.file)),a(s.beforeAfter&&s.beforeAfter.before),a(s.beforeAfter&&s.beforeAfter.after);for(let s of g(e.posts))a(s.cover),a(s.coverThumb),sa(s.body).forEach(a);return a(e.hero&&e.hero.model),a(e.site&&e.site.shareImage),t}function Ge(){return!!$&&(JSON.stringify($)!==Ie||x.size>0)}function L(){y("dirtyPill").hidden=!Ge()}window.addEventListener("beforeunload",e=>{Ge()&&(e.preventDefault(),e.returnValue="")});function Oe(e){if(x.has(e))return x.get(e).url;if(Re.has(e))return Re.get(e);let t=j(e,{allowHttps:!1});return t?`../${t}`:""}async function Fe(e,t,a){return new Promise(s=>e.toBlob(s,t,a))}async function mt(e,t){let a=Math.min(1,t/Math.max(e.width,e.height)),s=Math.max(1,Math.round(e.width*a)),i=Math.max(1,Math.round(e.height*a)),o=document.createElement("canvas");o.width=s,o.height=i;let d=o.getContext("2d");d.imageSmoothingQuality="high",d.drawImage(e,0,0,s,i);let r=await Fe(o,"image/webp",.86),l="webp";if((!r||r.type!=="image/webp")&&(r=await Fe(o,"image/jpeg",.88),l="jpg"),!r)throw new Error("This image could not be processed.");return{bytes:new Uint8Array(await r.arrayBuffer()),blob:r,ext:l}}async function St(e){if(!/^image\/(png|jpeg|webp|gif|avif|bmp)$/.test(e.type))throw new Error(`${e.name}: please use a PNG, JPG, WEBP or GIF image.`);if(e.size>Jt)throw new Error(`${e.name} is larger than 25 MB.`);try{return await createImageBitmap(e)}catch{throw new Error(`${e.name} could not be read as an image.`)}}function X(e,t,a){let s=URL.createObjectURL(a);x.set(e,{bytes:t,url:s})}async function $e(e,t,{thumb:a=!0}={}){let s=await St(e),i=await mt(s,2400),o=a?await mt(s,900):null;s.close();let r=`${`images/${$t(t)}-${yt()}`}.${i.ext}`;return X(r,i.bytes,i.blob),o&&X(J(r),o.bytes,o.blob),r}function ia(e,t){let a=new Uint8Array(22),s=new DataView(a.buffer);s.setUint16(0,0,!0),s.setUint16(2,1,!0),s.setUint16(4,1,!0),s.setUint8(6,t>=256?0:t),s.setUint8(7,t>=256?0:t),s.setUint8(8,0),s.setUint8(9,0),s.setUint16(10,1,!0),s.setUint16(12,32,!0),s.setUint32(14,e.length,!0),s.setUint32(18,22,!0);let i=new Uint8Array(22+e.length);return i.set(a,0),i.set(e,22),i}async function oa(e){let t=await St(e),a=Math.min(t.width,t.height),s=(t.width-a)/2,i=(t.height-a)/2,o=async b=>{let w=document.createElement("canvas");w.width=b,w.height=b;let N=w.getContext("2d");N.imageSmoothingQuality="high",N.drawImage(t,s,i,a,a,0,0,b,b);let C=await Fe(w,"image/png");return{blob:C,bytes:new Uint8Array(await C.arrayBuffer())}},[d,r,l,u]=await Promise.all([o(512),o(192),o(180),o(48)]);t.close();for(let b of gt)x.delete(b);X("icon-512.png",d.bytes,d.blob),X("icon-192.png",r.bytes,r.blob),X("apple-touch-icon.png",l.bytes,l.blob);let f=ia(u.bytes,48);X("favicon.ico",f,new Blob([f],{type:"image/x-icon"})),$.site.logoVersion=Date.now()}async function kt(e){let t=(e.name.toLowerCase().match(/\.([a-z0-9]+)$/)||[])[1]||"";if(t==="gltf")throw new Error("Please export the model as a single .glb file (a .gltf needs extra files).");if(!Xt.includes(t))throw new Error("Supported files: GLB, STL, OBJ, FBX, 3MF, PLY, STEP, IGES.");if(e.size>Wt)throw new Error(`${e.name} is larger than 50 MB. Please compress or simplify it first.`);let a=new Uint8Array(await e.arrayBuffer());if(t==="glb"&&String.fromCharCode(a[0],a[1],a[2],a[3])!=="glTF")throw new Error(`${e.name} is not a valid .glb model.`);let s=`models/${$t(e.name.replace(/\.[^.]+$/,""))}-${yt()}.${t}`;return X(s,a,new Blob([a],{type:"application/octet-stream"})),s}function na(e){let t=[],a=(l,u)=>{n(l).trim()||t.push(`${u} is required.`)};a(e.site.name,"General: Site name"),a(e.site.title,"General: Browser tab title"),e.site.url&&!/^https:\/\//i.test(String(e.site.url).trim())&&t.push("General: Website address must start with https://"),e.site.url&&!H(e.site.url)&&t.push("General: Website address is not a valid URL."),n(e.site.googleVerification).trim()&&!/^[A-Za-z0-9_-]{10,100}$/.test(n(e.site.googleVerification).trim())&&t.push("General: Google verification code should only be the code (letters, numbers, - and _), not the whole tag."),n(e.site.analytics.goatcounter).trim()&&!/^[a-z0-9-]{2,50}$/.test(n(e.site.analytics.goatcounter).trim())&&t.push('General: GoatCounter code should be only the name part, e.g. "axelnova" (lowercase letters, numbers, -).');let s=new Set;e.categories.forEach((l,u)=>{a(l.label,`Categories: Category ${u+1} name`);let f=n(l.id).trim()||ee(l.label);s.has(f)&&t.push(`Categories: "${n(l.label)}" is used twice.`),s.add(f)});let i=new Set;e.projects.forEach((l,u)=>{let f=n(l.title).trim()||`Project ${u+1}`;a(l.title,`Projects: Project ${u+1} title`),!g(l.images).length&&!g(l.models).length&&t.push(`Projects: "${f}" needs at least one image or 3D model.`);let b=n(l.slug).trim();b&&!G.test(b)&&t.push(`Projects: "${f}" page address may only use lowercase letters, numbers and dashes.`),b&&i.has(b)&&t.push(`Projects: page address "${b}" is used by two projects.`),i.add(b),n(l.video).trim()&&!je(l.video)&&t.push(`Projects: "${f}" video must be a YouTube link.`);let w=l.beforeAfter||{};!!w.before!=!!w.after&&t.push(`Projects: "${f}" needs both a "before" and an "after" image, or neither.`),g(l.models).forEach((N,C)=>a(N.title,`Projects: "${f}" model ${C+1} name`))});let o=new Set;e.posts.forEach((l,u)=>{let f=n(l.title).trim()||`Post ${u+1}`;a(l.title,`Blog: Post ${u+1} title`);let b=n(l.slug).trim();b&&!G.test(b)&&t.push(`Blog: "${f}" page address may only use lowercase letters, numbers and dashes.`),b&&o.has(b)&&t.push(`Blog: page address "${b}" is used by two posts.`),o.add(b),l.date&&!/^\d{4}-\d{2}-\d{2}$/.test(l.date)&&t.push(`Blog: "${f}" date is not valid.`),n(l.body).trim()||t.push(`Blog: "${f}" needs some text.`)}),e.about.skills.forEach((l,u)=>{a(l.name,`About: Skill ${u+1} name`);let f=Number(l.level);(!Number.isFinite(f)||f<0||f>100)&&t.push(`About: Skill "${n(l.name)||u+1}" level must be 0\u2013100.`)}),e.services.forEach((l,u)=>a(l.title,`Services: Service ${u+1} title`)),e.industries.forEach((l,u)=>a(l.title,`Industries: Item ${u+1} title`)),e.process.forEach((l,u)=>a(l.title,`Process: Step ${u+1} title`)),e.faq.forEach((l,u)=>{a(l.q,`FAQ: Question ${u+1}`),a(l.a,`FAQ: Answer ${u+1}`)}),e.testimonials.forEach((l,u)=>{a(l.quote,`Testimonials: Testimonial ${u+1} quote`),a(l.name,`Testimonials: Testimonial ${u+1} name`)}),e.contact.email&&!Z(e.contact.email)&&t.push("Contact: Email address is not valid."),e.contact.whatsapp&&Q(e.contact.whatsapp).length<8&&t.push("Contact: WhatsApp number should include the country code, e.g. 8801XXXXXXXXX."),e.social.forEach((l,u)=>{a(l.label,`Contact: Social link ${u+1} name`),H(l.url)||t.push(`Contact: Social link "${n(l.label)||u+1}" must be a full address starting with https://`)});let d=e.emailjs,r=[d.publicKey,d.serviceId,d.templateId].filter(l=>n(l).trim()).length;r>0&&r<3&&t.push("Email: fill in all three EmailJS values (Public key, Service ID and Template ID) or leave all empty.");for(let[l,u]of[["publicKey","Public key"],["serviceId","Service ID"],["templateId","Template ID"]])n(d[l]).trim()&&!/^[A-Za-z0-9_-]{3,100}$/.test(n(d[l]).trim())&&t.push(`Email: ${u} contains invalid characters.`);return t}function _(e,t="",a=6e3){let s=y("toast");s.textContent=e,s.className=`toast${t?` is-${t}`:""}`,s.hidden=!1,clearTimeout(_.timer),a&&(_.timer=setTimeout(()=>{s.hidden=!0},a))}function Ce(e,t){let a=e,s=2;for(;t.has(a);)a=`${e}-${s}`,s+=1;return t.add(a),a}function ra(e){let t=JSON.parse(JSON.stringify(e)),a=r=>{for(let[l,u]of Object.entries(r))typeof u=="string"?r[l]=l==="body"?u.replace(/\s+$/,""):u.trim():u&&typeof u=="object"&&a(u)};a(t),t.version=2,t.contact.whatsapp=Q(t.contact.whatsapp),t.about.skills.forEach(r=>{r.level=Math.round(Math.min(100,Math.max(0,Number(r.level)||0)))});let s=new Set;t.categories.forEach(r=>{r.id=Ce(G.test(r.id)?r.id:ee(r.label)||"category",s)});let i=new Set(t.projects.map(r=>r.slug).filter(r=>G.test(r||""))),o=new Set;t.projects.forEach(r=>{r.tags=g(r.tags).map(l=>n(l).trim()).filter(Boolean),G.test(r.slug||"")||(r.slug=Ce(ee(r.title),i)),o.add(r.slug),s.has(r.category)||(r.category=t.categories.length?t.categories[0].id:""),r.beforeAfter&&r.beforeAfter.before&&r.beforeAfter.after||(r.beforeAfter={}),r.models=g(r.models).filter(l=>l.file),delete r.id,delete r.details});let d=new Set(t.posts.map(r=>r.slug).filter(r=>G.test(r||"")));return t.posts.forEach(r=>{G.test(r.slug||"")||(r.slug=Ce(ee(r.title),d)),r.date||(r.date=new Date().toISOString().slice(0,10))}),t.services.forEach(r=>{r.deliverables=g(r.deliverables).map(l=>n(l).trim()).filter(Boolean)}),delete t.viewer,t}async function la(){if(Pe)return;let e=na($);if(e.length){ht(e),_("Please fix the highlighted problems before publishing.","error");return}ht([]),Pe=!0;let t=y("publishBtn");t.disabled=!0,t.textContent="Publishing\u2026";try{let a=ra($),i=(await R(`${D()}/git/ref/heads/${ye(S.branch)}`)).object.sha,o=await R(`${D()}/git/commits/${i}`),d=await R(`${D()}/git/trees/${o.tree.sha}?recursive=1`),r=g(d.tree).filter(v=>v.type==="blob"),l=new Set(r.map(v=>v.path)),u=r.find(v=>v.path===ve);if(!u||u.sha!==vt)throw new Error("The website content was changed somewhere else since you opened the admin panel. Copy any text you need, then reload this page.");let f=v=>l.has(v)||x.has(v);for(let v of a.projects){let E=v.images.length?J(v.images[0]):"";E&&f(E)?v.thumb=E:v.thumb&&l.has(v.thumb)||(v.thumb="")}for(let v of a.posts){let E=v.cover?J(v.cover):"";v.coverThumb=E&&f(E)?E:""}let b=dt(a),w=new Map;for(let[v,E]of x)(b.has(v)||gt.includes(v))&&w.set(v,E.bytes);w.set(ve,De(`${JSON.stringify(a,null,2)}
`));let N=rt(a);for(let[v,E]of N)w.set(v,De(E));let C=r.map(v=>v.path).filter(v=>lt.test(v)&&!N.has(v));!N.has("sitemap.xml")&&l.has("sitemap.xml")&&C.push("sitemap.xml");let K=[...dt(bt)].filter(v=>!b.has(v)&&l.has(v)).concat(C),F=[],q=new Map(r.map(v=>[v.path,v.sha]));for(let[v,E]of w){if(q.get(v)===await Zt(E))continue;let Nt=await R(`${D()}/git/blobs`,{method:"POST",body:{content:Yt(E),encoding:"base64"}});F.push({path:v,mode:"100644",type:"blob",sha:Nt.sha})}for(let v of K)F.push({path:v,mode:"100644",type:"blob",sha:null});let T=await R(`${D()}/git/trees`,{method:"POST",body:{base_tree:o.tree.sha,tree:F}}),m=await R(`${D()}/git/commits`,{method:"POST",body:{message:`Update website content from admin panel (${new Date().toISOString().slice(0,16).replace("T"," ")} UTC)`,tree:T.sha,parents:[i]}});await R(`${D()}/git/refs/heads/${ye(S.branch)}`,{method:"PATCH",body:{sha:m.sha,force:!1}});for(let[v,E]of x)Re.set(v,E.url);let A=await R(`${D()}/contents/${ye(ve)}?ref=${encodeURIComponent(m.sha)}`);xt(a,A.sha),L(),O(U),_("Published! Your website will update in about 1\u20132 minutes.","success",9e3)}catch(a){if(a instanceof z&&a.status===401){we=!0,xe("Your access token expired or was revoked. Enter a new token to continue. Your unpublished changes are kept.");return}_(Ue(a),"error",0)}finally{Pe=!1,t.disabled=!1,t.textContent="Publish changes"}}function _e(e,t,a){let s=`f${Kt+=1}`;return t.id=s,c("div",{className:"field"},[c("label",{for:s,text:e}),t,a?c("p",{className:"hint",text:a}):null])}function p(e,t,a,s={}){let i=c(s.multiline?"textarea":"input",{className:"input",maxlength:String(s.max||300),spellcheck:s.spellcheck===!1?"false":"true"});return s.multiline||(i.type=s.type||"text"),s.type==="number"&&(i.min="0",i.max="100",i.step="1"),s.placeholder&&(i.placeholder=s.placeholder),i.value=e[t]===void 0||e[t]===null?"":String(e[t]),i.addEventListener("input",()=>{e[t]=s.type==="number"?i.value===""?"":Number(i.value):i.value,s.onInput&&s.onInput(i.value),L()}),_e(a,i,s.hint)}function ut(e,t,a,s){let i=c("input",{className:"input",maxlength:"300"});return i.value=g(e[t]).join(", "),i.addEventListener("input",()=>{e[t]=i.value.split(",").map(o=>o.trim()).filter(Boolean).slice(0,12),L()}),_e(a,i,s)}function W(e,t,a,s=!1){let i=c("input",{type:"file",accept:t});return i.multiple=s,i.setAttribute("aria-label",e),i.addEventListener("change",async()=>{let o=[...i.files];if(i.value="",!!o.length){try{_("Processing\u2026","",0),await a(o),_('Added. Click "Publish changes" to save it to the website.',"success")}catch(d){_(d.message||"That file could not be used.","error",0)}L(),O(U)}}),c("label",{className:"btn btn-ghost btn-small file-label"},[e,i])}function I({items:e,itemLabel:t,render:a,create:s,max:i=50,addLabel:o}){let d=c("div",{className:"group"});return e.forEach((r,l)=>{let u=b=>{let w=l+b;w<0||w>=e.length||([e[l],e[w]]=[e[w],e[l]],L(),O(U))},f=t(r,l);d.append(c("div",{className:"list-item"},[c("div",{className:"list-item-head"},[c("span",{className:"list-item-title",text:f}),c("div",{className:"list-item-actions"},[c("button",{className:"btn btn-ghost btn-icon",type:"button","aria-label":`Move ${f} up`,text:"\u2191",disabled:l===0,onclick:()=>u(-1)}),c("button",{className:"btn btn-ghost btn-icon",type:"button","aria-label":`Move ${f} down`,text:"\u2193",disabled:l===e.length-1,onclick:()=>u(1)}),c("button",{className:"btn btn-danger btn-icon",type:"button","aria-label":`Remove ${f}`,text:"\u2715",onclick:()=>{window.confirm(`Remove "${f}"?`)&&(e.splice(l,1),L(),O(U))}})])]),...a(r,l)]))}),e.length<i&&d.append(c("button",{className:"btn btn-ghost btn-small",type:"button",text:`+ ${o}`,onclick:()=>{e.push(s()),L(),O(U)}})),d}function Me(e,t,a,s,i){let o=c("select",{className:"input"},s.map(([d,r])=>c("option",{value:d,text:r})));return o.value=e[t]===void 0?s[0][0]:String(e[t]),o.value!==String(e[t])&&(e[t]=o.value),o.addEventListener("change",()=>{e[t]=o.value,L()}),_e(a,o,i)}function Be(e,t,a,s,i={}){let o=e[t]?Oe(e[t]):"",d=()=>{e[t]&&x.has(e[t])&&(x.delete(e[t]),x.delete(J(e[t])))};return c("div",{className:"group"},[c("p",{className:"field-label",text:a}),o?c("div",{className:"thumbs"},[c("div",{className:"thumb"},[c("img",{src:o,alt:a})])]):null,c("div",{className:"list-item-actions"},[W(o?"Replace image":"Upload image","image/*",async r=>{let l=await $e(r[0],i.name||a,{thumb:!!i.thumb});d(),e[t]=l}),o?c("button",{className:"btn btn-danger btn-small",type:"button",text:"Remove",onclick:()=>{d(),e[t]="",L(),O(U)}}):null]),s?c("p",{className:"hint",text:s}):null])}function Se(e){return(String(e).toLowerCase().match(/\.([a-z0-9]+)$/)||[])[1]||""}async function ca(e){let t=c("dialog",{className:"hs-dialog","aria-label":"Hotspot editor"}),a=c("canvas",{className:"hs-canvas",role:"img","aria-label":"3D model preview"}),s=c("div",{className:"hotspot-layer"}),i=c("div",{className:"hs-list"}),o=c("p",{className:"hint",text:"Loading the model\u2026"}),d=c("div",{className:"hs-stage"},[a,s]),r=null,l=()=>{t.close()};t.append(c("div",{className:"hs-head"},[c("h3",{text:`Hotspots: ${n(e.title)||"model"}`}),c("button",{className:"btn btn-primary btn-small",type:"button",text:"Done",onclick:l})]),c("p",{className:"hint",text:"Click on the model to add a numbered hotspot. Visitors can click a number to read your note. Drag to rotate, scroll to zoom."}),d,o,i),t.addEventListener("close",()=>{r&&r.dispose(),t.remove(),L(),O(U)}),document.body.append(t),t.showModal();let u=()=>{r&&(r.setHotspots(e.hotspots,s,()=>{}),i.replaceChildren(...e.hotspots.map((f,b)=>c("div",{className:"list-item"},[c("div",{className:"list-item-head"},[c("span",{className:"list-item-title",text:`Hotspot ${b+1}`}),c("button",{className:"btn btn-danger btn-icon",type:"button",text:"\u2715","aria-label":`Remove hotspot ${b+1}`,onclick:()=>{e.hotspots.splice(b,1),L(),u()}})]),p(f,"label","Title",{max:60}),p(f,"text","Note",{multiline:!0,max:300})]))))};try{r=(await import("./chunks/viewer-LWGZ2PZL.js")).createViewer(a,{base:"../"});let b=e.file&&x.has(e.file)?x.get(e.file).url:`../${j(e.file)||""}`;await r.loadUrl(b,{format:Se(e.file),unit:e.unit}),r.setAutoRotate(!1),o.textContent="",r.setPicking(({position:w,normal:N})=>{if(e.hotspots.length>=20){o.textContent="Up to 20 hotspots per model.";return}e.hotspots.push({label:`Detail ${e.hotspots.length+1}`,text:"",position:w,normal:N}),L(),u()}),u()}catch(f){o.textContent=f&&f.userMessage||"The model could not be shown."}}function da(e){return c("div",{className:"group"},[c("p",{className:"field-label",text:"3D models (visitors can rotate them on the project page)"}),I({items:e.models,max:e.models.length,addLabel:"",itemLabel:(t,a)=>n(t.title)||`Model ${a+1}`,create:()=>({}),render:t=>[c("p",{className:"hint",text:`File: ${n(t.file).split("/").pop()}`}),c("div",{className:"grid-2"},[p(t,"title","Name shown on the tab",{max:60}),Me(t,"unit","Units used in this file",ft,"Used to show the real size in mm. STL/STEP are usually mm; GLB is usually metres.")]),c("button",{className:"btn btn-ghost btn-small",type:"button",text:`Edit hotspots (${t.hotspots.length})`,onclick:()=>ca(t)})]}),W("Add 3D model file",".glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs",async t=>{for(let a of t.slice(0,6)){let s=await kt(a),i=Se(s);e.models.push({title:a.name.replace(/\.[^.]+$/,"").slice(0,60),file:s,unit:i==="glb"?"m":i==="fbx"?"cm":"mm",hotspots:[]})}},!0),c("p",{className:"hint",text:"GLB, STL, OBJ, FBX, 3MF, PLY, STEP or IGES, up to 50 MB each. Everything on the website is public, so never upload final production files you want to keep private."})])}var ke=[{id:"general",label:"General & SEO",intro:"Site name, logo, and how the site appears in Google and when shared on Facebook or WhatsApp.",render:()=>{let e=$.site,t=Number(e.logoVersion)>0,a=x.has("icon-192.png")?x.get("icon-192.png").url:t?`../icon-192.png?v=${Number(e.logoVersion)}`:"../favicon.svg",s=e.shareImage?Oe(e.shareImage):"";return[c("div",{className:"grid-3"},[p(e,"name","Site name",{max:60}),p(e,"logoAccent","Logo text (green part)",{max:20}),p(e,"logoRest","Logo text (white part)",{max:40})]),c("div",{className:"group"},[c("p",{className:"field-label",text:"Logo / browser tab icon"}),c("div",{className:"logo-preview"},[c("img",{src:a,alt:"Current logo"}),c("div",{},[W("Upload new logo","image/png,image/jpeg,image/webp",i=>oa(i[0])),c("p",{className:"hint",text:"Use a square PNG, at least 512 \xD7 512 px. It is used as the browser tab icon, phone home-screen icon and the logo in the menu bar."})])])]),p(e,"title","Browser tab title",{max:120,hint:"Shown in the browser tab and as the Google result title."}),p(e,"description","Description",{multiline:!0,max:300,hint:"One or two sentences for Google and link previews."}),p(e,"url","Website address",{max:200,spellcheck:!1,placeholder:"https://username.github.io/repository/"}),c("div",{className:"group"},[c("p",{className:"field-label",text:"Share image (shown when the link is shared)"}),s?c("div",{className:"thumbs"},[c("div",{className:"thumb"},[c("img",{src:s,alt:"Share image"})])]):null,W("Upload share image","image/*",async i=>{e.shareImage=await $e(i[0],"share")})]),p(e,"footerText","Footer text",{max:120}),c("h3",{className:"group-title",text:"Google & visitor statistics"}),p(e,"googleVerification","Google Search Console verification code",{max:100,spellcheck:!1,hint:'Optional. In Search Console choose "HTML tag" and paste only the content="\u2026" value here.'}),p(e.analytics,"goatcounter","GoatCounter site code",{max:50,spellcheck:!1,hint:"Optional. Free, cookie-free visitor statistics. Create a site at goatcounter.com and enter only the name, e.g. axelnova."})]}},{id:"hero",label:"Hero (top)",intro:"The first screen visitors see.",render:()=>{let e=$.hero;return[p(e,"badge","Small badge text",{max:60}),c("div",{className:"grid-3"},[p(e,"line1","Heading line 1",{max:30}),p(e,"highlight","Heading line 2 (green)",{max:30}),p(e,"line3","Heading line 3",{max:30})]),p(e,"subtitle","Subtitle",{multiline:!0,max:300}),c("div",{className:"grid-2"},[p(e,"primaryButton","Main button text",{max:30}),p(e,"secondaryButton","Second button text",{max:30})]),c("h3",{className:"group-title",text:"Rotating 3D model in the hero"}),c("p",{className:"hint",text:e.model?`Model: ${e.model.split("/").pop()}`:"No model: an animated shape is shown instead."}),c("div",{className:"list-item-actions"},[W(e.model?"Replace model":"Upload model",".glb,.stl,.obj,.fbx,.3mf,.ply,.step,.stp,.iges,.igs",async t=>{let a=e.model;e.model=await kt(t[0]),e.modelUnit=Se(e.model)==="glb"?"m":Se(e.model)==="fbx"?"cm":"mm",a&&x.has(a)&&x.delete(a)}),e.model?c("button",{className:"btn btn-danger btn-small",type:"button",text:"Remove model",onclick:()=>{x.has(e.model)&&x.delete(e.model),e.model="",L(),O(U)}}):null]),e.model?Me(e,"modelUnit","Units used in this file",ft):null,c("p",{className:"hint",text:"Keep it small (under 5 MB) so the home page stays fast. Phones and slow connections skip loading it automatically."}),c("h3",{className:"group-title",text:"Numbers"}),I({items:e.stats,max:6,addLabel:"Add number",itemLabel:(t,a)=>`${n(t.value)||"?"} ${n(t.label)||`Number ${a+1}`}`,create:()=>({value:"",label:""}),render:t=>[c("div",{className:"grid-2"},[p(t,"value","Value (e.g. 12+)",{max:10}),p(t,"label","Label (e.g. Years)",{max:30})])]})]}},{id:"categories",label:"Categories",intro:"Groups used for the filter buttons above your projects (e.g. 3D Print, CNC & Molds).",render:()=>[I({items:$.categories,max:12,addLabel:"Add category",itemLabel:(e,t)=>n(e.label)||`Category ${t+1}`,create:()=>({id:"",label:""}),render:e=>[p(e,"label","Name",{max:40})]})]},{id:"projects",label:"Projects",intro:"Each project gets its own page with the 3D viewer, story, before/after slider and gallery. The first image is the card cover.",render:()=>[I({items:$.projects,max:60,addLabel:"Add project",itemLabel:(e,t)=>n(e.title)||`Project ${t+1}`,create:()=>({slug:"",title:"",category:$.categories[0]?$.categories[0].id:"",summary:"",client:"",year:String(new Date().getFullYear()),tags:[],images:[],thumb:"",challenge:"",solution:"",result:"",beforeAfter:{},models:[],video:""}),render:e=>{let t=g(e.images),a=e.beforeAfter;return[p(e,"title","Title",{max:80}),c("div",{className:"grid-2"},[Me(e,"category","Category",$.categories.length?$.categories.map(s=>[s.id||ee(s.label),s.label||"(unnamed)"]):[["","No categories yet"]]),p(e,"slug","Page address",{max:60,spellcheck:!1,placeholder:"leave empty to create automatically",hint:"Becomes \u2026/projects/<this>/ . Lowercase letters, numbers and dashes."})]),p(e,"summary","Short summary (card and Google)",{max:160}),c("div",{className:"grid-2"},[p(e,"client","Client (optional)",{max:80}),p(e,"year","Year",{max:10})]),ut(e,"tags","Tools / tags","Separate with commas, e.g. Blender, ZBrush, CNC"),p(e,"challenge","The challenge",{multiline:!0,max:1500}),p(e,"solution","The solution",{multiline:!0,max:1500}),p(e,"result","The result",{multiline:!0,max:1500}),c("p",{className:"field-label",text:"Images"}),c("div",{className:"thumbs"},t.map((s,i)=>c("div",{className:"thumb"},[i===0?c("span",{className:"thumb-badge",text:"Cover"}):null,c("img",{src:Oe(s),alt:`Image ${i+1}`}),c("div",{className:"thumb-actions"},[c("button",{className:"btn btn-ghost btn-icon",type:"button",text:"\u2190","aria-label":`Move image ${i+1} left`,disabled:i===0,onclick:()=>{[t[i-1],t[i]]=[t[i],t[i-1]],L(),O(U)}}),c("button",{className:"btn btn-danger btn-icon",type:"button",text:"\u2715","aria-label":`Remove image ${i+1}`,onclick:()=>{t.splice(i,1),x.has(s)&&(x.delete(s),x.delete(J(s))),L(),O(U)}})])]))),W("Add images","image/*",async s=>{for(let i of s.slice(0,12))t.push(await $e(i,e.title||"project"))},!0),da(e),c("h3",{className:"group-title",text:"Before / after slider (optional)"}),p(a,"title","Heading",{max:60,placeholder:"Clay model vs final render"}),c("div",{className:"grid-2"},[p(a,"beforeLabel","Left label",{max:30,placeholder:"Before"}),p(a,"afterLabel","Right label",{max:30,placeholder:"After"})]),c("div",{className:"grid-2"},[Be(a,"before","Before image","Use the same size and angle for both images.",{name:"before"}),Be(a,"after","After image","",{name:"after"})]),p(e,"video","YouTube video link (optional)",{max:200,spellcheck:!1,placeholder:"https://www.youtube.com/watch?v=\u2026",hint:"Loads only when a visitor clicks play."})]}})]},{id:"industries",label:"Who I Work With",intro:"Client types shown on the home page, so visitors quickly see you work with people like them.",render:()=>[I({items:$.industries,max:12,addLabel:"Add client type",itemLabel:(e,t)=>n(e.title)||`Client type ${t+1}`,create:()=>({icon:"\u25C8",title:"",text:""}),render:e=>[c("div",{className:"grid-2"},[p(e,"title","Title",{max:60}),p(e,"icon","Icon (emoji or symbol)",{max:4})]),p(e,"text","Description",{multiline:!0,max:300})]})]},{id:"process",label:"Process",intro:"The steps from first message to delivered files.",render:()=>[I({items:$.process,max:8,addLabel:"Add step",itemLabel:(e,t)=>`${t+1}. ${n(e.title)||"Step"}`,create:()=>({title:"",text:""}),render:e=>[p(e,"title","Title",{max:60}),p(e,"text","Description",{multiline:!0,max:300})]})]},{id:"faq",label:"FAQ",intro:"Answers to questions clients ask before hiring you. Remove all to hide the section.",render:()=>[I({items:$.faq,max:30,addLabel:"Add question",itemLabel:(e,t)=>n(e.q)||`Question ${t+1}`,create:()=>({q:"",a:""}),render:e=>[p(e,"q","Question",{max:200}),p(e,"a","Answer",{multiline:!0,max:1500})]})]},{id:"blog",label:"Blog",intro:'Helpful articles bring clients from Google. Formatting: ## Heading, ### Subheading, - bullet, 1. number, **bold**, [text](https://link), and use "Insert image" for pictures.',render:()=>[I({items:$.posts,max:100,addLabel:"Add article",itemLabel:(e,t)=>n(e.title)||`Article ${t+1}`,create:()=>({slug:"",title:"",date:new Date().toISOString().slice(0,10),excerpt:"",cover:"",coverThumb:"",body:""}),render:e=>[p(e,"title","Title",{max:120}),c("div",{className:"grid-2"},[p(e,"date","Date",{type:"date",max:10}),p(e,"slug","Page address",{max:60,spellcheck:!1,placeholder:"leave empty to create automatically"})]),p(e,"excerpt","Short summary (list and Google)",{multiline:!0,max:300}),Be(e,"cover","Cover image","",{name:"cover",thumb:!0}),p(e,"body","Article text",{multiline:!0,max:3e4}),W("Insert image into text","image/*",async t=>{let a=await $e(t[0],"blog",{thumb:!1});e.body=`${n(e.body).replace(/\s+$/,"")}

![Describe the image](${a})
`})]})]},{id:"about",label:"About & Skills",intro:"Your introduction and software skills.",render:()=>{let e=$.about;return[c("div",{className:"grid-2"},[p(e,"firstName","First name",{max:40}),p(e,"lastName","Last name (green)",{max:40})]),p(e,"bio","Bio",{multiline:!0,max:1e3}),p(e,"location","Location",{max:80}),p(e,"skillsTitle","Skills heading",{max:60}),I({items:e.skills,max:20,addLabel:"Add skill",itemLabel:(t,a)=>n(t.name)||`Skill ${a+1}`,create:()=>({name:"",level:80}),render:t=>[c("div",{className:"grid-2"},[p(t,"name","Software",{max:40}),p(t,"level","Level (0\u2013100)",{type:"number",max:3})])]})]}},{id:"services",label:"Services",intro:"What you offer.",render:()=>[I({items:$.services,max:12,addLabel:"Add service",itemLabel:(e,t)=>n(e.title)||`Service ${t+1}`,create:()=>({icon:"\u25C8",title:"",text:"",deliverables:[]}),render:e=>[c("div",{className:"grid-2"},[p(e,"title","Title",{max:60}),p(e,"icon","Icon symbol",{max:4,hint:"One symbol, e.g. \u25C8 \u25C9 \u25CD \u25C7 \u2605"})]),p(e,"text","Description",{multiline:!0,max:400}),ut(e,"deliverables","What the client receives (optional)","Separate with commas, e.g. STL, 3MF, OBJ")]})]},{id:"testimonials",label:"Testimonials",intro:"Only publish real reviews from real clients. Remove all of them to hide this section.",render:()=>[I({items:$.testimonials,max:12,addLabel:"Add testimonial",itemLabel:(e,t)=>n(e.name)||`Testimonial ${t+1}`,create:()=>({quote:"",name:"",role:""}),render:e=>[p(e,"quote","Quote",{multiline:!0,max:600}),c("div",{className:"grid-2"},[p(e,"name","Name",{max:60}),p(e,"role","Role and company",{max:100})])]})]},{id:"contact",label:"Contact & Social",intro:"Contact details and social media links.",render:()=>{let e=$.contact;return[c("div",{className:"grid-3"},[p(e,"heading1","Heading line 1",{max:30}),p(e,"heading2","Heading line 2 (green)",{max:30}),p(e,"heading3","Heading line 3",{max:30})]),p(e,"intro","Short intro above the form",{multiline:!0,max:400}),c("div",{className:"grid-2"},[p(e,"email","Email address",{type:"email",max:254,spellcheck:!1}),p(e,"location","Location",{max:80})]),p(e,"whatsapp","WhatsApp number",{max:20,spellcheck:!1,hint:"With country code, digits only, e.g. 8801XXXXXXXXX. Leave empty to hide."}),c("h3",{className:"group-title",text:"Social links"}),I({items:$.social,max:12,addLabel:"Add link",itemLabel:(t,a)=>n(t.label)||`Link ${a+1}`,create:()=>({label:"",url:"https://"}),render:t=>[c("div",{className:"grid-2"},[p(t,"label","Name",{max:30}),p(t,"url","Full address",{max:300,spellcheck:!1,placeholder:"https://"})])]})]}},{id:"email",label:"Email (EmailJS)",intro:"Messages from the contact form are delivered to your inbox through EmailJS.",render:()=>{let e=$.emailjs,t=c("p",{className:"status",role:"status","aria-live":"polite"}),a=c("button",{className:"btn btn-ghost btn-small",type:"button",text:"Send a test email",onclick:async()=>{let s=n(e.publicKey).trim(),i=n(e.serviceId).trim(),o=n(e.templateId).trim();if(!s||!i||!o){t.textContent="Fill in all three values first.",t.className="status is-error";return}a.disabled=!0,t.textContent="Sending test\u2026",t.className="status";try{let d=Z($.contact.email)?$.contact.email:"admin@example.com";await Ye.send(i,o,{name:"Admin panel test",from_name:"Admin panel test",email:d,from_email:d,reply_to:d,title:"Test message",subject:"Test message",project_type:"Test",budget:"-",deadline:"-",reference:"-",page:"/admin/",message:"This is a test message from your website admin panel. If you received it, the contact form works.",time:new Date().toLocaleString("en-GB")},{publicKey:s}),t.textContent="Test email sent! Check your inbox (and spam folder). Remember to publish your changes.",t.className="status is-success"}catch(d){let r=d&&(d.text||d.message)||"Unknown error";t.textContent=`EmailJS returned an error: ${r}. Check the three values and your EmailJS settings.`,t.className="status is-error"}finally{a.disabled=!1}}});return[c("div",{className:"notice notice-info"},[c("strong",{text:"Setup (one time):"}),c("ol",{},[c("li",{text:"Create a free account at emailjs.com and add an Email Service (e.g. Gmail). Copy its Service ID."}),c("li",{text:'Create an Email Template. Use {{name}}, {{email}}, {{title}}, {{project_type}}, {{budget}}, {{deadline}}, {{reference}}, {{message}} and {{time}} in it, and set "Reply To" to {{email}}. Copy its Template ID.'}),c("li",{text:"Open Account \u2192 General and copy your Public Key."}),c("li",{text:"Open Account \u2192 Security and add your website domain to the allowed list, so nobody else can use your keys."})])]),p(e,"publicKey","Public key",{max:100,spellcheck:!1}),c("div",{className:"grid-2"},[p(e,"serviceId","Service ID",{max:100,spellcheck:!1,placeholder:"service_xxxxxxx"}),p(e,"templateId","Template ID",{max:100,spellcheck:!1,placeholder:"template_xxxxxxx"})]),c("p",{className:"hint",text:"These three values are public by design (EmailJS is made for websites). Never paste your EmailJS Private Key here."}),a,t]}}],pt=["general","hero","categories","projects","industries","services","process","blog","faq","about","testimonials","contact","email"];ke.sort((e,t)=>pt.indexOf(e.id)-pt.indexOf(t.id));function ht(e){let t=document.getElementById("errorBox");if(t&&t.remove(),!e.length)return;let a=c("div",{className:"notice notice-error",id:"errorBox",role:"alert"},[c("strong",{text:"Please fix these before publishing:"}),c("ul",{},e.map(s=>c("li",{text:`\u2022 ${s}`})))]);y("editor").prepend(a),a.scrollIntoView({block:"start"})}function O(e){let t=ke.find(i=>i.id===e)||ke[0];U=t.id;let a=y("editor"),s=window.scrollY;a.replaceChildren(c("h2",{text:t.label}),c("p",{className:"section-intro",text:t.intro}),...t.render().filter(Boolean)),document.querySelectorAll("#sectionNav button").forEach(i=>{i.dataset.id===t.id?i.setAttribute("aria-current","page"):i.removeAttribute("aria-current")}),window.scrollTo(0,s)}function ma(){y("loginView").hidden=!0,y("appView").hidden=!1,y("sectionNav").replaceChildren(...ke.map(e=>c("li",{},[c("button",{type:"button",text:e.label,dataset:{id:e.id},onclick:()=>{O(e.id),window.scrollTo(0,0),y("editor").focus()}})]))),O("general"),L()}y("loginForm").addEventListener("submit",async e=>{e.preventDefault();let t={owner:y("ghOwner").value.trim(),repo:y("ghRepo").value.trim(),branch:y("ghBranch").value.trim()||"main",token:y("ghToken").value.trim()};if(!/^[A-Za-z0-9-]{1,39}$/.test(t.owner)){V("Enter a valid GitHub username.","error");return}if(!/^[A-Za-z0-9._-]{1,100}$/.test(t.repo)||t.repo.includes("..")){V("Enter a valid repository name.","error");return}if(!/^[A-Za-z0-9._\-/]{1,200}$/.test(t.branch)||t.branch.includes("..")){V("Enter a valid branch name.","error");return}if(!/^[A-Za-z0-9_]{20,255}$/.test(t.token)){V("Enter your GitHub access token.","error");return}let a=y("loginBtn");a.disabled=!0,V("Signing in\u2026");try{if(we&&$){if(!S||t.owner!==S.owner||t.repo!==S.repo||t.branch!==S.branch){V(`To keep your unpublished changes, sign in to ${S.owner}/${S.repo} (${S.branch}) again.`,"error");return}S=t,await R(D());try{y("ghRemember").checked&&sessionStorage.setItem("admin_session",JSON.stringify(t))}catch{}we=!1,y("loginView").hidden=!0,y("appView").hidden=!1,_("Signed in again. You can publish now.","success")}else await wt(t,y("ghRemember").checked);y("ghToken").value=""}catch(s){S=null,V(Ue(s),"error")}finally{a.disabled=!1}});y("publishBtn").addEventListener("click",la);y("logoutBtn").addEventListener("click",()=>{Ge()&&!window.confirm("You have unpublished changes. Sign out anyway?")||(x.clear(),$=null,ta())});(async()=>{let e=null;try{e=JSON.parse(sessionStorage.getItem("admin_session")||"null")}catch{e=null}if(e&&e.token)try{await wt(e,!0);return}catch(t){S=null,xe(Ue(t));return}xe()})();
