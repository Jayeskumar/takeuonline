/* =========================================================
   Takeuonline — site scripts
   ---------------------------------------------------------
   1. Put your real details in CONTACT below. Every phone,
      email and WhatsApp link on the page is filled from here.
   2. Prices for the quote builder live in PLANS and ADDONS.
   ========================================================= */
const CONTACT = {
  phone: "+91 00000 00000",          // shown on the page and used for tel: links
  whatsapp: "910000000000",          // country code + number, digits only
  email: "hello@takeuonline.example",
  address: "India · working with clients everywhere",
};

const PLANS = {
  starter:  { name: "Starter website",  price: 9999,  service: "Business website" },
  business: { name: "Business website", price: 24999, service: "Business website" },
  store:    { name: "Online store",     price: 44999, service: "Online store" },
};

// includedIn: plans that already include this extra (shown as "Included").
const ADDONS = [
  { id: "lang",    name: "Extra language",             note: "Tamil, Hindi or any Indian language", price: 4999 },
  { id: "booking", name: "Booking / appointments",     note: "Customers pick a slot online",        price: 7999 },
  { id: "pay",     name: "Online payments",            note: "UPI, cards via Razorpay / PhonePe",   price: 3999, includedIn: ["store"] },
  { id: "gbp",     name: "Google Business setup",      note: "Show up on Google Maps",              price: 1999, includedIn: ["business"] },
  { id: "blog",    name: "Blog / news section",        note: "Post updates and offers",             price: 2999, includedIn: ["business"] },
  { id: "logo",    name: "Logo & brand kit",           note: "Logo, colours and fonts",             price: 2999 },
  { id: "content", name: "Content writing",            note: "We write your page text",             price: 3999 },
  { id: "care",    name: "Care plan (yearly)",         note: "Updates, backups, small changes",     price: 5999 },
];

document.documentElement.classList.add("js");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rupees = (n) => "₹" + n.toLocaleString("en-IN");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Fill contact details ---------- */
const digits = (s) => s.replace(/\D/g, "");
$$("[data-config]").forEach((el) => {
  const key = el.dataset.config;
  const textTarget = $(".cv", el) || (el.children.length ? null : el);
  if (key === "phone") {
    el.href = `tel:+${digits(CONTACT.phone)}`;
    if (textTarget) textTarget.textContent = CONTACT.phone;
  } else if (key === "email") {
    el.href = `mailto:${CONTACT.email}`;
    if (textTarget) textTarget.textContent = CONTACT.email;
  } else if (key === "whatsapp") {
    el.href = `https://wa.me/${CONTACT.whatsapp}`;
  } else if (key === "address") {
    el.textContent = CONTACT.address;
  }
});

/* ---------- Year + month ---------- */
const now = new Date();
$("#year").textContent = now.getFullYear();
const monthEl = $("#month");
if (monthEl) monthEl.textContent = now.toLocaleString("en-IN", { month: "long", year: "numeric" });

/* ---------- Header + mobile nav ---------- */
const header = $(".site-header");
const toggle = $(".nav-toggle");
const nav = $("#site-nav");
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
$$("a", nav).forEach((a) => a.addEventListener("click", () => setNav(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });

/* ---------- Active nav link on scroll ---------- */
const navLinks = $$('.site-nav ul a[href^="#"]');
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navLinks.forEach((a) => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });
}

/* ---------- Reveal on scroll ---------- */
const reveals = $$(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  reveals.forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 70}ms`; io.observe(el); });
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

/* ---------- Hero status board ---------- */
const board = $("#board");
if (board) {
  const label = $(".switch-label", board);
  const goLive = () => {
    board.classList.add("is-on");
    label.textContent = "Online";
    $$("[data-count]", board).forEach((el) => {
      const end = +el.dataset.count;
      if (reduceMotion) { el.textContent = end; return; }
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / 1400, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  };
  setTimeout(goLive, reduceMotion ? 0 : 900);

  const events = [
    { ic: "wa",  e: "💬", t: "New WhatsApp enquiry",          s: "\"Do you take eggless cake orders?\"" },
    { ic: "go",  e: "🔎", t: "Found on Google",               s: "\"bakery near me\" · 1.2 km away" },
    { ic: "pay", e: "₹",  t: "Order #1042 paid by UPI",       s: "₹1,850 · Chocolate truffle, 1 kg" },
    { ic: "cal", e: "📅", t: "Cake tasting booked",           s: "Saturday, 11:30 am" },
    { ic: "wa",  e: "📞", t: "Tap-to-call from your website", s: "Customer called from Maps listing" },
    { ic: "pay", e: "₹",  t: "Order #1043 paid by card",      s: "₹640 · Butter cookies box" },
  ];
  const feed = $("#feed");
  let i = 0;
  const push = () => {
    const ev = events[i++ % events.length];
    const li = document.createElement("li");
    li.innerHTML = `<span class="ic ${ev.ic}">${ev.e}</span><div><strong>${ev.t}</strong><small>${ev.s} · just now</small></div>`;
    feed.prepend(li);
    $$("li", feed).forEach((el, n) => {
      const sm = $("small", el);
      if (n === 1) sm.textContent = sm.textContent.replace("just now", "1 min ago");
      if (n === 2) sm.textContent = sm.textContent.replace("1 min ago", "4 min ago");
      if (n > 2) el.remove();
    });
  };
  push(); push(); push();
  if (!reduceMotion) setInterval(push, 3200);
}

/* ---------- Service tabs ---------- */
const tabs = $$(".svc-tab");
const selectTab = (tab, focus) => {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    $("#" + t.getAttribute("aria-controls")).hidden = !on;
  });
  if (focus) tab.focus();
};
tabs.forEach((tab, idx) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    selectTab(tabs[(idx + dir + tabs.length) % tabs.length], true);
  });
});

/* ---------- Designs reel buttons ---------- */
const reel = $("#reel");
$$("[data-reel]").forEach((btn) => btn.addEventListener("click", () => {
  const card = $("li", reel);
  const amount = card ? card.getBoundingClientRect().width + 22 : 340;
  reel.scrollBy({ left: amount * +btn.dataset.reel * 2, behavior: reduceMotion ? "auto" : "smooth" });
}));

/* ---------- Designs reel filters ---------- */
const kindBtns = $$(".reel-filters .filter");
kindBtns.forEach((btn) => btn.addEventListener("click", () => {
  kindBtns.forEach((b) => { const on = b === btn; b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
  $$("li", reel).forEach((li) => { li.hidden = !(btn.dataset.kind === "all" || li.dataset.kind === btn.dataset.kind); });
  reel.scrollTo({ left: 0, behavior: reduceMotion ? "auto" : "smooth" });
}));

/* ---------- Quote builder ---------- */
const quoteForm = $("#quote-form");
const addonsEl = $("#addons");
addonsEl.innerHTML = ADDONS.map((a) => `
  <label class="addon" data-addon="${a.id}">
    <input type="checkbox" name="addon" value="${a.id}">
    <span class="addon-box"><span class="tick" aria-hidden="true"></span><span>${a.name}<small>${a.note}</small></span><em>+${rupees(a.price)}</em></span>
  </label>`).join("");

const currentQuote = () => {
  const planKey = quoteForm.elements.plan.value || "business";
  const plan = PLANS[planKey];
  const lines = [[plan.name, plan.price]];
  let total = plan.price;
  ADDONS.forEach((a) => {
    const wrap = $(`[data-addon="${a.id}"]`, addonsEl);
    const input = $("input", wrap);
    const included = (a.includedIn || []).includes(planKey);
    input.disabled = included;
    $("em", wrap).textContent = included ? "Included" : `+${rupees(a.price)}`;
    wrap.style.opacity = included ? ".6" : "";
    if (included) { lines.push([a.name, "Included"]); return; }
    if (input.checked) { lines.push([a.name, a.price]); total += a.price; }
  });
  return { planKey, plan, lines, total };
};

const renderQuote = () => {
  const q = currentQuote();
  $("#r-lines").innerHTML = q.lines
    .map(([n, p]) => `<li><span>${n}</span><span>${typeof p === "number" ? rupees(p) : p}</span></li>`).join("");
  $("#r-total").textContent = rupees(q.total);
};
quoteForm.addEventListener("change", renderQuote);
renderQuote();

// "Price it" buttons in the services panel pick a plan.
$$("[data-pick-plan]").forEach((btn) => btn.addEventListener("click", () => {
  const radio = $(`input[name="plan"][value="${btn.dataset.pickPlan}"]`, quoteForm);
  if (radio) { radio.checked = true; }
  if (btn.dataset.pickPlan === "starter" && btn.closest("#panel-care")) {
    const care = $('input[value="care"]', addonsEl);
    if (care) care.checked = true;
  }
  renderQuote();
}));

/* ---------- Free website check ---------- */
const checkForm = $("#check-form");
if (checkForm) {
  const field = $(".check-field", checkForm);
  const status = $(".check-status", checkForm);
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
    const text = `Hello Takeuonline! Please do a free check of my website: ${url}`;
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    status.textContent = "Opening WhatsApp… We'll send your free check within one working day.";
  });
}

/* ---------- Mobile action bar: step aside when the contact form is on screen ---------- */
const mBar = $(".m-bar");
const contactSection = $("#contact");
if (mBar && contactSection && "IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => mBar.classList.toggle("away", entry.isIntersecting), { threshold: 0.15 })
    .observe(contactSection);
}

/* ---------- Contact form ---------- */
const form = $("#contact-form");
const statusEl = $(".form-status", form);
const fillMessage = (text, service) => {
  if (service) form.elements.service.value = service;
  form.elements.message.value = text;
};

$("#send-quote").addEventListener("click", () => {
  const q = currentQuote();
  const extras = q.lines.slice(1).filter(([, p]) => typeof p === "number").map(([n]) => n);
  fillMessage(
    `I'd like the ${q.plan.name} package${extras.length ? ` with: ${extras.join(", ")}` : ""}. Estimate shown: ${rupees(q.total)} + GST.`,
    q.plan.service,
  );
});

$$("[data-service]").forEach((btn) => btn.addEventListener("click", () => {
  form.elements.service.value = btn.dataset.service;
}));

// Prefill from a template's "Use this design" / "Get this website" link (?template=Name)
const chosenTemplate = new URLSearchParams(location.search).get("template");
if (chosenTemplate) {
  fillMessage(`I'd like a website based on your ${chosenTemplate} design.`, "Business website");
}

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
    statusEl.classList.add("err");
    statusEl.textContent = "Please add your name and phone number so we can reach you.";
    $(".invalid", form).focus();
    return;
  }
  statusEl.classList.remove("err");

  const text = [
    "Hello Takeuonline!",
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
