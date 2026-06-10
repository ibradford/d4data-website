const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("[data-nav-menu]");
const header = document.querySelector("[data-header]");
const logo = document.querySelector(".brand-logo");

if (logo) {
  logo.addEventListener("error", () => {
    logo.classList.add("is-missing");
  });
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

const updateHeaderShadow = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 10);
};

window.addEventListener("scroll", updateHeaderShadow, { passive: true });
updateHeaderShadow();
