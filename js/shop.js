/* Shop page: render products + category filter */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("product-grid");
  const filters = document.getElementById("filters");
  let activeCat = "all";

  function render(){
    const list = activeCat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCat);
    if (!list.length){ grid.innerHTML = `<p style="color:var(--muted)">No products in this category.</p>`; return; }
    grid.innerHTML = list.map(p => `
      <article class="p-card">
        <a class="p-img" href="product.html?id=${p.id}">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </a>
        <div class="p-card-body">
          <span class="cat">${p.category}</span>
          <h3>${p.name}</h3>
          <span class="price">$${p.price.toFixed(2)}</span>
          <div class="actions">
            <a href="product.html?id=${p.id}" class="btn btn-outline">Details</a>
            <button class="btn btn-primary" data-add="${p.id}">Buy</button>
          </div>
        </div>
      </article>
    `).join("");
    grid.querySelectorAll("[data-add]").forEach(btn => {
      btn.addEventListener("click", () => addToCart(parseInt(btn.dataset.add, 10)));
    });
  }

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    filters.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    render();
  });

  render();
});
