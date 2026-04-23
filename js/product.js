/* Product details: read ?id=X, render product + Buy button */
document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("product-detail");
  const id = parseInt(new URLSearchParams(location.search).get("id"), 10);
  const p = PRODUCTS.find(x => x.id === id);
  if (!p){
    root.innerHTML = `<div class="notfound"><h2>Product not found</h2><p>This product doesn't exist.</p></div>`;
    return;
  }
  document.title = `${p.name} — IronBeast`;
  root.innerHTML = `
    <div class="detail">
      <div class="detail-img"><img src="${p.image}" alt="${p.name}" /></div>
      <div class="detail-info">
        <span class="cat">${p.category}</span>
        <h1>${p.name}</h1>
        <span class="price">$${p.price.toFixed(2)}</span>
        <p class="desc">${p.description}</p>
        <div class="btn-row">
          <button class="btn btn-primary" id="buy-btn">Buy Now</button>
          <button class="btn btn-outline" id="cart-btn">Add to Cart</button>
        </div>
      </div>
    </div>`;
  document.getElementById("cart-btn").addEventListener("click", () => addToCart(p.id));
  document.getElementById("buy-btn").addEventListener("click", () => {
    addToCart(p.id);
    setTimeout(() => window.location.href = "checkout.html", 400);
  });
});
