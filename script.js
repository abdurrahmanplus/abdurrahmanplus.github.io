const menuButton = document.querySelector(".mobile-menu");
const navigation = document.querySelector("#site-nav");
const searchButton = document.querySelector(".search-link");
const searchPanel = document.querySelector(".search-panel");
const searchInput = document.querySelector("#product-search-input");
const searchFeedback = document.querySelector(".search-feedback");
const productCards = [...document.querySelectorAll(".product-card")];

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
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const cartTrigger = document.querySelector(".cart-trigger");
const cartPanel = document.querySelector(".cart-panel");
const cartBackdrop = document.querySelector(".cart-backdrop");
const cartClose = document.querySelector(".cart-close");
const cartItems = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");
const titleCount = document.querySelector(".cart-title-count");
const clearCart = document.querySelector(".clear-cart");
const emailEnquiry = document.querySelector(".email-enquiry");
const toast = document.querySelector(".toast");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const selections = new Map();
let previousFocus = null;
let toastTimer;

const selectionCount = () => [...selections.values()].reduce((sum, item) => sum + item.quantity, 0);

function renderSelections() {
  const count = selectionCount();
  cartCount.textContent = String(count);
  titleCount.textContent = `(${count})`;
  clearCart.hidden = count === 0;

  if (count === 0) {
    cartItems.innerHTML = '<p class="cart-empty">Your list is empty. Add a cut from the selection.</p>';
    emailEnquiry.href = "mailto:Abusaadhvn@gmail.com";
    return;
  }

  cartItems.innerHTML = [...selections.entries()].map(([name, item]) => `
    <article class="cart-item" data-item="${name}">
      <div><strong>${name}</strong><small>${item.weight} · Price confirmed in store</small></div>
      <div class="cart-item-controls">
        <button class="quantity-button" type="button" data-action="decrease" aria-label="Remove one ${name}">−</button>
        <span class="quantity" aria-label="Quantity ${item.quantity}">${item.quantity}</span>
        <button class="quantity-button" type="button" data-action="increase" aria-label="Add one ${name}">+</button>
        <button class="remove-item" type="button" data-action="remove" aria-label="Remove ${name} from list">×</button>
      </div>
    </article>`).join("");
  const summary = [...selections.entries()].map(([name, item]) => `${item.quantity} × ${name} (${item.weight}; price to confirm)`).join("\n");
  emailEnquiry.href = `mailto:Abusaadhvn@gmail.com?subject=${encodeURIComponent("Product availability enquiry")}&body=${encodeURIComponent(`Hello,\n\nCould you please confirm availability and pricing for:\n${summary}\n\nThank you.`)}`;
}

function closeSearch() {
  searchPanel.hidden = true;
  searchButton.setAttribute("aria-expanded", "false");
}

searchButton.addEventListener("click", () => {
  const shouldOpen = searchPanel.hidden;
  searchPanel.hidden = !shouldOpen;
  searchButton.setAttribute("aria-expanded", String(shouldOpen));
  if (shouldOpen) searchInput.focus();
});

document.querySelector(".search-close").addEventListener("click", () => {
  closeSearch();
  searchButton.focus();
});

searchPanel.addEventListener("submit", (event) => event.preventDefault());

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  const matches = productCards.filter((card) => {
    const matched = !query || card.textContent.toLowerCase().includes(query) || card.dataset.product.toLowerCase().includes(query);
    card.hidden = !matched;
    return matched;
  }).length;
  searchFeedback.textContent = query ? `${matches} ${matches === 1 ? "selection" : "selections"} found` : "Showing all selections";
});

function openCart() {
  previousFocus = document.activeElement;
  cartBackdrop.hidden = false;
  requestAnimationFrame(() => cartBackdrop.classList.add("is-visible"));
  cartPanel.classList.add("is-open");
  cartPanel.setAttribute("aria-hidden", "false");
  cartPanel.removeAttribute("inert");
  cartTrigger.setAttribute("aria-expanded", "true");
  document.body.classList.add("cart-open");
  cartClose.focus();
}

function closeCart() {
  cartPanel.classList.remove("is-open");
  cartPanel.setAttribute("aria-hidden", "true");
  cartPanel.setAttribute("inert", "");
  cartBackdrop.classList.remove("is-visible");
  cartTrigger.setAttribute("aria-expanded", "false");
  document.body.classList.remove("cart-open");
  window.setTimeout(() => {
    if (!cartPanel.classList.contains("is-open")) cartBackdrop.hidden = true;
  }, 260);
  if (previousFocus instanceof HTMLElement) previousFocus.focus();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest("[data-product]");
    const name = card.dataset.product;
    const item = selections.get(name) || { quantity: 0, weight: card.dataset.weight };
    item.quantity += 1;
    selections.set(name, item);
    renderSelections();
    showToast(`${name} added to your enquiry list`);
    openCart();
  });
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const row = button.closest("[data-item]");
  const name = row.dataset.item;
  const item = selections.get(name);
  if (!item) return;

  if (button.dataset.action === "increase") item.quantity += 1;
  if (button.dataset.action === "decrease") item.quantity -= 1;
  if (button.dataset.action === "remove" || item.quantity <= 0) selections.delete(name);
  else selections.set(name, item);
  renderSelections();
});

cartTrigger.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);
clearCart.addEventListener("click", () => {
  selections.clear();
  renderSelections();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (cartPanel.classList.contains("is-open")) closeCart();
    if (!searchPanel.hidden) {
      closeSearch();
      searchButton.focus();
    }
    if (navigation?.classList.contains("is-open")) {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.focus();
    }
  }

  if (event.key === "Tab" && cartPanel.classList.contains("is-open")) {
    const focusable = [...cartPanel.querySelectorAll('a[href], button:not([hidden])')].filter((element) => !element.disabled);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

const heroVideo = document.querySelector(".hero-video");
if (heroVideo) {
  const updateVideoMotion = () => {
    if (prefersReducedMotion.matches) heroVideo.pause();
    else heroVideo.play().catch(() => {});
  };
  updateVideoMotion();
  prefersReducedMotion.addEventListener?.("change", updateVideoMotion);
  heroVideo.addEventListener("error", () => { heroVideo.style.display = "none"; });
}
