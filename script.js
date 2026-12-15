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


// Reveal the cooked-meat and kebab showcases as they enter the viewport.
const foodFeatures = document.querySelectorAll("[data-reveal]");
if (foodFeatures.length) {
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const featureObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    foodFeatures.forEach((feature) => featureObserver.observe(feature));
  } else {
    foodFeatures.forEach((feature) => feature.classList.add("is-visible"));
  }
}


// Scroll-led scene changes for the cinematic food story.
const foodFilm = document.querySelector("[data-food-film]");
if (foodFilm) {
  const scenes = Array.from(foodFilm.querySelectorAll(".food-film-scene"));
  const steps = Array.from(foodFilm.querySelectorAll("[data-film-step]"));
  const counter = foodFilm.querySelector("[data-film-counter]");
  const progressBar = foodFilm.querySelector("[data-film-progress]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (scenes.length && scenes.length === steps.length) {
    let activeScene = 0;
    let frameRequested = false;

    const setScene = (index) => {
      if (index === activeScene && counter) return;
      activeScene = index;
      scenes.forEach((scene, sceneIndex) => {
        scene.classList.toggle("is-active", sceneIndex === index);
      });
      steps.forEach((step, stepIndex) => {
        const isActive = stepIndex === index;
        step.classList.toggle("is-active", isActive);
        if (isActive) step.setAttribute("aria-current", "step");
        else step.removeAttribute("aria-current");
      });
      if (counter) counter.textContent = String(index + 1).padStart(2, "0");
    };

    const updateFoodFilm = () => {
      frameRequested = false;
      const rect = foodFilm.getBoundingClientRect();
      const scrollDistance = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollDistance));
      const index = Math.min(steps.length - 1, Math.floor(progress * steps.length));
      setScene(index);
      if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
    };

    const requestFoodFilmUpdate = () => {
      if (frameRequested) return;
      frameRequested = true;
      window.requestAnimationFrame(updateFoodFilm);
    };

    if (prefersReducedMotion) {
      scenes.forEach((scene, index) => scene.classList.toggle("is-active", index === 0));
      steps.forEach((step, index) => {
        step.classList.toggle("is-active", index === 0);
        if (index === 0) step.setAttribute("aria-current", "step");
      });
      if (counter) counter.textContent = "01";
      if (progressBar) progressBar.style.transform = "scaleX(0)";
    } else {
      window.addEventListener("scroll", requestFoodFilmUpdate, { passive: true });
      window.addEventListener("resize", requestFoodFilmUpdate);
      requestFoodFilmUpdate();
    }
  }
}
