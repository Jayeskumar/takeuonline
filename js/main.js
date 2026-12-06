/* =========================================================
   SaasMinds — site scripts
   ---------------------------------------------------------
   Put your real details in CONTACT below. Every phone,
   email and WhatsApp link on the page is filled from here.
   ========================================================= */
const CONTACT = {
  phone: "+91 00000 00000",          // shown on the page and used for tel: links
  whatsapp: "910000000000",          // country code + number, digits only
  email: "hello@saasminds.example",
  address: "India · working with clients everywhere",
};

document.documentElement.classList.add("js");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Fill contact details ---------- */
const digits = (s) => s.replace(/\D/g, "");
document.querySelectorAll("[data-config]").forEach((el) => {
  const key = el.dataset.config;
  const setText = !el.hasAttribute("data-keep-text") && !el.children.length;
  if (key === "phone") {
    el.href = `tel:+${digits(CONTACT.phone)}`;
    if (setText) el.textContent = CONTACT.phone;
  } else if (key === "email") {
    el.href = `mailto:${CONTACT.email}`;
    if (setText) el.textContent = CONTACT.email;
  } else if (key === "whatsapp") {
    el.href = `https://wa.me/${CONTACT.whatsapp}`;
  } else if (key === "address") {
    el.textContent = CONTACT.address;
  }
});

/* ---------- Year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Header shadow, scroll progress + mobile nav ---------- */
const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");

const onScroll = () => {
  header.classList.toggle("scrolled", window.scrollY > 8);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  header.style.setProperty("--p", max > 0 ? (window.scrollY / max).toFixed(4) : 0);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const setNav = (open) => {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
};
toggle.addEventListener("click", () => setNav(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setNav(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });

/* ---------- Active link on scroll ---------- */
const navLinks = [...document.querySelectorAll('.site-nav ul a[href^="#"]')];
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navLinks.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) spy.observe(s); });
}

/* ---------- Reveal on scroll ---------- */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  reveals.forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 80}ms`; io.observe(el); });
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

/* ---------- Hero browser: plays real websites built from our designs ---------- */
const screensEl = document.getElementById("screens");
if (screensEl) {
  const shots = [...screensEl.querySelectorAll(".screen")];
  const dots = [...document.querySelectorAll(".screen-dot")];
  const bar = document.querySelector(".hero-visual .browser-bar");
  const urlText = document.getElementById("url-text");
  const nameEl = document.getElementById("screen-name");
  const designEl = document.getElementById("screen-design");
  const visual = document.querySelector(".hero-visual");
  let current = 0, timer = null, typing = null;

  const typeUrl = (url) => {
    clearInterval(typing);
    if (reduceMotion) { urlText.textContent = url; return; }
    let n = 0;
    urlText.textContent = "";
    bar.classList.add("typing");
    typing = setInterval(() => {
      urlText.textContent = url.slice(0, ++n);
      if (n >= url.length) { clearInterval(typing); setTimeout(() => bar.classList.remove("typing"), 900); }
    }, 55);
  };

  const show = (k) => {
    current = (k + shots.length) % shots.length;
    const s = shots[current];
    shots.forEach((el, j) => el.classList.toggle("is-on", j === current));
    dots.forEach((d, j) => { d.classList.toggle("is-on", j === current); d.setAttribute("aria-pressed", String(j === current)); });
    typeUrl(s.dataset.url);
    nameEl.textContent = s.dataset.name;
    designEl.textContent = s.dataset.design;
    screensEl.href = s.dataset.href;
    screensEl.setAttribute("aria-label", `Open the ${s.dataset.name} demo website`);
  };

  const stop = () => { clearInterval(timer); timer = null; };
  const play = () => { stop(); if (!reduceMotion) timer = setInterval(() => show(current + 1), 4200); };

  screensEl.setAttribute("aria-label", `Open the ${shots[0].dataset.name} demo website`);
  dots.forEach((d, j) => d.addEventListener("click", () => { show(j); play(); }));
  visual.addEventListener("mouseenter", stop);
  visual.addEventListener("mouseleave", play);
  visual.addEventListener("focusin", stop);
  visual.addEventListener("focusout", play);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : play()));
  // Start once the page-load sequence has settled.
  setTimeout(() => { typeUrl(shots[0].dataset.url); play(); }, reduceMotion ? 0 : 1300);
}

/* ---------- Design filters ---------- */
const filters = document.querySelectorAll(".filter");
const works = document.querySelectorAll(".work");
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    const f = btn.dataset.filter;
    works.forEach((w) => {
      const show = f === "all" || w.dataset.cat === f;
      w.classList.toggle("hidden", !show);
      if (show) w.classList.add("in");
    });
  });
});

/* ---------- Contact form helpers ---------- */
const form = document.getElementById("contact-form");
const statusEl = form.querySelector(".form-status");
const prefill = (service, message) => {
  form.elements.service.value = service;
  if (!form.elements.message.value) form.elements.message.value = message;
};

// Pricing buttons pre-select the service
const planToService = { Starter: "Business website", Business: "Business website", "Online Store": "Online store" };
document.querySelectorAll("[data-plan]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const plan = btn.dataset.plan;
    form.elements.message.value = "";
    prefill(planToService[plan] || "Not sure yet", `I'm interested in the ${plan} package.`);
  });
});

// "Use this design" links on this page
document.querySelectorAll("[data-template]").forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    form.elements.message.value = "";
    prefill("Business website", `I'd like a website based on your ${a.dataset.template} design.`);
    document.getElementById("contact").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  });
});

// Coming from a template's "Get this website" button (?template=Name)
const chosenTemplate = new URLSearchParams(location.search).get("template");
if (chosenTemplate) prefill("Business website", `I'd like a website based on your ${chosenTemplate} design.`);

/* ---------- Contact form → WhatsApp or email ---------- */
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const via = e.submitter?.dataset.send || "whatsapp";
  const f = form.elements;

  let ok = true;
  ["name", "phone"].forEach((n) => {
    const valid = f[n].value.trim().length > 1;
    f[n].classList.toggle("invalid", !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    statusEl.textContent = "Please add your name and phone number so we can reach you.";
    form.querySelector(".invalid").focus();
    return;
  }

  const text = [
    "Hello SaasMinds!",
    `Name: ${f.name.value.trim()}`,
    `Phone: ${f.phone.value.trim()}`,
    f.business.value.trim() && `Business: ${f.business.value.trim()}`,
    f.city.value.trim() && `City: ${f.city.value.trim()}`,
    `Looking for: ${f.service.value}`,
    f.message.value.trim() && `Details: ${f.message.value.trim()}`,
  ].filter(Boolean).join("\n");

  if (via === "email") {
    const subject = `Website enquiry: ${f.business.value.trim() || f.name.value.trim()}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    statusEl.textContent = "Opening your email app…";
  } else {
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    statusEl.textContent = "Opening WhatsApp… Thank you! We'll reply within one working day.";
  }
});

/* ---------- Free website check ---------- */
const checkForm = document.getElementById("check-form");
if (checkForm) {
  const field = checkForm.querySelector(".check-field");
  const status = checkForm.querySelector(".check-status");
  checkForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const url = checkForm.elements.url.value.trim();
    const valid = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(url);
    field.classList.toggle("invalid", !valid);
    status.classList.toggle("err", !valid);
    if (!valid) {
      status.textContent = "Please enter your website address, like yourbusiness.in";
      checkForm.elements.url.focus();
      return;
    }
    const text = `Hello SaasMinds! Please do a free check of my website: ${url}`;
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    status.textContent = "Opening WhatsApp… We'll send your free check within one working day.";
  });
}

/* ---------- Mobile action bar: step aside when the contact form is on screen ---------- */
const mBar = document.querySelector(".m-bar");
const contactSection = document.getElementById("contact");
if (mBar && contactSection && "IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => mBar.classList.toggle("away", entry.isIntersecting), { threshold: 0.15 })
    .observe(contactSection);
}
