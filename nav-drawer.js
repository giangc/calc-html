const navToggle = document.querySelector(".nav-toggle");
const navBackdrop = document.querySelector(".nav-backdrop");
const sideNav = document.querySelector(".side-nav");

if (sideNav) {
  const closeButton = document.createElement("button");
  closeButton.className = "nav-close";
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Close calculators menu");
  closeButton.textContent = "×";
  closeButton.addEventListener("click", () => setNavOpen(false));
  sideNav.prepend(closeButton);
}

function setNavOpen(open) {
  document.body.classList.toggle("nav-open", open);
  navToggle?.setAttribute("aria-expanded", String(open));
  sideNav?.toggleAttribute("inert", !open);
  sideNav?.setAttribute("aria-hidden", String(!open));
  navBackdrop?.setAttribute("aria-hidden", String(!open));
  if (open) sideNav?.querySelector("a")?.focus();
}
setNavOpen(false);

navToggle?.addEventListener("click", () => {
  setNavOpen(!document.body.classList.contains("nav-open"));
});
navBackdrop?.addEventListener("click", () => setNavOpen(false));
sideNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNavOpen(false));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setNavOpen(false);
});
