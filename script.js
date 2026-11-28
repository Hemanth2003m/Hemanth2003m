// Typing effect
const roles = [
  "Cloud & DevOps Engineer",
  "Java Spring Boot Developer",
  "AWS Certified Developer",
  "CI/CD & Infrastructure Automation"
];
const typed = document.getElementById("typed");
let r = 0, c = 0, deleting = false;

function type() {
  const word = roles[r];
  typed.textContent = deleting ? word.slice(0, --c) : word.slice(0, ++c);
  let delay = deleting ? 40 : 80;
  if (!deleting && c === word.length) { delay = 1600; deleting = true; }
  else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 350; }
  setTimeout(type, delay);
}
type();

// Nav: scrolled state, mobile menu, active link
const nav = document.getElementById("nav");
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
const toTop = document.getElementById("toTop");

burger.addEventListener("click", () => {
  burger.classList.toggle("open");
  menu.classList.toggle("open");
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  burger.classList.remove("open");
  menu.classList.remove("open");
}));

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
  toTop.classList.toggle("show", window.scrollY > 600);
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const sections = document.querySelectorAll("main section[id]");
const links = menu.querySelectorAll("a");
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => spy.observe(s));

// Reveal on scroll
const io = new IntersectionObserver((entries, obs) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 70 + "ms";
  io.observe(el);
});

// Animated counters
const counterObs = new IntersectionObserver((entries, obs) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.count;
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const start = performance.now();
    const dur = 1400;
    (function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.innerHTML = prefix + Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    })(start);
    obs.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach(el => counterObs.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();
