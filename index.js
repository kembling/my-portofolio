/* ---------------------------------------------------------
   Your details. Everything on the page is filled in from here.
   --------------------------------------------------------- */
const CONFIG = {
  // WhatsApp number in international format, digits only (no +, spaces or dashes).
  whatsapp: "27653156865",
  whatsappDisplay: "+27 65 315 6865",
  whatsappMessage: "Hi Andrew, I saw your portfolio and would like to talk about an opportunity.",
  email: "andrewkembo91@gmail.com",
  github: "https://github.com/kembling",
  linkedin: "https://www.linkedin.com/in/andrew-kembo-77380a1a4",
};

/* ---------------------------------------------------------
   Your projects.
   soon: true  -> shows "In progress" and hides the links.
   When a project is done: delete the soon line and add real links.
   --------------------------------------------------------- */
const PROJECTS = [
  {
    title: "Fennel: online grocery store",
    description: "A South African online grocery store built in React. Browse 14 aisles, search and filter 78 products, fill a trolley with promo codes, and check out in three steps with delivery slots and simulated live tracking. Accounts, order history and rewards are saved in the browser.",
    tech: ["React", "Vite", "Tailwind CSS", "React Router", "Framer Motion", "Vitest"],
    live: "",
    code: "https://github.com/kembling/my-shop",
  },
  {
    title: "Calorie tracker with AI meal lookup",
    description: "Log meals by quick add, by describing them in plain English, or with a photo. Gemini estimates the nutrition and you confirm it before it's saved. Daily goals, macros and a 90-day history chart.",
    tech: ["Next.js", "React", "TypeScript", "SQLite", "Gemini API"],
    live: "https://calories.andrewkembo.site/",
    code: "https://github.com/kembling/run",
  },
  {
    title: "Activity finder",
    description: "Suggests something to do when you're bored. Pick a type of activity and a number of people; the Express server fetches a matching idea from a public API with Axios and renders it with EJS. Dark and light themes.",
    tech: ["Node.js", "Express", "Axios", "EJS", "CSS"],
    live: "",
    code: "https://github.com/kembling/api1",
  },
  {
    title: "Permalist to-do list",
    description: "A to-do list where tasks are saved in a PostgreSQL database, so they're still there next time. Add, edit and complete tasks; the Express server handles each action with parameterised SQL queries and renders the list with EJS.",
    tech: ["Node.js", "Express", "PostgreSQL", "EJS", "body-parser"],
    live: "",
    code: "https://github.com/kembling/permant",
  },
  {
    title: "AI tool built with Claude",
    description: "A small tool that uses Claude to automate a real everyday task.",
    tech: ["Claude", "JavaScript"],
    soon: true,
    live: "",
    code: "",
  },
];

/* --------------------------------------------------------- */

const waLink = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;

const setAll = (selector, fn) => document.querySelectorAll(selector).forEach(fn);
setAll(".js-whatsapp", a => (a.href = waLink));
setAll(".js-email", a => (a.href = `mailto:${CONFIG.email}`));
setAll(".js-github", a => (a.href = CONFIG.github));
setAll(".js-linkedin", a => (a.href = CONFIG.linkedin));
setAll(".js-phone-text", el => (el.textContent = CONFIG.whatsappDisplay));
setAll(".js-email-text", el => (el.textContent = CONFIG.email));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("projects").innerHTML = PROJECTS.map(p => {
  const links = [
    p.live && `<a href="${p.live}" target="_blank" rel="noopener">Live site</a>`,
    p.code && `<a href="${p.code}" target="_blank" rel="noopener">Code on GitHub</a>`,
  ].filter(Boolean).join("");
  return `
    <li>
      <div>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <p class="stack">${p.tech.join(" · ")}</p>
        ${!p.soon && links ? `<div class="p-links">${links}</div>` : ""}
      </div>
      <span class="tag ${p.soon ? "wip" : ""}">${p.soon ? "In progress" : ""}</span>
    </li>`;
}).join("");

/* ---------------------------------------------------------
   Motion
   --------------------------------------------------------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Split the headline into words so they can rise in one by one
(() => {
  const h1 = document.querySelector("h1");
  let i = 0;
  const wrap = html => `<span class="w"><span style="--i:${i++}">${html}</span></span>`;
  h1.innerHTML = [...h1.childNodes].map(node =>
    node.nodeType === Node.TEXT_NODE
      ? node.textContent.split(/(\s+)/).map(part => (part.trim() ? wrap(part) : part)).join("")
      : wrap(node.outerHTML)
  ).join("");
})();

// Type the status line once, like a terminal
const typeLine = document.getElementById("typeLine");
const fullText = typeLine.textContent;
if (!reduceMotion) {
  typeLine.textContent = "";
  typeLine.classList.add("typing");
  let n = 0;
  setTimeout(function step() {
    typeLine.textContent = fullText.slice(0, ++n);
    if (n < fullText.length) setTimeout(step, 28 + Math.random() * 40);
    else setTimeout(() => typeLine.classList.remove("typing"), 2500);
  }, 500);
}

// Start the intro once the page (and photo) has loaded
const startIntro = () => requestAnimationFrame(() => document.documentElement.classList.add("loaded"));
if (document.readyState === "complete") startIntro();
else window.addEventListener("load", startIntro);

// Mark things to reveal on scroll, with a small stagger between siblings
const revealGroups = [
  ".label", ".big", ".prose p:not(.big)", ".skills > div", ".skills li",
  ".rows > *", ".email",
];
document.querySelectorAll(revealGroups.join(",")).forEach(el => {
  el.classList.add("rv");
  const siblings = [...el.parentElement.children].filter(c => c.matches(revealGroups.join(",")));
  el.style.setProperty("--d", Math.min(siblings.indexOf(el), 8));
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add(entry.target.classList.contains("block") ? "seen" : "in");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".rv, .block").forEach(el => observer.observe(el));

// Progress bar, hide-on-scroll header, and active nav link
const progress = document.getElementById("progress");
const header = document.querySelector(".top");
const navLinks = [...document.querySelectorAll("nav a[href^='#']")];
const sections = navLinks.map(a => document.querySelector(a.getAttribute("href")));
let lastY = window.scrollY;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  header.classList.toggle("hide", y > lastY && y > 200);
  lastY = y;
  let current = -1;
  sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 140) current = i; });
  navLinks.forEach((a, i) => a.classList.toggle("active", i === current));
}, { passive: true });
