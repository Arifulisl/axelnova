# Axel Nova Portfolio: সেটআপ গাইড

এই ফোল্ডারে আছে পুরো ওয়েবসাইট (English), admin panel, logo/favicon, আর ঠিকমতো কাজ করা EmailJS contact form।

## ১. GitHub-এ আপলোড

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
3. Admin panel থেকে যা যা বদলানো যায়:
   - লেখা
   - project-এর ছবি (upload করলে নিজে থেকেই ছোট WebP-তে convert হয়)
   - logo/favicon
   - 3D model
   - EmailJS key
   - social link
   - SEO-র তথ্য
4. সব বদলানো শেষ হলে **Publish changes** চাপো। ১–২ মিনিটের মধ্যে site update হয়ে যাবে।

কোনো ভুল তথ্য দিলে (ভুল email, `https://` ছাড়া link, ইত্যাদি) admin panel publish করতে দেবে না, আর কী ঠিক করতে হবে সেটা দেখিয়ে দেবে।

## ৪. EmailJS সেটআপ (contact form চালু করতে)

1. https://www.emailjs.com-এ একটা free account খোলো।
2. **Email Services → Add New Service**-এ গিয়ে Gmail connect করো, তারপর **Service ID** copy করো।
3. **Email Templates → Create New Template**-এ গিয়ে template বানাও:
   - **Subject**: `New message: {{title}}`
   - **Content**: `From: {{name}} ({{email}})` এবং `{{message}}`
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

## ৬. Content নিয়ে একটা কথা

Template থেকে আসা কিছু তথ্য এখনো আছে: "12+ Years, 200+ Projects, 40+ Clients", testimonial, আর social link-গুলো (`/axelnova`)। এগুলো তোমার আসল তথ্য দিয়ে বদলে নাও, নয়তো মুছে দাও। সব testimonial মুছে দিলে ওই section নিজে থেকেই লুকিয়ে যাবে।

## ৭. Code বদলাতে চাইলে (developer-দের জন্য)

Source code আছে `_source/`-এ। GitHub Pages এই folder publish করে না। Code বদলানোর পর repo-র root-এ এই command-গুলো চালাও:

```
cp _source/package.json . && npm install && node _source/build.mjs
```

এতে `assets/js/` আবার build হবে।
