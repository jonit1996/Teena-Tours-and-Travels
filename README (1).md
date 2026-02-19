# 🚕 TEENA TOURIST & TRAVELS — Website Edit Guide
## A complete guide to customize your website

---

## 📁 FILE STRUCTURE

```
teena-travels/
├── index.html       ← Home Page
├── about.html       ← About Us Page
├── services.html    ← Services & Tour Packages
├── contact.html     ← Contact / Booking Form
├── style.css        ← ALL visual styling (colors, fonts, layout)
├── script.js        ← All interactive functionality
└── images/          ← (Create this folder to add your own images)
    ├── hero1.jpg
    ├── hero2.jpg
    ├── taxi-service.jpg
    └── ...
```

---

## 🎨 HOW TO CHANGE COLORS

**Open `style.css` and find the `:root` section at the very top:**

```css
:root {
  --color-red:        #C0392B;   /* Main brand red  ← Change this */
  --color-blue:       #1A3A6B;   /* Main brand blue ← Change this */
  --color-yellow:     #F4C430;   /* Taxi yellow     ← Change this */
  ...
}
```

Change any hex code — the entire site updates automatically! For example:
- Brighter red: `#E74C3C`
- Darker blue: `#0D2647`  
- Golden yellow: `#FFC107`

---

## 🏢 HOW TO CHANGE THE LOGO

The logo appears in `header` in all 4 HTML files. Search for `logo-wrap` in any HTML file.

**Option 1: Change the logo text/name:**
```html
<div class="logo-name">Teena Tourist</div>     ← Your company name
<div class="logo-sub">& Travels</div>           ← Tagline
```

**Option 2: Replace emoji with an image:**
```html
<!-- Find this: -->
<div class="logo-icon">🚕</div>

<!-- Replace with: -->
<div class="logo-icon">
  <img src="images/logo.png" alt="Logo" style="width:52px;height:52px;border-radius:50%">
</div>
```

**Option 3: Use a full logo image (no text):**
```html
<!-- Replace the entire logo-wrap content with: -->
<a href="index.html" class="logo-wrap">
  <img src="images/full-logo.png" alt="Teena Tourist & Travels" style="height:52px">
</a>
```

---

## 📞 HOW TO CHANGE PHONE NUMBER

**In `script.js`, find SITE_CONFIG at the top:**
```javascript
const SITE_CONFIG = {
  WA_NUMBER: "919876543210",   // ← WhatsApp (country code + number, no +)
  PHONE:     "+91 98765 43210", // ← Display number
};
```

**Also replace in all HTML files:**  
Use Find & Replace (Ctrl+H) to replace `+91 98765 43210` with your number.

---

## 🏙️ HOW TO CHANGE ADDRESS & CONTACT INFO

In `contact.html`, find this comment: `✏️ EDIT: Change your office address here`  
In footer (all pages), find the `footer-contact-item` sections.

---

## 🖼️ HOW TO ADD REAL IMAGES

**Hero Slider** (in `index.html`):  
Find each `.slide-bg` div and add a background-image:
```html
<!-- Find: -->
<div class="slide-bg" style="background: linear-gradient(...)">

<!-- Change to: -->
<div class="slide-bg" style="background-image: url('images/hero1.jpg'); background-size:cover; background-position:center">
```

**Service Cards:**  
Find the emoji placeholder divs inside `.service-img` and replace with:
```html
<img src="images/taxi-service.jpg" alt="Taxi Service">
```

---

## 📦 HOW TO ADD/EDIT TOUR PACKAGES

In `services.html` or `index.html`, find a `.pkg-card` and copy-paste it:
```html
<div class="pkg-card">
  <div class="pkg-img">
    <div class="pkg-img-placeholder" style="background:linear-gradient(135deg,#YOUR_COLOR1,#YOUR_COLOR2)">
      🏖️  <!-- Emoji representing destination -->
    </div>
    <span class="pkg-price-tag">From ₹X,XXX</span>
  </div>
  <div class="pkg-body">
    <div class="pkg-meta">
      <span><i class="fas fa-clock"></i> X Days / Y Nights</span>
      <span><i class="fas fa-users"></i> Up to 6</span>
    </div>
    <h3>Package Name</h3>
    <p>Highlight 1 • Highlight 2 • Highlight 3</p>
    <div class="pkg-footer">
      <a href="contact.html" class="btn btn-red" style="padding:8px 18px;font-size:0.8rem">Enquire Now</a>
      <span style="font-size:0.8rem">★ 4.8</span>
    </div>
  </div>
</div>
```

---

## 🔧 HOW TO CHANGE HERO SLIDER TEXT

In `index.html`, find each `<div class="slide">` and edit:
```html
<span class="slide-tag">YOUR BADGE TEXT</span>
<h1 class="slide-title">Main Heading<br><span>Highlighted Part</span></h1>
<p class="slide-desc">Description text here</p>
```

**To add more slides:** Copy a complete `<div class="slide">...</div>` block and:
1. Paste it before the closing `</section>` of the hero
2. Add a new `<button class="slider-dot">` in the dots section

---

## 💬 HOW TO CHANGE WHATSAPP NUMBER

In `script.js`:
```javascript
WA_NUMBER: "919876543210",  // Replace with your number (91 = India code)
```

Also update all `href="https://wa.me/919876543210"` links in HTML files.

---

## 📧 HOW TO CONNECT THE CONTACT FORM TO EMAIL

The form currently opens WhatsApp. To send email instead:
1. Sign up at **Formspree.io** (free)
2. Add `action="https://formspree.io/f/YOUR_ID"` and `method="POST"` to the `<form>` tag
3. Remove the WhatsApp submit logic from `script.js`

---

## 🌐 HOW TO CHANGE THE GOOGLE MAP

In `contact.html`, find the `<iframe>` with `maps.google.com`:
1. Go to **Google Maps** → Search your address
2. Click **Share** → **Embed a map** → Copy the entire `<iframe>` code
3. Replace the existing `<iframe>` in contact.html

---

## 📊 HOW TO CHANGE THE STATISTICS (Counter Numbers)

In `index.html`, find the `.stat-number` elements:
```html
<div class="stat-number" data-count="5000" data-suffix="+">0+</div>
<!--                        ↑ End value      ↑ Symbol after number -->
```
Change `data-count` to your number and `data-suffix` to any symbol.

---

## ⏱️ HOW TO CHANGE SLIDER AUTO-SPEED

In `script.js`:
```javascript
SLIDE_INTERVAL: 5000,  // ← milliseconds (5000 = 5 seconds)
```

---

## 🎯 NAVIGATION — HOW TO ADD NEW PAGES

1. Create `newpage.html` (copy any existing page as template)
2. In all 4 HTML files, add a nav item:
```html
<li><a href="newpage.html">New Page</a></li>
```

---

## 🖥️ DEPLOYMENT

To go live:
1. Upload all files to your hosting (cPanel → File Manager or FTP)
2. Make sure `style.css` and `script.js` are in the same folder as HTML files
3. Your domain should point to `index.html`

**Recommended Hosting:** Hostinger, GoDaddy, cPanel-based hosting  
**Domain Suggestion:** teenatravels.com / teenatourist.com

---

*Built with HTML5 + CSS3 + Vanilla JS — No framework dependency. Fast loading, mobile-responsive, SEO-friendly.*
