/**
 * Haakatelier De Rooie Deksel
 * Centrale instellingen, navigatie, productcatalogus en aanvraagformulier.
 */

const SITE_CONFIG = {
  whatsappNumber: "31612345678",
  emailAddress: "voorbeeld@email.nl",
  whatsappMessage: "Hoi! Ik heb een vraag over een handgemaakt haakwerk.",
};

// Reservekopie voor openen via file://, waar browsers fetch() vaak blokkeren.
const PRODUCT_FALLBACK = [
  { id: "kipjes-onderzetters", naam: "Kipjes onderzetters", categorie: "Glas onderzetters", omschrijving: "Een vrolijke set handgehaakte kipjes die ieder drankje nét wat gezelliger maakt.", prijs: "€ 12,50", afbeelding: "images/kipjes-onderzetters.jpg", marktplaatsUrl: "https://www.marktplaats.nl/" },
  { id: "tulpen-onderzetters", naam: "Tulpen onderzetters met mandje", categorie: "Glas onderzetters", omschrijving: "Zes zachte tulpenonderzetters met een bijpassend mandje. Een boeketje dat altijd mooi blijft.", prijs: "€ 22,50", afbeelding: "images/tulpen-onderzetters.jpg", marktplaatsUrl: "https://www.marktplaats.nl/" },
  { id: "boekenlegger-bloem", naam: "Boekenlegger met bloem", categorie: "Boekenleggers", omschrijving: "Een lieve, platte boekenlegger met gehaakte bloem. Mooi als klein cadeautje voor een boekenliefhebber.", prijs: "€ 7,50", afbeelding: "images/boekenlegger-bloem.jpg", marktplaatsUrl: "https://www.marktplaats.nl/" },
  { id: "gehaakte-tas", naam: "Gehaakte tas", categorie: "Tassen & manden", omschrijving: "Een stevige en ruime tas van katoengaren. Verkrijgbaar in verschillende kleurencombinaties.", prijs: "Vanaf € 39,50", afbeelding: "images/gehaakte-tas.jpg", marktplaatsUrl: "https://www.marktplaats.nl/" },
  { id: "gehaakt-mandje", naam: "Gehaakt mandje", categorie: "Tassen & manden", omschrijving: "Een zacht maar stevig opbergmandje voor de badkamer, babykamer of al je kleine spulletjes.", prijs: "Vanaf € 17,50", afbeelding: "images/gehaakt-mandje.jpg", marktplaatsUrl: "https://www.marktplaats.nl/" },
  { id: "kleding-op-aanvraag", naam: "Handgemaakt kledingstuk", categorie: "Kleding op aanvraag", omschrijving: "Een uniek vest, trui of ander kledingstuk, afgestemd op jouw maat, stijl en favoriete kleuren.", prijs: "Prijs op aanvraag", afbeelding: "images/kleding-op-aanvraag.jpg", marktplaatsUrl: "https://www.marktplaats.nl/" },
];

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initContactLinks();
  initRevealAnimations();
  initProductCatalog();
  initRequestForm();
  document.querySelectorAll("[data-current-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});

function initNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
  }));
}

function initContactLinks() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`;
  document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
    link.href = whatsappUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
  document.querySelectorAll("[data-email-link]").forEach((link) => {
    link.href = `mailto:${SITE_CONFIG.emailAddress}`;
    if (!link.querySelector("[data-email-text]") && link.textContent.trim() !== "E-mail") {
      link.textContent = SITE_CONFIG.emailAddress;
    }
  });
  document.querySelectorAll("[data-email-text]").forEach((el) => {
    el.textContent = SITE_CONFIG.emailAddress;
  });
}

function initRevealAnimations() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((item) => item.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));
}

async function initProductCatalog() {
  const grid = document.querySelector("#product-grid");
  if (!grid) return;

  let products = PRODUCT_FALLBACK;
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    products = await response.json();
  } catch (error) {
    // De fallback houdt de catalogus bruikbaar wanneer index.html direct wordt geopend.
    console.info("Lokale productgegevens worden gebruikt.", error);
  }

  const render = (filter = "all") => {
    const visibleProducts = filter === "all"
      ? products
      : products.filter((product) => product.categorie === filter);

    grid.innerHTML = visibleProducts.map(productCardTemplate).join("");
    grid.setAttribute("aria-busy", "false");
    const count = document.querySelector("#product-count");
    if (count) count.textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? "product" : "producten"}`;
  };

  render();
  document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-button").forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      render(button.dataset.filter);
    });
  });
}

function productCardTemplate(product) {
  const requestUrl = `aanvragen.html?product=${encodeURIComponent(product.naam)}`;
  return `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${escapeHtml(product.afbeelding)}" alt="${escapeHtml(product.naam)}" loading="lazy" width="960" height="640">
        <span class="product-category">${escapeHtml(product.categorie)}</span>
      </div>
      <div class="product-content">
        <div class="product-title-row"><h2>${escapeHtml(product.naam)}</h2><strong>${escapeHtml(product.prijs)}</strong></div>
        <p>${escapeHtml(product.omschrijving)}</p>
        <div class="product-actions">
          <a class="button button-marketplace" href="${escapeHtml(product.marktplaatsUrl)}" target="_blank" rel="noopener noreferrer">Marktplaats <span aria-hidden="true">↗</span></a>
          <a class="button button-ghost" href="${requestUrl}">Aanvragen</a>
        </div>
      </div>
    </article>`;
}

function initRequestForm() {
  const form = document.querySelector("#aanvraagformulier");
  if (!form) return;

  const requestedProduct = new URLSearchParams(window.location.search).get("product");
  const productSelect = form.elements.product;
  if (requestedProduct && productSelect) {
    const matchingOption = [...productSelect.options].find((option) => option.text === requestedProduct);
    if (matchingOption) productSelect.value = matchingOption.value;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const subject = `Haakaanvraag van ${data.get("naam")}`;
    const body = [
      `Naam: ${data.get("naam")}`,
      `E-mailadres: ${data.get("email")}`,
      `Gewenst product: ${data.get("product")}`,
      `Gewenste kleuren: ${data.get("kleuren") || "Niet opgegeven"}`,
      `Deadline: ${formatDate(data.get("deadline"))}`,
      `Budget: ${data.get("budget") ? `€ ${data.get("budget")}` : "Niet opgegeven"}`,
      "",
      "Omschrijving:",
      data.get("omschrijving"),
    ].join("\n");

    const status = document.querySelector("#form-status");
    if (status) status.textContent = "Je e-mailprogramma wordt geopend met de aanvraag alvast ingevuld.";
    window.location.href = `mailto:${SITE_CONFIG.emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

function formatDate(value) {
  if (!value) return "Niet opgegeven";
  return new Intl.DateTimeFormat("nl-NL").format(new Date(`${value}T12:00:00`));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
