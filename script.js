const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
      menuButton.focus();
    }
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Scroll Media Expansion: smooth, bounded progress driven by requestAnimationFrame.
const scrollMedia = [...document.querySelectorAll("[data-scroll-media]")];
if (scrollMedia.length) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  const renderMedia = () => {
    frame = 0;
    scrollMedia.forEach((media) => {
      const inner = media.querySelector(".scroll-media-frame");
      if (!inner) return;
      const bounds = media.getBoundingClientRect();
      const progress = reducedMotion.matches ? 1 : Math.max(0, Math.min(1, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height)));
      const eased = progress * progress * (3 - 2 * progress);
      inner.style.setProperty("--media-scale", (1 + eased * 0.08).toFixed(3));
      inner.style.setProperty("--media-shift", `${(-eased * 5).toFixed(1)}%`);
      inner.style.setProperty("--media-overlay", (0.34 + eased * 0.24).toFixed(2));
    });
  };
  const requestRender = () => { if (!frame) frame = requestAnimationFrame(renderMedia); };
  window.addEventListener("scroll", requestRender, { passive: true });
  window.addEventListener("resize", requestRender);
  reducedMotion.addEventListener?.("change", requestRender);
  requestRender();
}
