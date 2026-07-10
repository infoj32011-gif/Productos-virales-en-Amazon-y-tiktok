const AMAZON_AFFILIATE_TAG = "ivonafiliados-21";

function amazonLink(asin) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_AFFILIATE_TAG}`;
}

const products = [
  {
    name: "Organizador de cables magnético",
    emoji: "🧲",
    source: "tiktok",
    price: "$9.99",
    votes: "12.4K compartidos",
    link: "#",
  },
  {
    name: "Luz LED RGB para escritorio",
    emoji: "💡",
    source: "amazon",
    price: "$18.50",
    votes: "#1 en Iluminación",
    link: amazonLink("B0EXAMPLE1"),
  },
  {
    name: "Botella de agua con recordatorio de tiempo",
    emoji: "🍶",
    source: "tiktok",
    price: "$14.99",
    votes: "8.7K compartidos",
    link: "#",
  },
  {
    name: "Mini plancha para puntas de cabello",
    emoji: "💇",
    source: "amazon",
    price: "$22.00",
    votes: "#3 en Belleza",
    link: amazonLink("B0EXAMPLE2"),
  },
  {
    name: "Soporte giratorio para celular",
    emoji: "📱",
    source: "tiktok",
    price: "$7.49",
    votes: "20.1K compartidos",
    link: "#",
  },
  {
    name: "Set de limpieza para auto",
    emoji: "🚗",
    source: "amazon",
    price: "$25.99",
    votes: "#2 en Auto",
    link: amazonLink("B0EXAMPLE3"),
  },
  {
    name: "Cinta LED para escritorio gamer",
    emoji: "🎮",
    source: "tiktok",
    price: "$11.99",
    votes: "15.3K compartidos",
    link: "#",
  },
  {
    name: "Difusor de aromas portátil",
    emoji: "🌸",
    source: "amazon",
    price: "$16.75",
    votes: "#1 en Hogar",
    link: amazonLink("B0EXAMPLE4"),
  },
];

const grid = document.getElementById("product-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

function badgeLabel(source) {
  return source === "amazon" ? "Amazon" : "TikTok";
}

function renderProducts(filter) {
  const filtered =
    filter === "all" ? products : products.filter((p) => p.source === filter);

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="empty-state">No hay productos en esta categoría todavía.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
    <article class="product-card">
      <div class="product-thumb">${p.emoji}</div>
      <div class="product-body">
        <span class="product-badge badge-${p.source}">${badgeLabel(p.source)}</span>
        <h3 class="product-title">${p.name}</h3>
        <div class="product-meta">
          <span class="product-price">${p.price}</span>
          <span>${p.votes}</span>
        </div>
        <a class="product-cta" href="${p.link}">Ver producto</a>
      </div>
    </article>
  `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.filter);
  });
});

renderProducts("all");

const newsletterForm = document.getElementById("newsletter-form");
const newsletterMsg = document.getElementById("newsletter-msg");

newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  newsletterMsg.textContent = "¡Gracias por suscribirte! Pronto recibirás las tendencias virales.";
  newsletterForm.reset();
});
