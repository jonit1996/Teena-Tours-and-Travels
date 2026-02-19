/* ============================================================
   TEENA TOURIST AND TRAVELS — Main JavaScript
   ============================================================
   
   HOW TO EDIT:
   - Slider timing: change SLIDE_INTERVAL (ms)
   - Phone number for WhatsApp: change WA_NUMBER
   ============================================================ */

"use strict";

/* ── SITE CONFIG ────────────────────────────────────────────── */
const SITE_CONFIG = {
  SLIDE_INTERVAL : 5000,          // Hero slider auto-advance (ms)
  WA_NUMBER      : "919876543210", // WhatsApp number (no +, no spaces)
  PHONE          : "+91 98765 43210",
};

/* ── DOM READY ──────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initHeroSlider();
  initScrollAnimations();
  initScrollTop();
  initTestimonialsSlider();
  initBookingForm();
  initCounters();
  setActiveNav();
});

/* ============================================================
   NAVBAR
   ============================================================ */
function initNavbar() {
  const header    = document.querySelector("header");
  const hamburger = document.querySelector(".hamburger");
  const navLinks  = document.querySelector(".nav-links");

  // Sticky shadow on scroll
  window.addEventListener("scroll", () => {
    header && header.classList.toggle("scrolled", window.scrollY > 60);
  });

  // Mobile hamburger
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("open");
      navLinks.classList.toggle("open");
    });

    // Close nav when a link is clicked (mobile)
    navLinks.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        hamburger.classList.remove("open");
        navLinks.classList.remove("open");
      });
    });
  }
}

/* ── Highlight current page nav link ── */
function setActiveNav() {
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links > li > a").forEach(a => {
    const href = a.getAttribute("href");
    if (href && (href === current || href.includes(current))) {
      a.classList.add("active");
    }
  });
}

/* ============================================================
   HERO SLIDER
   ============================================================ */
function initHeroSlider() {
  const slides   = document.querySelectorAll(".slide");
  const dots     = document.querySelectorAll(".slider-dot");
  const prevBtn  = document.querySelector(".slider-prev");
  const nextBtn  = document.querySelector(".slider-next");

  if (!slides.length) return;

  let current  = 0;
  let timer    = null;

  function goTo(n) {
    slides[current].classList.remove("active");
    dots[current]  && dots[current].classList.remove("active");
    current = (n + slides.length) % slides.length;
    slides[current].classList.add("active");
    dots[current]  && dots[current].classList.add("active");
  }

  function autoplay() {
    timer = setInterval(() => goTo(current + 1), SITE_CONFIG.SLIDE_INTERVAL);
  }

  function resetTimer() {
    clearInterval(timer);
    autoplay();
  }

  prevBtn && prevBtn.addEventListener("click", () => { goTo(current - 1); resetTimer(); });
  nextBtn && nextBtn.addEventListener("click", () => { goTo(current + 1); resetTimer(); });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => { goTo(i); resetTimer(); });
  });

  autoplay();
}

/* ============================================================
   SCROLL-TRIGGERED ANIMATIONS
   ============================================================ */
function initScrollAnimations() {
  const els = document.querySelectorAll(".animate-on-scroll");
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("animated");
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach(el => observer.observe(el));
}

/* ============================================================
   SCROLL TO TOP BUTTON
   ============================================================ */
function initScrollTop() {
  const btn = document.getElementById("scrollTop");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 400);
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ============================================================
   TESTIMONIALS SLIDER
   ============================================================ */
function initTestimonialsSlider() {
  const track    = document.querySelector(".testimonials-track");
  const prevBtn  = document.querySelector(".testi-prev");
  const nextBtn  = document.querySelector(".testi-next");
  if (!track) return;

  let offset = 0;
  const cards  = track.querySelectorAll(".testimonial-card");
  const visible = window.innerWidth > 900 ? 3 : window.innerWidth > 600 ? 2 : 1;
  const maxOffset = Math.max(0, cards.length - visible);

  function updateTrack() {
    const cardWidth = (track.parentElement.offsetWidth + 24) / visible;
    track.style.transform = `translateX(-${offset * cardWidth}px)`;
  }

  prevBtn && prevBtn.addEventListener("click", () => {
    if (offset > 0) { offset--; updateTrack(); }
  });

  nextBtn && nextBtn.addEventListener("click", () => {
    if (offset < maxOffset) { offset++; updateTrack(); }
  });
}

/* ============================================================
   ANIMATED COUNTERS
   ============================================================ */
function initCounters() {
  const counters = document.querySelectorAll(".stat-number[data-count]");
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el    = e.target;
      const target = +el.getAttribute("data-count");
      const suffix = el.getAttribute("data-suffix") || "";
      let count = 0;
      const step = Math.ceil(target / 60);

      const tick = setInterval(() => {
        count = Math.min(count + step, target);
        el.textContent = count + suffix;
        if (count >= target) clearInterval(tick);
      }, 30);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* ============================================================
   BOOKING FORM
   ============================================================ */
function initBookingForm() {
  const form = document.querySelector(".booking-bar form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const from  = form.querySelector("[name='from']")?.value?.trim();
    const to    = form.querySelector("[name='to']")?.value?.trim();
    const date  = form.querySelector("[name='date']")?.value;
    const vtype = form.querySelector("[name='vehicle']")?.value;

    if (!from || !to || !date) {
      showToast("Please fill in all required fields.", "error");
      return;
    }

    const msg = encodeURIComponent(
      `Hello Teena Tourist & Travels!\n\nBooking Request:\nFrom: ${from}\nTo: ${to}\nDate: ${date}\nVehicle: ${vtype || "Any"}\n\nPlease confirm availability.`
    );
    window.open(`https://wa.me/${SITE_CONFIG.WA_NUMBER}?text=${msg}`, "_blank");
  });
}

/* ============================================================
   CONTACT FORM
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name    = contactForm.querySelector("[name='name']")?.value?.trim();
    const phone   = contactForm.querySelector("[name='phone']")?.value?.trim();
    const message = contactForm.querySelector("[name='message']")?.value?.trim();

    if (!name || !phone || !message) {
      showToast("Please fill all required fields.", "error");
      return;
    }

    const msg = encodeURIComponent(
      `Hi, I'm ${name} (${phone}).\n\n${message}`
    );
    window.open(`https://wa.me/${SITE_CONFIG.WA_NUMBER}?text=${msg}`, "_blank");
    showToast("Redirecting to WhatsApp...", "success");
    contactForm.reset();
  });
});

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
function showToast(message, type = "success") {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.style.cssText = `
    position: fixed; bottom: 90px; right: 28px; z-index: 9999;
    padding: 14px 22px; border-radius: 6px; font-family: 'Nunito', sans-serif;
    font-size: 0.9rem; color: white; box-shadow: 0 6px 20px rgba(0,0,0,0.2);
    animation: slideIn 0.3s ease; max-width: 300px; line-height: 1.4;
    background: ${type === "error" ? "#C0392B" : "#1A3A6B"};
    border-left: 4px solid ${type === "error" ? "#F4C430" : "#F4C430"};
  `;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.4s ease";
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/* CSS for toast slide-in */
const style = document.createElement("style");
style.textContent = `@keyframes slideIn { from { transform: translateX(120%); } to { transform: translateX(0); } }`;
document.head.appendChild(style);
