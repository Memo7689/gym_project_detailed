/* Supplements category page */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("cat-grid");
  const list = PRODUCTS.filter(p => p.category === "supplements");
  if (!list.length){ grid.innerHTML = '<p class="empty">No products yet in this category.</p>'; return; }
  grid.innerHTML = list.map(p => `
    <article class="cat-card">
      <a class="img" href="product.html?id=${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </a>
      <div class="body">
        <h3>${p.name}</h3>
        <span class="price">$${p.price.toFixed(2)}</span>
        <div class="actions">
          <a href="product.html?id=${p.id}" class="btn btn-outline">Details</a>
          <button class="btn btn-primary" data-add="${p.id}">Buy Now</button>
        </div>
      </div>
    </article>`).join("");
  grid.querySelectorAll("[data-add]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.add, 10);
      addToCart(id);
      alert("✅ Added to your cart! Go to Cart to checkout.");
    });
  });
});
