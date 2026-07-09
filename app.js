// ============================================================
// APEX BUILD — interactions
// ============================================================

// ===== Mobile menu =====
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

function closeMenu() {
  menu.classList.remove("open");
  menuToggle.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", closeMenu)
);

// ===== Nav shadow + back-to-top on scroll =====
const nav = document.getElementById("nav");
const toTop = document.getElementById("toTop");

function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 20);
  toTop.classList.toggle("show", y > 500);
}
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// ===== Scroll reveal =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ===== Animated counters =====
const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const duration = 1500;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        el.textContent = Math.round(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll("[data-count]").forEach((el) => countObserver.observe(el));

// ===== Contact form =====
const contactForm = document.getElementById("contactForm");
const cName = document.getElementById("cName");
const cEmail = document.getElementById("cEmail");
const cMsg = document.getElementById("cMsg");
const cFormMsg = document.getElementById("cFormMsg");

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

function showMsg(text, type) {
  cFormMsg.textContent = text;
  cFormMsg.className = "form-msg " + type;
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  [cName, cEmail, cMsg].forEach((el) => el.classList.remove("invalid"));

  if (cName.value.trim().length < 2) {
    cName.classList.add("invalid");
    showMsg("Please enter your name.", "err");
    cName.focus();
    return;
  }
  if (!isValidEmail(cEmail.value.trim())) {
    cEmail.classList.add("invalid");
    showMsg("Please enter a valid email address.", "err");
    cEmail.focus();
    return;
  }
  if (cMsg.value.trim().length < 5) {
    cMsg.classList.add("invalid");
    showMsg("Please tell us a little about your project.", "err");
    cMsg.focus();
    return;
  }

  showMsg(`Thanks, ${cName.value.trim()}! We'll get back to you within one business day.`, "ok");
  contactForm.reset();
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();
