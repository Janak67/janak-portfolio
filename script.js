const contactConfig = {
  email: "",
  github: "",
  linkedin: "",
  formEndpoint: "",
};

const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");
const backToTop = document.querySelector(".back-top-button");
const toast = document.querySelector("#toast");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document
  .querySelectorAll('[data-lucide="github"], [data-lucide="linkedin"]')
  .forEach((icon) => {
    const monogram = document.createElement("span");
    monogram.className = "social-monogram";
    monogram.setAttribute("aria-hidden", "true");
    monogram.textContent = icon.dataset.lucide === "github" ? "gh" : "in";
    icon.replaceWith(monogram);
  });
if (window.lucide) window.lucide.createIcons();
document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-contact]").forEach((link) => {
  const type = link.dataset.contact;
  const destination = contactConfig[type];
  if (!destination) return;
  link.href = type === "email" ? `mailto:${destination}` : destination;
  if (type !== "email") {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  const label = link.querySelector(".contact-method strong");
  if (label)
    label.textContent = type === "email" ? destination : "Open profile";
  else
    link.setAttribute(
      "aria-label",
      type === "email" ? "Email Janak" : `Open Janak's ${type} profile`,
    );
});
document.querySelector(".contact-config-note").hidden = [
  "email",
  "github",
  "linkedin",
].every((type) => contactConfig[type]);

function closeMenu() {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  menuToggle.innerHTML = '<i data-lucide="menu" aria-hidden="true"></i>';
  window.lucide?.createIcons();
}

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation",
  );
  menuToggle.innerHTML = `<i data-lucide="${isOpen ? "x" : "menu"}" aria-hidden="true"></i>`;
  window.lucide?.createIcons();
});
navLinks
  .querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const revealItems = document.querySelectorAll(".reveal");
function animateStat(stat) {
  if (stat.dataset.animated) return;
  stat.dataset.animated = "true";
  const target = Number(stat.dataset.count);
  const decimals = stat.dataset.count.includes(".") ? 1 : 0;
  const suffix = stat.dataset.suffix || "";
  const duration = 850;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    stat.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          entry.target.querySelectorAll("[data-count]").forEach(animateStat);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
  );
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
  document.querySelectorAll("[data-count]").forEach(animateStat);
}

const sectionLinks = [...navLinks.querySelectorAll("a")];
const sections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-30% 0px -60% 0px" },
  );
  sections.forEach((section) => sectionObserver.observe(section));
}

function updateScrollControls() {
  backToTop.classList.toggle("visible", window.scrollY > 560);
}
window.addEventListener("scroll", updateScrollControls, { passive: true });
updateScrollControls();
backToTop.addEventListener("click", () =>
  window.scrollTo({
    top: 0,
    behavior: reducedMotion.matches ? "auto" : "smooth",
  }),
);

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 4200);
}

document.querySelectorAll("[data-contact]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const type = link.dataset.contact;
    const destination = contactConfig[type];
    if (destination) {
      link.href = type === "email" ? `mailto:${destination}` : destination;
      if (type !== "email") {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      return;
    }
    event.preventDefault();
    showToast(
      `Add your ${type === "email" ? "email address" : `${type} profile URL`} in script.js to activate this link.`,
    );
  });
});

document.querySelector("[data-resume]").addEventListener("click", () => {
  showToast(
    "Resume PDF not found. Add your PDF as assets/Janak-Chandegra-Resume.pdf and link it here in index.html.",
  );
});

const projectDialog = document.querySelector("#projectDialog");
document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    projectDialog.querySelector("#dialogTitle").textContent =
      button.dataset.project;
    projectDialog.querySelector(".dialog-description").textContent =
      button.dataset.description;
    projectDialog.querySelector(".dialog-stack").textContent =
      button.dataset.stack;
    projectDialog.showModal();
  });
});
projectDialog
  .querySelector(".dialog-close")
  .addEventListener("click", () => projectDialog.close());
projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});

const contactForm = document.querySelector("#contactForm");
const formFeedback = document.querySelector("#formFeedback");
contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formFeedback.classList.remove("success");
  if (!contactForm.reportValidity()) {
    formFeedback.textContent =
      "Please complete each field with valid information.";
    return;
  }
  if (!contactConfig.formEndpoint) {
    formFeedback.textContent =
      "Your details are valid, but no message was sent. Configure a form endpoint in script.js to enable delivery.";
    return;
  }
  const submitButton = contactForm.querySelector("[type=submit]");
  submitButton.disabled = true;
  formFeedback.textContent = "Sending your message...";
  try {
    const response = await fetch(contactConfig.formEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(Object.fromEntries(new FormData(contactForm))),
    });
    if (!response.ok) throw new Error("Message delivery failed.");
    formFeedback.classList.add("success");
    formFeedback.textContent = "Message sent successfully.";
    contactForm.reset();
  } catch {
    formFeedback.textContent =
      "Message could not be delivered. Check your form endpoint and try again.";
  } finally {
    submitButton.disabled = false;
  }
});

function setupParticles() {
  if (reducedMotion.matches) return;
  const canvas = document.querySelector(".particle-field");
  const context = canvas.getContext("2d");
  if (!context) return;
  let particles = [];
  let frame = 0;
  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    particles = Array.from(
      { length: Math.min(42, Math.floor(window.innerWidth / 32)) },
      () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 1.2 + 0.3,
        speed: Math.random() * 0.12 + 0.025,
        alpha: Math.random() * 0.32 + 0.08,
      }),
    );
  }
  function draw() {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach((particle) => {
      particle.y -= particle.speed;
      if (particle.y < -2) particle.y = window.innerHeight + 2;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(148, 193, 230, ${particle.alpha})`;
      context.fill();
    });
    frame = window.requestAnimationFrame(draw);
  }
  resize();
  draw();
  window.addEventListener(
    "resize",
    () => {
      window.cancelAnimationFrame(frame);
      resize();
      draw();
    },
    { passive: true },
  );
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) window.cancelAnimationFrame(frame);
    else draw();
  });
}
setupParticles();
