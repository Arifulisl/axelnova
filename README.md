# Axel Nova Portfolio: সেটআপ গাইড

এই ফোল্ডারে আছে পুরো ওয়েবসাইট (English), admin panel, logo/favicon, আর ঠিকমতো কাজ করা EmailJS contact form।

## ০. নতুন version আপলোড করলে সেটিং হারিয়ে যায় কেন, আর কী করবে

তোমার সব সেটিং, ছবি ও লেখা থাকে `data/content.json`, `images/`, `models/` এবং admin-এর তৈরি করা পেজগুলোতে (`index.html`, `projects/`, `blog/`, `404.html`, `sitemap.xml`, logo/icon)। পুরো zip আবার আপলোড করলে এগুলো sample দিয়ে বদলে যায়।

**নিয়ম:**
1. প্রথমবার ছাড়া কখনো পুরো zip আপলোড করবে না। আমি আলাদা **`axelnova-update.zip`** দেব, তাতে শুধু code আছে (`assets/`, `admin/`, `_source/`)। তোমার সেটিং ওতে নেই।
2. Update zip-এর ফাইলগুলো GitHub-এ আপলোড করো (পুরনো একই নামের ফাইল বদলে যাবে)।
3. এরপর **Admin → Sign in → Publish changes** চাপো। এতে তোমার আসল সেটিং দিয়ে সব পেজ নতুন code অনুযায়ী আবার তৈরি হয়। (কিছু না বদলালেও Publish চাপতে হবে।)

## ১. GitHub-এ আপলোড (শুধু প্রথমবার)

1. `axelnova` repository খোলো। পুরনো `index.html` ফাইলটা মুছে দাও।
2. **Add file → Upload files**-এ যাও। এই zip-এর **ভেতরের সব ফাইল ও ফোল্ডার** টেনে এনে ছাড়ো। `index.html` যেন repo-র একদম root-এ থাকে।
3. **Commit changes** চাপো।
4. **Settings → Pages**-এ গিয়ে Source হিসেবে **Deploy from a branch** বেছে নাও, তারপর Branch `main` আর folder `/ (root)` দাও।
5. ১–২ মিনিট পর site দেখা যাবে: https://arifulisl.github.io/axelnova/

## ২. Admin panel-এর জন্য token বানানো (একবারই করতে হবে)

GitHub Pages-এ কোনো server নেই। তাই site-এর ভেতরে password রাখলে সেটা কখনো নিরাপদ হতো না। এর বদলে admin panel-এ ঢুকতে GitHub-এর নিজের **access token** লাগে।

1. GitHub-এ যাও: **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**।
2. Token-এর সেটিংস:
   - **Token name**: `axelnova admin`
   - **Expiration**: 90 days (মেয়াদ শেষ হলে নতুন token বানিয়ে নিও)
   - **Repository access**: *Only select repositories*, তারপর শুধু `axelnova`
   - **Permissions → Repository permissions → Contents**: **Read and write**। অন্য কোনো permission দিও না।
3. Token-টা copy করে কোনো নিরাপদ জায়গায় রাখো, যেমন password manager বা নিজের notes। **কাউকে দেবে না।**

## ৩. Admin panel ব্যবহার

1. খোলো: https://arifulisl.github.io/axelnova/admin/
2. Username `arifulisl`, repository `axelnova`, branch `main`, আর token দিয়ে **Sign in** করো।
3. বাঁ দিকের মেনু থেকে যা যা বদলানো যায়:
   - **General**: নাম, logo/favicon, SEO, Google verification code, GoatCounter (visitor statistics)
   - **Hero**: হোম পেজের লেখা, ঘোরানো 3D model, সংখ্যা
   - **Categories**: প্রজেক্ট filter-এর গ্রুপ (3D Print, CNC & Molds…)
   - **Projects**: প্রতিটা প্রজেক্টের নিজস্ব পেজ হয়। ছবি, 3D model (GLB, STL, OBJ, FBX, 3MF, PLY, STEP, IGES), model-এর ওপর hotspot বসানো, Before/After ছবি, YouTube ভিডিও, Challenge/Solution/Result
   - **Who I Work With, Services, Process, FAQ**: হোম পেজের সেকশন
   - **Blog**: আর্টিকেল লেখা (Google থেকে client আনে)
   - **About, Testimonials, Contact, Email**
4. সব বদলানো শেষ হলে **Publish changes** চাপো। ১–২ মিনিটে site update হবে। Publish করলে প্রতিটা প্রজেক্ট ও ব্লগ পেজ, sitemap.xml আর Google-এর জন্য তথ্য নিজে থেকে নতুন করে তৈরি হয়।

কোনো ভুল তথ্য দিলে (ভুল email, `https://` ছাড়া link, একই page address দুইবার ইত্যাদি) admin panel publish করতে দেবে না, আর কী ঠিক করতে হবে সেটা দেখিয়ে দেবে।

**Hotspot কীভাবে বসাবে:** Projects → প্রজেক্ট খোলো → model-এর নিচে **Edit hotspots** → ছবিতে model-এর যেখানে চাও সেখানে click করো → নাম ও লেখা দাও → **Done**।

**3D file নিয়ে সাবধান:** ওয়েবসাইটের সব file public, যে কেউ download করতে পারে। ক্লায়েন্টের চূড়ান্ত production STL/STEP/CNC file এখানে দিও না। দেখানোর জন্য হালকা/ছোট version দাও। এক file সর্বোচ্চ 50 MB।

## ৪. EmailJS সেটআপ (contact form চালু করতে)

1. https://www.emailjs.com-এ একটা free account খোলো।
2. **Email Services → Add New Service**-এ গিয়ে Gmail connect করো, তারপর **Service ID** copy করো।
3. **Email Templates → Create New Template**-এ গিয়ে template বানাও:
   - **Subject**: `{{title}}`
   - **Content**: `From: {{name}} ({{email}})`, `Project type: {{project_type}}`, `Budget: {{budget}}`, `Deadline: {{deadline}}`, `Reference: {{reference}}`, `Time: {{time}}` এবং `{{message}}`
   - **To Email**: তোমার নিজের email
   - **Reply To**: `{{email}}`
   - তারপর **Template ID** copy করো।
4. **Account → General**-এ গিয়ে **Public Key** copy করো।
5. **Account → Security**-তে:
   - allowed domain-এ `arifulisl.github.io` যোগ করো, যাতে অন্য কেউ তোমার key ব্যবহার করতে না পারে।
   - spam আটকাতে চাইলে এখানে rate limit-ও চালু করতে পারো।
6. Admin panel খুলে **Email (EmailJS)** section-এ তিনটা মান বসাও। **Send a test email** চাপলে inbox-এ test mail আসবে। তারপর **Publish changes** চাপো।

Template-এ `{{{ }}}` (তিনটা bracket) ব্যবহার করো না, সবসময় `{{ }}` ব্যবহার করো। EmailJS-এর **Private Key** কোথাও বসাবে না।

## ৫. নিরাপত্তা নিয়ে যা জানা দরকার

- **Site-এ কোনো গোপন তথ্য নেই।** EmailJS-এর public key আসলেই public থাকার জন্য বানানো, আর GitHub token শুধু তোমার কাছে থাকে।
- **Token কখনো file-এ save হয় না।** "Keep me signed in" টিক দিলে token শুধু ওই browser tab বন্ধ না হওয়া পর্যন্ত থাকে।
- **Token হারালে বা কেউ জেনে গেলে:** GitHub → Settings → Developer settings থেকে সাথে সাথে **Revoke** করো।
- **একই account-এর অন্য site-এর ব্যাপারে সাবধান।** `arifulisl.github.io`-এর অধীনে থাকা তোমার সব GitHub Pages site browser-এর চোখে একই "origin"। তাই এই account-এর অন্য কোনো repo-তে অচেনা কারো দেওয়া JavaScript রাখবে না।
- **Site-এর নিরাপত্তা ব্যবস্থা:**
  - সব লেখা নিরাপদ পদ্ধতিতে দেখানো হয়, তাই XSS করা যায় না।
  - কড়া Content-Security-Policy আছে।
  - `javascript:` বা `data:` ধরনের link বাদ পড়ে যায়।
  - Contact form-এ spam আটকানোর জন্য honeypot, cooldown আর ঘণ্টায় সর্বোচ্চ ৫টা message-এর সীমা আছে।
  - Admin panel অন্য কোনো site-এর frame-এর ভেতরে খুলবে না।

## ৬. Google-এ আসার জন্য (একবারের কাজ)

1. https://search.google.com/search-console খোলো → **URL prefix** দিয়ে `https://arifulisl.github.io/axelnova/` যোগ করো → **HTML tag** পদ্ধতি বেছে নাও → `content="…"` এর ভেতরের কোডটুকু admin → General → *Google Search Console verification code*-এ বসিয়ে Publish করো → Search Console-এ **Verify** চাপো।
2. Search Console → **Sitemaps** → `sitemap.xml` দাও।
3. নিজের **Google Business Profile** খুলে ওয়েবসাইটের link দাও (এটা তোমাকেই করতে হবে)।
4. Visitor গোনার জন্য https://www.goatcounter.com-এ free site খুলে নামটা (যেমন `axelnova`) admin → General → *GoatCounter site code*-এ দাও। কোনো cookie লাগে না।

## ৭. যা sample, সেগুলো বদলে নাও

নতুন সাইটে **sample** content আছে, যেটা তুমি admin থেকে বদলাবে:
- দুইটা sample প্রজেক্ট (প্রাচীন মুদ্রার CNC relief আর Twisted Hex Container) এবং তাদের লেখা ("Sample text…")
- sample Before/After (Clay vs Final), sample hotspot
- দুইটা sample Testimonial ("Client Name"), দুইটা sample blog post, FAQ-র payment উত্তর
- Hero-র সংখ্যা (10+ formats, 24h reply, 100% print-ready) — যা সত্যি নয় সেটা বদলাও
- Social link-গুলো

## ৮. Phone-এ AR ("View in AR")

AR বাটন শুধু প্রজেক্টের hosted model-এ আসে: iPhone-এ (Safari) আর Android-এ (Chrome, GLB model হলে)। এটা আমি real phone-এ পরীক্ষা করতে পারিনি, তাই site চালু হলে নিজের phone-এ একবার চেপে দেখো।

## ৯. Code বদলাতে চাইলে (developer-দের জন্য)

Source code `_source/`-এ। GitHub Pages এই folder publish করে না। Repo-র root-এ:

```
cp _source/package.json . && npm install && node _source/build.mjs
```

এতে JS build হয় এবং সব পেজ `data/content.json` থেকে আবার তৈরি হয়।
