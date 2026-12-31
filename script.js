// Add your real contact details here before publishing.
const CONTACT = {
  email: "mailto:muhammedsharif2007@gmail.com", // Example: "mailto:you@example.com"
  linkedin: "https://www.linkedin.com/in/mohammed-sharif-3b406b329/" // Example: "https://www.linkedin.com/in/mohammed-sharif-3b406b329/"
};

document.getElementById("year").textContent = new Date().getFullYear();

// Contact placeholders become working links once details are added above.
document.querySelectorAll("[data-contact]").forEach((link) => {
  const key = link.dataset.contact;
  const value = CONTACT[key];
  const label = link.querySelector(`[data-label="${key}"]`);
  if (value) {
    link.href = value;
    if (!value.startsWith("mailto:")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    if (label) label.textContent = key === "email" ? value.replace("mailto:", "") : "View LinkedIn profile";
  } else {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert(`Add your ${key} in script.js to activate this link.`);
    });
  }
});

// Compact header and reading progress.
const header = document.querySelector(".site-header");
const progress = document.querySelector(".reading-progress span");
let scrollQueued = false;
function updateScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  header.classList.toggle("compact", window.scrollY > 24);
  scrollQueued = false;
}
window.addEventListener("scroll", () => {
  if (!scrollQueued) {
    requestAnimationFrame(updateScroll);
    scrollQueued = true;
  }
}, { passive: true });
updateScroll();

// Mobile menu.
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

// Reveal elements gently as they enter the viewport.
const revealTargets = document.querySelectorAll(".section, .research-item, .project-card, .toolkit-row, .contact-layout, .intro-inner");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach((element) => element.classList.add("reveal"));
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -28px 0px" });
  revealTargets.forEach((element) => revealObserver.observe(element));
}

// Highlight the navigation item for the section currently in view.
const navItems = document.querySelectorAll(".nav a");
const observedSections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((item) => item.classList.toggle("current", item.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-38% 0px -54% 0px" });
  observedSections.forEach((section) => activeObserver.observe(section));
}
