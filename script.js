// Add your real contact details here before publishing.
// Example: email: "mailto:you@example.com", linkedin: "https://www.linkedin.com/in/your-handle/", github: "https://github.com/your-handle"
const CONTACT = {
  email: "muhammedsharif2007@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohammed-sharif-3b406b329/",
  github: "https://github.com/BrainyTweaks"
};

document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-link]").forEach((link) => {
  const key = link.dataset.link;
  const value = CONTACT[key];
  const label = link.querySelector("[data-label]");
  if (value) {
    link.href = value;
    if (key !== "email") link.target = "_blank";
    if (key !== "email") link.rel = "noopener noreferrer";
    if (label) label.textContent = key === "email" ? value.replace("mailto:", "") : key === "linkedin" ? "View LinkedIn profile" : "View GitHub profile";
  } else {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert(`Add your ${key} link in script.js before publishing.`);
    });
  }
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach((item) => item.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

// Gentle reveal for content sections.
const revealTargets = document.querySelectorAll(".section-heading, .about-grid, .research-item, .project-card, .toolkit-group, .contact-layout");
revealTargets.forEach((el) => el.classList.add("reveal"));
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("visible"));
}
